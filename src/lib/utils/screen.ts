import type { SessionStatus } from '$lib/types';

/* ── State machine derived from the session status ────────────────────── */
export type ScreenState = 'waiting' | 'question' | 'reveal' | 'leaderboard' | 'podium';

export const STATUS_MAP: Record<SessionStatus, ScreenState> = {
	waiting: 'waiting',
	question_active: 'question',
	reveal: 'reveal',
	leaderboard: 'leaderboard',
	finished: 'podium'
};

/* ── Visual palettes ──────────────────────────────────────────────────── */
export const CHOICE_TONES = ['var(--brand)', 'var(--brand-soft)', 'var(--accent)', '#6E7E63'];
export const PODIUM_HEIGHTS = [150, 210, 120];
export const PODIUM_COLORS = ['var(--brand-soft)', 'var(--accent)', '#B79A6A'];
