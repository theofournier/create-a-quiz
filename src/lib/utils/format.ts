/* ── Date / time / number formatting helpers (en-US locale) ──────────── */

export function formatDateTime(iso: string | null): string {
	if (!iso) return '—';
	return new Date(iso).toLocaleString('en-US', {
		day: 'numeric',
		month: 'long',
		year: 'numeric',
		hour: '2-digit',
		minute: '2-digit'
	});
}

/* Date only — e.g. "June 14, 2025". */
export function formatDate(iso: string): string {
	return new Date(iso).toLocaleDateString('en-US', {
		day: 'numeric',
		month: 'long',
		year: 'numeric'
	});
}

/* Short date + time, no year — e.g. "Jun 14, 6:30 PM". */
export function formatDateTimeShort(iso: string | null): string {
	if (!iso) return '—';
	return new Date(iso).toLocaleString('en-US', {
		day: 'numeric',
		month: 'short',
		hour: '2-digit',
		minute: '2-digit'
	});
}

export function formatTime(iso: string): string {
	return new Date(iso).toLocaleTimeString('en-US', {
		hour: '2-digit',
		minute: '2-digit',
		second: '2-digit'
	});
}

export function formatScore(n: number): string {
	return n.toLocaleString('en-US');
}

export function formatElapsed(s: number): string {
	if (s < 60) return `${s}s`;
	const m = Math.floor(s / 60);
	const rem = s % 60;
	return `${m}min ${rem}s`;
}
