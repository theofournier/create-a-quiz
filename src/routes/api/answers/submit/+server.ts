/* POST /api/answers/submit
   Records a player's answer.  response_time is computed server-side from
   sessions.question_started_at — the client-supplied value is never trusted.

   Validations:
   - session.status must be 'question_active'
   - session.current_question_id must match question_id
   - No duplicate answer for (session, question, player)

   Late answers (after the client timer expires) are accepted as long as the
   session is still question_active — the host's reveal action is the real gate.
   Scoring in /api/session/reveal caps the time factor at 0.5 for late answers.

   score_earned is stored as 0 here; /api/session/reveal sets the real value.
   Public route — no host cookie required. */

import { json, error } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { env as publicEnv } from '$env/dynamic/public';
import { env } from '$env/dynamic/private';
import { createClient } from '@supabase/supabase-js';
import type { Answer } from '$lib/types';

function serviceClient() {
	if (!env.SUPABASE_SERVICE_ROLE_KEY) error(500, 'SUPABASE_SERVICE_ROLE_KEY not configured');
	return createClient(publicEnv.PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY);
}

export const POST: RequestHandler = async ({ request }) => {
	const body = await request.json() as {
		session_id: string;
		question_id: string;
		player_id: string;
		choice_id?: string | null;
		numeric_value?: number | null;
		text_value?: string | null;
	};

	const { session_id, question_id, player_id } = body;
	if (!session_id || !question_id || !player_id) {
		error(400, 'session_id, question_id and player_id are required');
	}

	const db = serviceClient();

	// Fetch session to verify state + get question_started_at
	const { data: session, error: sErr } = await db
		.from('sessions')
		.select('status, current_question_id, question_started_at')
		.eq('id', session_id)
		.single();
	if (sErr) error(500, sErr.message);
	if (session.status !== 'question_active') error(409, 'Question is not active');
	if (session.current_question_id !== question_id) error(409, 'Wrong question');

	// Server-side response_time (used for scoring — not for rejection)
	const startedAt = session.question_started_at
		? new Date(session.question_started_at).getTime()
		: Date.now();
	const responseTime = Math.round((Date.now() - startedAt) / 10) / 100; // seconds, 2dp

	// Insert — unique constraint on (session_id, question_id, player_id) handles duplicates
	const { data, error: iErr } = await db
		.from('answers')
		.insert({
			session_id,
			question_id,
			player_id,
			choice_id: body.choice_id ?? null,
			numeric_value: body.numeric_value ?? null,
			text_value: body.text_value ?? null,
			response_time: responseTime,
			score_earned: 0
		})
		.select()
		.single();

	if (iErr) {
		// Unique violation = already answered
		if (iErr.code === '23505') error(409, 'Already answered');
		error(500, iErr.message);
	}

	return json({ answer: data as Answer });
};
