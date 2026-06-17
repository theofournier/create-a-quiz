<script lang="ts">
	import HostTopBar from './HostTopBar.svelte';
	import Monogram from '$lib/components/Monogram.svelte';
	import Confetti from '$lib/components/Confetti.svelte';
	import type { Player } from '$lib/types';

	let { leaderboard }: { leaderboard: Player[] } = $props();
</script>

<Confetti count={20} />

<HostTopBar label="End of quiz">
	{#snippet right()}
		<Monogram size={22} color="var(--accent-soft)" />
	{/snippet}
</HostTopBar>

<!-- Script title -->
<div class="mt-3.5 text-center">
	<div class="font-script text-[28px] text-accent-soft">and the podium is…</div>
</div>

<!-- Full ranked list (scrollable) -->
<div class="mt-3 flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto px-4 pb-5">
	{#each leaderboard as player (player.id)}
		<div
			class="flex items-center gap-3.5 rounded-[16px] px-4 py-3"
			style={player.rank === 1
				? 'background: linear-gradient(110deg,rgba(217,190,139,0.25),rgba(201,169,110,0.10)); border:1px solid rgba(201,169,110,0.45)'
				: player.rank === 2
					? 'background: rgba(143,168,130,0.15); border:1px solid rgba(143,168,130,0.35)'
					: player.rank === 3
						? 'background: rgba(183,154,106,0.12); border:1px solid rgba(183,154,106,0.3)'
						: 'background: rgba(255,255,255,0.04); border:1px solid rgba(255,255,255,0.07)'}
		>
			<span
				class="font-display w-8 shrink-0 text-[26px] font-bold tabular-nums"
				style="color:{player.rank === 1
					? 'var(--accent-soft)'
					: player.rank === 2
						? 'var(--brand-soft-2)'
						: player.rank === 3
							? '#C9A96E'
							: 'var(--on-brand-soft)'}">{player.rank}</span
			>
			<span class="font-serif flex-1 text-[18px] font-semibold text-on-brand"
				>{player.nickname}</span
			>
			<span
				class="font-ui text-[15px] font-bold tabular-nums"
				style="color:{(player.rank ?? 0) <= 3 ? 'var(--accent-soft)' : 'var(--on-brand-soft)'}"
			>
				{player.total_score.toLocaleString('en-US')}
			</span>
		</div>
	{/each}
	{#if leaderboard.length === 0}
		<div class="text-center text-[13px] text-(--on-brand-soft) py-6">Loading…</div>
	{/if}
</div>
