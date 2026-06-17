<script lang="ts">
	/* Botanical sprig — grapes (circles) + stem + simple leaf, filigree.
	   All sizing/colour/opacity are SVG attributes, so no inline CSS. */
	interface Props {
		size?: number;
		color?: string;
		opacity?: number;
		class?: string;
	}
	let { size = 120, color = 'currentColor', opacity = 0.16, class: klass = '' }: Props = $props();

	const grapes: [number, number][] = [
		[46, 58],
		[57, 60],
		[40, 68],
		[51, 70],
		[62, 70],
		[45, 80],
		[56, 82],
		[50, 92]
	];
</script>

<svg
	class={klass}
	width={size}
	height={size * 1.3}
	viewBox="0 0 100 130"
	fill="none"
	stroke={color}
	stroke-width="1.1"
	{opacity}
	aria-hidden="true"
>
	<!-- stem -->
	<path d="M50 4 C 50 26, 44 34, 46 48" stroke-linecap="round" />
	<!-- leaf — two simple curves -->
	<path d="M50 16 C 70 8, 86 18, 80 36 C 64 40, 50 32, 50 16 Z" />
	<path d="M52 20 C 62 22, 70 26, 76 32" stroke-width="0.7" />
	<!-- grape cluster -->
	{#each grapes as [cx, cy] (cx + '-' + cy)}
		<circle {cx} {cy} r="7" />
	{/each}
</svg>
