<script lang="ts">
	import HostTopBar from './HostTopBar.svelte';
	import type { Player } from '$lib/types';

	let {
		sessionCode,
		totalPlayers,
		totalQuestions,
		recentArrivals,
		onstart,
		busy = false
	}: {
		sessionCode: string;
		totalPlayers: number;
		totalQuestions: number;
		recentArrivals: Player[];
		onstart: () => void;
		busy?: boolean;
	} = $props();
</script>

<HostTopBar label="Waiting room">
	{#snippet right()}
		<span
			class="h-2 w-2 rounded-full"
			style="background:#7FB86B; box-shadow:0 0 0 4px rgba(127,184,107,0.2)"
		></span>
	{/snippet}
</HostTopBar>

<!-- Session code -->
<div class="px-5 pt-4 text-center">
	<div class="text-[12px] tracking-[0.2em] text-accent-soft">CODE</div>
	<div class="font-display text-[30px] font-semibold tracking-[0.12em] text-on-brand">
		{sessionCode}
	</div>
</div>

<!-- Stats: connected / questions -->
<div class="mt-4 flex justify-center gap-8">
	<div class="text-center">
		<div class="font-ui text-[40px] font-bold leading-none tabular-nums text-accent-soft">
			{totalPlayers}
		</div>
		<div class="mt-1.5 text-[11px] tracking-[0.12em] text-(--on-brand-soft) uppercase">
			connected
		</div>
	</div>
	<div class="text-center">
		<div class="font-ui text-[40px] font-bold leading-none tabular-nums text-on-brand">
			{totalQuestions}
		</div>
		<div class="mt-1.5 text-[11px] tracking-[0.12em] text-(--on-brand-soft) uppercase">
			questions
		</div>
	</div>
</div>

<!-- List of recent arrivals -->
<div
	class="mx-4 mt-4 flex-1 overflow-hidden rounded-[16px] p-3"
	style="background: rgba(255,255,255,0.05); min-height: 0"
>
	<div class="mb-2 text-[11px] tracking-[0.12em] text-(--on-brand-soft) uppercase">
		Just arrived
	</div>
	<div class="flex flex-col gap-1.5">
		{#each recentArrivals as player, i (player.id)}
			<div class="flex items-center gap-2.5" style="opacity: {Math.max(0.3, 1 - i * 0.1)}">
				<span
					class="grid h-[26px] w-[26px] shrink-0 place-items-center rounded-full font-ui text-[12px] font-semibold"
					style="background: var(--brand-soft); color: #16271a"
				>
					{player.nickname[0]}
				</span>
				<span class="font-serif text-[17px] text-on-brand">{player.nickname}</span>
				{#if i === 0}
					<span class="ml-auto text-[11px]" style="color:#7FB86B">just now</span>
				{/if}
			</div>
		{/each}
	</div>
</div>

<!-- Primary button -->
<div class="px-4 pb-5 pt-3.5">
	<button
		onclick={onstart}
		disabled={busy}
		class="flex min-h-[64px] w-full flex-col items-center justify-center gap-0.5 rounded-[18px] font-ui text-[18px] font-semibold disabled:cursor-not-allowed disabled:opacity-60"
		style="background: linear-gradient(160deg,#D9BE8B,#C9A96E); color:#3D2F18; box-shadow:0 12px 26px rgba(168,133,75,0.3)"
	>
		{busy ? 'Starting…' : 'Start the quiz'}
		<span class="text-[12px] font-medium opacity-70">starts the 1st question</span>
	</button>
</div>
