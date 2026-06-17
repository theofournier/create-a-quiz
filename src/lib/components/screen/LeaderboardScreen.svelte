<script lang="ts">
	import ScreenChrome from './ScreenChrome.svelte';
	import Watermarks from './Watermarks.svelte';
	import type { Player } from '$lib/types';

	let { sessionCode, top5 }: { sessionCode: string; top5: Player[] } = $props();
</script>

<div class="tex-brand absolute inset-0 flex flex-col text-on-brand">
	<Watermarks tone="brand" />

	<ScreenChrome {sessionCode} tone="brand" />

	<div class="z-10 mt-2.5 text-center">
		<div class="font-script text-[40px] text-accent-soft">the leaderboard</div>
	</div>

	<div class="z-10 flex flex-1 flex-col justify-center gap-2.5 px-22.5 pb-7">
		{#each top5 as player, i (player.id)}
			<div
				class="flex items-center gap-5 rounded-2xl px-6 py-3.5"
				style:background={i === 0
					? 'linear-gradient(110deg,rgba(217,190,139,0.22),rgba(201,169,110,0.06))'
					: 'rgba(255,255,255,0.06)'}
				style:border={i === 0
					? '1px solid rgba(201,169,110,0.4)'
					: '1px solid rgba(255,255,255,0.08)'}
			>
				<span
					class="font-display w-10 text-[32px] font-bold"
					style:color={i === 0 ? 'var(--accent-soft)' : 'var(--on-brand-soft)'}>{player.rank}</span
				>
				<span class="font-serif flex-1 text-[30px] font-semibold">{player.nickname}</span>
				<span
					class="font-ui text-xs"
					style:color={(player.rank ?? 0) <= 3 ? '#7FB86B' : 'var(--on-brand-soft)'}>—</span
				>
				<span class="font-ui w-28 text-right text-[26px] font-bold tabular-nums text-accent-soft"
					>{player.total_score.toLocaleString('en-US')}</span
				>
			</div>
		{/each}
	</div>
</div>
