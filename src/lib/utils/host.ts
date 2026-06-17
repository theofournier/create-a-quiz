import type { Question, Player, SessionStatus } from '$lib/types';
import {
	getLeaderboardForSession,
	getDistributionForSession,
	getRawAnswersForSession,
	type ChoiceDistribution,
	type RawAnswer
} from '$lib/data';

/* ── Host state machine derived from the session status ───────────────── */
export type HostScreen = 'waiting' | 'question_active' | 'reveal' | 'leaderboard' | 'podium';

export const STATUS_TO_HOST: Record<SessionStatus, HostScreen> = {
	waiting: 'waiting',
	question_active: 'question_active',
	reveal: 'reveal',
	leaderboard: 'leaderboard',
	finished: 'podium'
};

/* Last 7 arrivals (most recent first), excluding auto-generated guests. */
export function recentArrivals(players: Player[]): Player[] {
	return [...players]
		.filter((p) => !p.nickname.startsWith('Guest'))
		.sort((a, b) => new Date(b.joined_at).getTime() - new Date(a.joined_at).getTime())
		.slice(0, 7);
}

/* ── Session control API calls ────────────────────────────────────────── */
export async function postSessionNext(body: Record<string, unknown>) {
	const res = await fetch('/api/session/next', {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(body)
	});
	if (!res.ok) console.error('session/next failed', await res.text());
	return res.ok ? (await res.json()).session : null;
}

export async function postSessionReveal(sessionId: string, questionId: string) {
	const res = await fetch('/api/session/reveal', {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify({ session_id: sessionId, question_id: questionId })
	});
	if (!res.ok) console.error('session/reveal failed', await res.text());
}

export interface RevealData {
	leaderboard: Player[];
	distribution: ChoiceDistribution[];
	rawAnswers: RawAnswer[];
}

/* Loads the leaderboard plus either the vote distribution (choice questions)
   or the raw answers (estimation / prediction) for the reveal screen. */
export async function loadRevealData(question: Question, sessionId: string): Promise<RevealData> {
	const needsRaw = question.type === 'estimation' || question.type === 'prediction';
	const [leaderboard, distribution, rawAnswers] = await Promise.all([
		getLeaderboardForSession(sessionId, 5),
		needsRaw ? Promise.resolve([]) : getDistributionForSession(question.id, sessionId),
		needsRaw ? getRawAnswersForSession(question.id, sessionId) : Promise.resolve([])
	]);
	return { leaderboard, distribution, rawAnswers };
}
