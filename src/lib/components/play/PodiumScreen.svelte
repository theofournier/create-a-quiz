<script lang="ts">
	import Confetti from '$lib/components/Confetti.svelte';
	import ScoreBadge from '$lib/components/ScoreBadge.svelte';
	import { ordinal } from '$lib/utils/play';

	let {
		rank,
		score,
		totalPlayers,
		onshowleaderboard
	}: {
		rank: number;
		score: number;
		totalPlayers: number;
		onshowleaderboard: () => void;
	} = $props();
</script>

<div class="tex-brand-deep relative flex h-full flex-col overflow-hidden text-on-brand">
	<Confetti count={26} />

	<div class="relative z-10 flex flex-1 flex-col items-center justify-center px-7 text-center">
		<div class="font-script text-[32px] text-accent-soft">what a night!</div>

		<div class="font-display text-[64px] font-bold leading-none text-accent-soft">
			{ordinal(rank)}
		</div>
		<div class="mt-1 font-serif text-[22px] text-on-brand">out of {totalPlayers} guests</div>

		<div class="mt-3">
			<ScoreBadge points={score.toLocaleString('en-US')} size="md" />
		</div>

		<div class="mt-6 font-serif text-[19px] leading-snug text-[var(--on-brand-soft)]">
			{#if rank <= 3}
				Congrats! You made the podium 🏆
			{:else}
				Not the podium this time… but you won a dance with the newlyweds.
			{/if}
		</div>
	</div>

	<div class="relative z-10 px-7 pb-7">
		<button
			onclick={onshowleaderboard}
			class="h-[58px] w-full rounded-[16px] font-ui text-[16px] font-semibold text-on-brand active:opacity-85"
			style="border: 1px solid rgba(255,255,255,0.2); background: rgba(255,255,255,0.08)"
		>
			See the full leaderboard
		</button>
	</div>
</div>
