import type { QuizStatus } from '$lib/types';

/* ── Quiz status chip metadata ────────────────────────────────────────── */
export interface StatusChip {
	label: string;
	bg: string;
	fg: string;
}

export const STATUS_CHIP: Record<QuizStatus, StatusChip> = {
	draft: { label: 'Draft', bg: 'rgba(45,74,53,0.10)', fg: 'var(--ink-soft)' },
	ready: { label: 'Ready', bg: 'rgba(143,168,130,0.28)', fg: '#3f5a37' },
	archived: { label: 'Archived', bg: 'rgba(140,148,134,0.18)', fg: 'var(--ink-faint)' }
};

/* Accent colour for the quiz card's status strip. */
export function quizStatusStrip(status: QuizStatus): string {
	if (status === 'ready') return 'var(--brand-soft)';
	if (status === 'draft') return 'rgba(45,74,53,0.18)';
	return 'rgba(140,148,134,0.3)';
}
