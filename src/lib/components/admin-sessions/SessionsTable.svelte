<script lang="ts">
	import { STATUS_META } from '$lib/utils/admin-session';
	import { formatDateTimeShort } from '$lib/utils/format';
	import type { Session } from '$lib/types';

	const COLS = 'grid-template-columns: 1fr 140px 120px 120px 120px 80px';

	let { sessions, quizId }: { sessions: Session[]; quizId: string } = $props();
</script>

<div class="flex-1 overflow-y-auto px-[34px] py-5">
	{#if sessions.length === 0}
		<div class="flex h-full flex-col items-center justify-center text-center">
			<div class="mb-2 font-serif text-[20px] font-semibold text-ink-faint">No sessions</div>
			<p class="font-ui text-[13px] text-ink-faint">
				Create a session to start the quiz with your guests.
			</p>
		</div>
	{:else}
		<!-- Table header -->
		<div
			class="mb-2 grid gap-4 px-4 font-ui text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-faint"
			style={COLS}
		>
			<span>Status</span>
			<span>Code</span>
			<span>Host PIN</span>
			<span>Start</span>
			<span>End</span>
			<span></span>
		</div>

		<div class="flex flex-col gap-2">
			{#each sessions as session (session.id)}
				{@const st = STATUS_META[session.status]}
				<a
					href="/admin/quiz/{quizId}/sessions/{session.id}"
					class="grid items-center gap-4 rounded-[12px] border bg-white px-4 py-3.5 shadow-[var(--shadow-card)] transition-shadow hover:shadow-[0_4px_20px_rgba(45,74,53,0.12)]"
					style="{COLS}; border-color: var(--line-soft)"
				>
					<!-- Status -->
					<div class="flex items-center gap-2.5">
						<span class="h-[8px] w-[8px] shrink-0 rounded-full" style="background: {st.dot}"></span>
						<div>
							<span
								class="rounded-full px-[9px] py-[3px] font-ui text-[11px] font-semibold"
								style="background: {st.bg}; color: {st.fg}"
							>
								{st.label}
							</span>
						</div>
					</div>

					<!-- Code -->
					<div class="font-ui text-[13px] font-semibold tracking-wider text-brand">
						{session.session_code}
					</div>

					<!-- PIN -->
					<div class="font-ui text-[18px] font-bold tabular-nums tracking-[0.15em] text-brand">
						{session.host_pin}
					</div>

					<!-- Start -->
					<div class="font-ui text-[13px] text-ink-soft">
						{formatDateTimeShort(session.started_at)}
					</div>

					<!-- End -->
					<div class="font-ui text-[13px] text-ink-soft">
						{formatDateTimeShort(session.ended_at)}
					</div>

					<!-- Actions -->
					<div class="flex items-center justify-end">
						<span class="font-ui text-[14px] text-ink-faint">→</span>
					</div>
				</a>
			{/each}
		</div>
	{/if}
</div>
