<script lang="ts">
	import Confetti from '$lib/components/Confetti.svelte';
	import ScoreBadge from '$lib/components/ScoreBadge.svelte';
	import ScreenChrome from './ScreenChrome.svelte';
	import Watermarks from './Watermarks.svelte';
	import { PODIUM_HEIGHTS, PODIUM_COLORS } from '$lib/utils/screen';
	import type { Player } from '$lib/types';

	let {
		sessionCode,
		top3,
		leaderboard
	}: {
		sessionCode: string;
		top3: (Player | undefined)[];
		leaderboard: Player[];
	} = $props();

	let scrollInner: HTMLElement | null = $state(null);

	// Autoscroll the full ranking: ease down, pause at the bottom, loop back.
	$effect(() => {
		if (!scrollInner || leaderboard.length === 0) return;
		let pos = 0;
		let lastTime: number | null = null;
		let pauseUntil = 0;
		let atBottom = false;
		let animId: number;
		const speed = 20;
		const tick = (time: number) => {
			if (lastTime !== null && time > pauseUntil) {
				if (atBottom) {
					pos = 0;
					atBottom = false;
					pauseUntil = time + 800;
				} else {
					const container = scrollInner!.parentElement!;
					const maxScroll = scrollInner!.offsetHeight - container.offsetHeight;
					if (maxScroll <= 0) {
						pos = 0;
					} else {
						pos += speed * ((time - lastTime) / 1000);
						if (pos >= maxScroll) {
							pos = maxScroll;
							atBottom = true;
							pauseUntil = time + 2500;
						}
					}
				}
				scrollInner!.style.transform = `translateY(-${pos}px)`;
			}
			lastTime = time;
			animId = requestAnimationFrame(tick);
		};
		animId = requestAnimationFrame(tick);
		return () => cancelAnimationFrame(animId);
	});
</script>

<div class="tex-brand absolute inset-0 flex flex-col text-on-brand">
	<Confetti count={40} />
	<Watermarks tone="brand" />

	<ScreenChrome {sessionCode} tone="brand" />

	<div class="z-10 mt-1.5 text-center">
		<div class="font-script text-[34px] text-accent-soft">congratulations</div>
		<div class="font-display text-[40px] font-semibold tracking-[0.04em]">LE PODIUM</div>
	</div>

	<!-- Two-column: podium left, full list right -->
	<div class="z-10 flex flex-1 min-h-0 gap-6 px-8 pb-7">
		<!-- LEFT: Top 3 podium (visual order: 2nd, 1st, 3rd) -->
		<div class="flex flex-1 items-end justify-center">
			<div class="flex items-end gap-4">
				{#each top3 as player, i (player?.id ?? i)}
					{#if player}
						<div class="flex w-44 flex-col items-center">
							<div
								class="font-serif mb-1 text-center font-semibold leading-[1.1]"
								style:font-size={i === 1 ? '22px' : '18px'}
							>
								{player.nickname}
							</div>
							<ScoreBadge
								points={player.total_score.toLocaleString('en-US')}
								size={i === 1 ? 'md' : 'sm'}
								tone={i === 1 ? 'accent' : 'brand-soft'}
							/>
							<div
								class="mt-3 w-full rounded-t-[14px] flex items-start justify-center pt-3.5"
								style:height="{PODIUM_HEIGHTS[i]}px"
								style:background="linear-gradient(180deg, {PODIUM_COLORS[i]},
								rgba(255,255,255,0.04))"
							>
								<span
									class="font-display font-bold"
									style:font-size="48px"
									style:color={i === 1 ? '#3D2F18' : 'rgba(255,255,255,0.85)'}>{player.rank}</span
								>
							</div>
						</div>
					{/if}
				{/each}
			</div>
		</div>

		<!-- Divider -->
		<div class="shrink-0 w-px my-3" style:background="rgba(255,255,255,0.12)"></div>

		<!-- RIGHT: Full ranked list with autoscroll -->
		<div class="flex flex-1 flex-col min-h-0">
			<div class="font-ui text-xs tracking-[0.14em] text-(--on-brand-soft) shrink-0 pb-2.5">
				FULL RANKING
			</div>
			<div class="overflow-hidden relative flex-1">
				<div bind:this={scrollInner} class="absolute top-0 left-0 right-0">
					{#each leaderboard as player, idx (idx)}
						<div
							class="flex items-center gap-4 rounded-xl px-4 py-2.5 mb-1.5"
							style:background={player.rank === 1
								? 'linear-gradient(110deg,rgba(217,190,139,0.22),rgba(201,169,110,0.06))'
								: 'rgba(255,255,255,0.05)'}
							style:border={player.rank === 1
								? '1px solid rgba(201,169,110,0.3)'
								: '1px solid rgba(255,255,255,0.05)'}
						>
							<span
								class="font-display w-7 shrink-0 text-xl font-bold tabular-nums"
								style:color={player.rank === 1
									? 'var(--accent-soft)'
									: player.rank === 2
										? 'var(--brand-soft-2)'
										: player.rank === 3
											? '#C9A96E'
											: 'var(--on-brand-soft)'}>{player.rank}</span
							>
							<span class="font-serif flex-1 text-xl font-semibold">{player.nickname}</span>
							<span class="font-ui text-base font-bold tabular-nums text-accent-soft">
								{player.total_score.toLocaleString('en-US')}
							</span>
						</div>
					{/each}
				</div>
			</div>
		</div>
	</div>
</div>
