<script lang="ts">
	/* Circular countdown — accent ring, turns terracotta when urgent.
	   Tailwind for layout; inline only for the prop-driven dimensions/font-sizes
	   and the computed SVG geometry. */
	interface Props {
		value: number;
		total?: number;
		size?: number;
		stroke?: number;
		urgent?: boolean;
		label?: boolean;
	}
	let { value, total = 20, size = 96, stroke = 7, urgent = false, label = true }: Props = $props();

	let r = $derived((size - stroke) / 2);
	let c = $derived(2 * Math.PI * r);
	let frac = $derived(Math.max(0, Math.min(1, value / total)));
	let col = $derived(urgent ? '#D98A6A' : 'var(--accent)');
</script>

<div class="relative inline-grid place-items-center" style:width="{size}px" style:height="{size}px">
	<svg class="-rotate-90" width={size} height={size}>
		<circle
			cx={size / 2}
			cy={size / 2}
			{r}
			stroke="rgba(255,255,255,0.16)"
			stroke-width={stroke}
			fill="none"
		/>
		<circle
			class="transition-[stroke-dashoffset] duration-1000 ease-linear"
			cx={size / 2}
			cy={size / 2}
			{r}
			stroke={col}
			stroke-width={stroke}
			fill="none"
			stroke-linecap="round"
			stroke-dasharray={c}
			stroke-dashoffset={c * (1 - frac)}
		/>
	</svg>
	<div class="font-ui absolute text-center">
		<div
			class="font-semibold leading-none tabular-nums text-on-brand"
			style:font-size="{size * 0.34}px"
		>
			{value}
		</div>
		{#if label}
			<div
				class="mt-0.5 uppercase tracking-[0.16em] text-(--on-brand-soft)"
				style:font-size="{size * 0.1}px"
			>
				sec
			</div>
		{/if}
	</div>
</div>
