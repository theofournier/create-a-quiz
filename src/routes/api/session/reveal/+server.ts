/* POST /api/session/reveal
   Scores every answer on the current question, updates players.total_score,
   re-ranks, then transitions the session to "reveal".

   Scoring runs inside a try/catch so that a scoring failure never leaves the
   session stuck in question_active — the status is always set to "reveal" in
   the finally block.

   Score rules (from SPEC §Scoring logic):
     - Scored types (multiple_choice, true_false, who_said_it, mystery_photo):
         correct → points × max(0.5, 1 − 0.5 × response_time / time_limit)
         wrong   → 0
     - estimation:
         points × max(0, 1 − 2 × |value − target| / target)
     - Surveys (great_debate, audience, prediction): 0

   Protected: requires the host_pin_ok cookie.
   Uses SUPABASE_SERVICE_ROLE_KEY to bypass RLS. */

import { json, error } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { env as publicEnv } from '$env/dynamic/public';
import { env } from '$env/dynamic/private';
import { createClient } from '@supabase/supabase-js';
import type { Answer, Choice, Question } from '$lib/types';

const SCORED_TYPES = new Set(['multiple_choice', 'true_false', 'who_said_it', 'mystery_photo']);

function computeScore(
	answer: Pick<Answer, 'choice_id' | 'numeric_value' | 'response_time'>,
	question: Pick<Question, 'type' | 'points' | 'time_limit' | 'target_number'>,
	choices: Pick<Choice, 'id' | 'is_correct'>[]
): number {
	if (question.points === 0) return 0; // survey

	if (SCORED_TYPES.has(question.type)) {
		const chosen = choices.find((c) => c.id === answer.choice_id);
		if (!chosen?.is_correct) return 0;
		const factor = Math.max(0.5, 1 - 0.5 * (answer.response_time / question.time_limit));
		return Math.floor(question.points * factor);
	}

	if (question.type === 'estimation' && answer.numeric_value != null && question.target_number) {
		const relErr = Math.abs(answer.numeric_value - question.target_number) / question.target_number;
		return Math.round(question.points * Math.max(0, 1 - 2 * relErr));
	}

	return 0;
}

function serviceClient() {
	if (!env.SUPABASE_SERVICE_ROLE_KEY) error(500, 'SUPABASE_SERVICE_ROLE_KEY not configured');
	return createClient(publicEnv.PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY);
}

export const POST: RequestHandler = async ({ request, cookies }) => {
	if (!cookies.get('host_pin_ok')) error(401, 'Unauthorized');

	const body = await request.json() as { session_id: string; question_id: string };
	const { session_id, question_id } = body;
	if (!session_id || !question_id) error(400, 'session_id and question_id are required');

	const db = serviceClient();

	// Fetch question + choices
	const [{ data: question, error: qErr }, { data: choices, error: cErr }] = await Promise.all([
		db.from('questions').select('type, points, time_limit, target_number').eq('id', question_id).single(),
		db.from('choices').select('id, is_correct').eq('question_id', question_id)
	]);
	if (qErr) error(500, qErr.message);
	if (cErr) error(500, cErr.message);

	// Fetch all answers for this question in this session
	const { data: answers, error: aErr } = await db
		.from('answers')
		.select('id, player_id, choice_id, numeric_value, response_time')
		.eq('session_id', session_id)
		.eq('question_id', question_id);
	if (aErr) error(500, aErr.message);

	let scored = 0;

	// Score and rank — wrapped so a failure never prevents the session from advancing
	try {
		if (answers?.length) {
			type AnswerRow = { id: string; player_id: string; choice_id: string | null; numeric_value: number | null; response_time: number };
			const updates = (answers as AnswerRow[]).map((a) => ({
				id: a.id,
				score_earned: computeScore(
					{ choice_id: a.choice_id, numeric_value: a.numeric_value, response_time: a.response_time },
					question as Question,
					(choices ?? []) as Choice[]
				)
			}));

			// Update score_earned using individual updates — upsert risks inserting a new
			// row when the conflict key doesn't match, which would violate NOT NULL on other columns.
			await Promise.all(
				updates.map(({ id, score_earned }) =>
					db.from('answers').update({ score_earned }).eq('id', id)
				)
			);

			// Increment each player's total_score
			const scoreByPlayer = new Map<string, number>();
			for (const upd of updates) {
				const ans = (answers as AnswerRow[]).find((a) => a.id === upd.id)!;
				scoreByPlayer.set(ans.player_id, (scoreByPlayer.get(ans.player_id) ?? 0) + upd.score_earned);
			}

			const { data: currentPlayers } = await db
				.from('players')
				.select('id, total_score')
				.in('id', [...scoreByPlayer.keys()]);

			if (currentPlayers?.length) {
				await Promise.all(
					currentPlayers.map(async (p: { id: string; total_score: number }) => {
						const earned = scoreByPlayer.get(p.id) ?? 0;
						if (earned === 0) return;
						await db
							.from('players')
							.update({ total_score: p.total_score + earned })
							.eq('id', p.id);
					})
				);
			}

			// Recalculate ranks for all players in the session
			const { data: allPlayers } = await db
				.from('players')
				.select('id, total_score')
				.eq('session_id', session_id)
				.order('total_score', { ascending: false });

			if (allPlayers?.length) {
				let rank = 1;
				const rankUpdates = allPlayers.map((p, i) => {
					if (i > 0 && p.total_score < allPlayers[i - 1].total_score) rank = i + 1;
					return { id: p.id, rank };
				});
				await Promise.all(
					rankUpdates.map(({ id, rank }) =>
						db.from('players').update({ rank }).eq('id', id)
					)
				);
			}

			scored = answers.length;
		}
	} catch (e) {
		console.error('[reveal] scoring failed:', e);
	}

	// Always transition to reveal, even if scoring failed above
	const { error: sessErr } = await db
		.from('sessions')
		.update({ status: 'reveal' })
		.eq('id', session_id);
	if (sessErr) error(500, sessErr.message);

	return json({ status: 'reveal', scored });
};
