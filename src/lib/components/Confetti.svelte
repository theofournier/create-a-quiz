<script lang="ts">
	interface Props {
		count?: number;
	}
	let { count = 28 }: Props = $props();

	const cols = ['#2D4A35', '#8FA882', '#C9A96E', '#EDE8DF', '#D9BE8B', '#A8BD9C'];
	let pieces = $derived(
		Array.from({ length: count }).map((_, i) => {
			const s = 6 + (i % 4) * 3;
			const dur = 3 + (i * 0.37) % 4.5;
			const delay = -((i * 0.83) % dur);
			const drift = ((i * 13 + 7) % 60) - 30;
			return {
				x: (i * 37 + 11) % 100,
				rot: (i * 47) % 360,
				s,
				round: i % 3 === 0,
				color: cols[i % cols.length],
				dur,
				delay,
				drift
			};
		})
	);
</script>

<div class="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
	{#each pieces as p, i (i)}
		<span
			class="piece absolute"
			style:left="{p.x}%"
			style:top="-12px"
			style:width="{p.s}px"
			style:height="{p.round ? p.s : p.s * 1.6}px"
			style:background={p.color}
			style:border-radius={p.round ? '50%' : '2px'}
			style:--rot="{p.rot}deg"
			style:--drift="{p.drift}px"
			style:--dur="{p.dur}s"
			style:--delay="{p.delay}s"
		></span>
	{/each}
</div>

<style>
	.piece {
		animation: fall var(--dur) var(--delay) linear infinite;
	}

	@keyframes fall {
		0% {
			transform: translateY(0) translateX(0) rotate(var(--rot));
			opacity: 0.9;
		}
		25% {
			transform: translateY(25vh) translateX(var(--drift)) rotate(calc(var(--rot) + 180deg));
		}
		50% {
			transform: translateY(50vh) translateX(0) rotate(calc(var(--rot) + 360deg));
		}
		75% {
			transform: translateY(75vh) translateX(calc(var(--drift) * -1))
				rotate(calc(var(--rot) + 540deg));
			opacity: 0.85;
		}
		100% {
			transform: translateY(115vh) translateX(var(--drift)) rotate(calc(var(--rot) + 720deg));
			opacity: 0;
		}
	}
</style>
