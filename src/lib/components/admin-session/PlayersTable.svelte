<script lang="ts">
	import Eyebrow from '$lib/components/Eyebrow.svelte';
	import { formatTime, formatScore } from '$lib/utils/format';
	import type { Player } from '$lib/types';

	let {
		players,
		deletingId,
		ondelete
	}: {
		players: Player[];
		deletingId: string | null;
		ondelete: (id: string, nickname: string) => void;
	} = $props();
</script>

<div>
	<div class="mb-3 flex items-baseline justify-between">
		<Eyebrow>Players</Eyebrow>
		<span class="font-ui text-[13px] text-ink-faint">
			{players.length} registered
		</span>
	</div>

	{#if players.length === 0}
		<div
			class="rounded-[14px] border border-dashed px-5 py-8 text-center font-ui text-[13px] text-ink-faint"
			style="border-color: var(--line)"
		>
			No player has joined this session yet.
		</div>
	{:else}
		<!-- Table header -->
		<div
			class="mb-1.5 grid gap-4 px-4 font-ui text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-faint"
			style="grid-template-columns: 40px 1fr 140px 100px 36px"
		>
			<span>#</span>
			<span>Nickname</span>
			<span>Score</span>
			<span>Joined</span>
			<span></span>
		</div>

		<div class="flex flex-col gap-1.5">
			{#each players as player, i (player.id)}
				<div
					class="grid items-center gap-4 rounded-[12px] border bg-white px-4 py-3 shadow-[var(--shadow-card)]"
					style="grid-template-columns: 40px 1fr 140px 100px 36px; border-color: var(--line-soft); {i <
					3
						? 'border-left: 3px solid var(--accent)'
						: ''}"
				>
					<!-- Rank -->
					<div
						class="font-ui text-[14px] font-bold tabular-nums"
						style="color: {i === 0
							? 'var(--accent-deep)'
							: i < 3
								? 'var(--brand-soft)'
								: 'var(--ink-faint)'}"
					>
						{player.rank ?? i + 1}
					</div>

					<!-- Nickname -->
					<div class="font-serif text-[16px] font-semibold text-ink">{player.nickname}</div>

					<!-- Score -->
					<div class="font-ui text-[15px] font-bold tabular-nums text-accent-deep">
						{formatScore(player.total_score)}
					</div>

					<!-- Joined at -->
					<div class="font-ui text-[12px] text-ink-faint">{formatTime(player.joined_at)}</div>

					<!-- Delete -->
					<button
						onclick={() => ondelete(player.id, player.nickname)}
						disabled={deletingId === player.id}
						class="grid h-[28px] w-[28px] cursor-pointer place-items-center rounded-full border font-ui text-[13px] text-ink-faint transition-colors hover:border-false hover:text-false disabled:opacity-40"
						style="border-color: var(--line); background: transparent"
						title="Delete {player.nickname}"
					>
						{deletingId === player.id ? '…' : '✕'}
					</button>
				</div>
			{/each}
		</div>
	{/if}
</div>
