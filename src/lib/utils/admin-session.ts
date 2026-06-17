import type { Session, SessionStatus } from '$lib/types';

/* ── Status badge / select metadata ───────────────────────────────────── */
export interface StatusMeta {
	label: string;
	dot: string;
	bg: string;
	fg: string;
}

export const STATUS_META: Record<SessionStatus, StatusMeta> = {
	waiting: { label: 'Waiting', dot: 'var(--brand-soft)', bg: 'rgba(143,168,130,0.18)', fg: '#3f5a37' },
	question_active: {
		label: 'Question active',
		dot: 'var(--accent)',
		bg: 'rgba(201,169,110,0.18)',
		fg: '#7a5820'
	},
	reveal: { label: 'Reveal', dot: 'var(--accent)', bg: 'rgba(201,169,110,0.18)', fg: '#7a5820' },
	leaderboard: {
		label: 'Leaderboard',
		dot: 'var(--accent)',
		bg: 'rgba(201,169,110,0.18)',
		fg: '#7a5820'
	},
	finished: {
		label: 'Finished',
		dot: 'var(--ink-faint)',
		bg: 'rgba(140,148,134,0.15)',
		fg: 'var(--ink-faint)'
	}
};

/* Builds the session patch for a status transition, normalising the
   question / timing fields that each target status implies. */
export function statusChangePatch(newStatus: SessionStatus, session: Session): Partial<Session> {
	const patch: Partial<Session> = { status: newStatus };
	if (newStatus === 'question_active' && !session.question_started_at) {
		patch.question_started_at = new Date().toISOString();
	}
	if (newStatus !== 'question_active') {
		patch.question_started_at = null;
	}
	if (newStatus === 'finished') {
		patch.current_question_id = null;
	}
	if (newStatus === 'waiting') {
		patch.current_question_id = null;
		patch.question_started_at = null;
		patch.started_at = null;
		patch.ended_at = null;
	}
	return patch;
}
