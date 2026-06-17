<script lang="ts">
	import HostTopBar from './HostTopBar.svelte';
	import type { Player } from '$lib/types';

	let {
		sessionCode,
		leaderboard,
		isLastQuestion,
		onnext,
		busy = false
	}: {
		sessionCode: string;
		leaderboard: Player[];
		isLastQuestion: boolean;
		onnext: () => void;
		busy?: boolean;
	} = $props();
</script>

<HostTopBar label="Leaderboard">
	{#snippet right()}
		<span class="text-[11px] tracking-[0.14em] text-(--on-brand-soft)">{sessionCode}</span>
	{/snippet}
</HostTopBar>

<!-- Script title -->
<div class="mt-2.5 text-center">
	<div class="font-script text-[28px] text-accent-soft">the leaderboard</div>
</div>

<!-- Top 5 -->
<div class="mt-3 flex flex-col gap-2 px-4">
	{#each leaderboard as player, i (player.id)}
		<div
			class="flex items-center gap-3.5 rounded-[16px] px-4 py-3.5"
			style={i === 0
				? 'background: linear-gradient(110deg,rgba(217,190,139,0.25),rgba(201,169,110,0.10)); border:1px solid rgba(201,169,110,0.45)'
				: 'background: rgba(255,255,255,0.05); border:1px solid rgba(255,255,255,0.08)'}
		>
			<span
				class="font-display w-8 text-[28px] font-bold tabular-nums"
				style="color:{i === 0 ? 'var(--accent-soft)' : 'var(--on-brand-soft)'}"
			>
				{player.rank}
			</span>
			<div class="flex-1">
				<div class="font-serif text-[19px] font-semibold text-on-brand">{player.nickname}</div>
			</div>
			<span
				class="font-ui text-[16px] font-bold tabular-nums"
				style="color:{i === 0 ? 'var(--accent-soft)' : 'var(--on-brand-soft)'}"
			>
				{player.total_score.toLocaleString('en-US')}
			</span>
		</div>
	{/each}
</div>

<!-- Action -->
<div class="mt-auto px-4 pb-5 pt-3.5">
	<button
		onclick={onnext}
		disabled={busy}
		class="flex min-h-[64px] w-full items-center justify-center rounded-[18px] font-ui text-[18px] font-semibold disabled:cursor-not-allowed disabled:opacity-60"
		style="background: linear-gradient(160deg,#D9BE8B,#C9A96E); color:#3D2F18; box-shadow:0 12px 26px rgba(168,133,75,0.3)"
	>
		{busy ? 'Loading…' : isLastQuestion ? 'View the podium →' : 'Next question →'}
	</button>
</div>
