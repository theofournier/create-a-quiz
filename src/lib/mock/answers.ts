import type { Answer } from '$lib/types';
import { questions, choices } from './questions';
import { players } from './players';
import { session } from './session';

/* Answers are the source of truth for vote distributions — the design
   percentages (data.jsx `pct`) are NOT stored, they are recomputed from these
   rows by the data layer. With one answer per player over a 100-guest room,
   each choice's vote count equals its design percentage exactly.

   Everything is generated with a seeded PRNG so the values are identical on the
   server and the client (no hydration mismatch). */

function mulberry32(seed: number) {
	return function () {
		seed |= 0;
		seed = (seed + 0x6d2b79f5) | 0;
		let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
		t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
}
const rand = mulberry32(20250115);

const QUESTION_START = Date.parse('2025-01-15T20:30:00.000Z');

/* Design vote distribution per question, in choice order. Counts == pct
   because there are exactly 100 voting players. */
const DISTRIBUTION: Record<string, { choiceId: string; pct: number }[]> = {
	'q-mcq': [
		{ choiceId: 'c-mcq-a', pct: 12 },
		{ choiceId: 'c-mcq-b', pct: 54 },
		{ choiceId: 'c-mcq-c', pct: 26 },
		{ choiceId: 'c-mcq-d', pct: 8 }
	],
	'q-tf': [
		{ choiceId: 'c-tf-t', pct: 38 },
		{ choiceId: 'c-tf-f', pct: 62 }
	],
	'q-who': [
		{ choiceId: 'c-who-a', pct: 57 },
		{ choiceId: 'c-who-b', pct: 43 }
	],
	'q-photo': [
		{ choiceId: 'c-photo-a', pct: 22 },
		{ choiceId: 'c-photo-b', pct: 48 },
		{ choiceId: 'c-photo-c', pct: 18 },
		{ choiceId: 'c-photo-d', pct: 12 }
	],
	'q-debate': [
		{ choiceId: 'c-debate-for', pct: 41 },
		{ choiceId: 'c-debate-against', pct: 59 }
	],
	'q-audience': [
		{ choiceId: 'c-aud-a', pct: 34 },
		{ choiceId: 'c-aud-b', pct: 46 },
		{ choiceId: 'c-aud-c', pct: 20 }
	]
};

const choiceById = new Map(choices.map((c) => [c.id, c]));

/* response time in [1, cap], cap respecting the question's time limit. */
function pickResponseTime(timeLimit: number): number {
	const cap = Math.min(18, timeLimit - 1);
	return Math.round((1 + rand() * (cap - 1)) * 10) / 10;
}

/* Speed-modulated score for correct answers: full points fast, ~50% floor when
   correct but late. Wrong answers earn nothing. */
function scoreChoice(isCorrect: boolean, points: number, rt: number, timeLimit: number): number {
	if (!isCorrect || points === 0) return 0;
	const factor = 1 - 0.5 * (rt / timeLimit);
	return Math.round(points * Math.max(0.5, factor));
}

/* Estimation score by relative proximity: exact = max, ~50% off = 0. */
function scoreEstimate(guess: number, target: number, points: number): number {
	const err = Math.abs(guess - target) / target;
	return Math.round(points * Math.max(0, 1 - 2 * err));
}

function buildAnswers(): Answer[] {
	const out: Answer[] = [];

	for (const question of questions) {
		const tl = question.time_limit;

		if (DISTRIBUTION[question.id]) {
			// Choice-based question: bucket players across choices by design pct.
			let voterIndex = 0;
			for (const { choiceId, pct } of DISTRIBUTION[question.id]) {
				const choice = choiceById.get(choiceId)!;
				for (let k = 0; k < pct; k++) {
					const player = players[voterIndex++];
					const rt = pickResponseTime(tl);
					out.push({
						id: `a-${question.id}-${player.id}`,
						session_id: session.id,
						question_id: question.id,
						player_id: player.id,
						choice_id: choiceId,
						numeric_value: null,
						text_value: null,
						response_time: rt,
						score_earned: scoreChoice(choice.is_correct, question.points, rt, tl),
						answered_at: new Date(QUESTION_START + rt * 1000).toISOString()
					});
				}
			}
		} else if (question.type === 'estimation') {
			const target = question.target_number ?? 0;
			for (const player of players) {
				// guesses cluster around the true value (~330 m), with some spread.
				const guess = Math.round(320 + (rand() - 0.5) * 220);
				const rt = pickResponseTime(tl);
				out.push({
					id: `a-${question.id}-${player.id}`,
					session_id: session.id,
					question_id: question.id,
					player_id: player.id,
					choice_id: null,
					numeric_value: Math.max(0, guess),
					text_value: null,
					response_time: rt,
					score_earned: scoreEstimate(Math.max(0, guess), target, question.points),
					answered_at: new Date(QUESTION_START + rt * 1000).toISOString()
				});
			}
		} else if (question.type === 'prediction') {
			const SAMPLES = [
				'6,500',
				'7,000',
				'7,500',
				'8,000',
				'8,500',
				'9,000',
				'Over 9,000!',
				'No idea'
			];
			for (const player of players) {
				const rt = pickResponseTime(tl);
				out.push({
					id: `a-${question.id}-${player.id}`,
					session_id: session.id,
					question_id: question.id,
					player_id: player.id,
					choice_id: null,
					numeric_value: null,
					text_value: SAMPLES[Math.floor(rand() * SAMPLES.length)],
					response_time: rt,
					score_earned: 0,
					answered_at: new Date(QUESTION_START + rt * 1000).toISOString()
				});
			}
		}
	}

	return out;
}

export const answers: Answer[] = buildAnswers();
