<script lang="ts">
	/* QR placeholder — deterministic blocky grid (decorative, not a real QR). */
	interface Props {
		size?: number;
		fg?: string;
		bg?: string;
	}
	let { size = 120, fg = '#243127', bg = '#fff' }: Props = $props();

	const n = 11;
	const cells: { x: number; y: number }[] = [];
	for (let y = 0; y < n; y++) {
		for (let x = 0; x < n; x++) {
			const corner = (x < 3 && y < 3) || (x > n - 4 && y < 3) || (x < 3 && y > n - 4);
			const on =
				corner ||
				((x * 7 + y * 13 + x * y) % 3 === 0 &&
					!(x < 4 && y < 4) &&
					!(x > n - 5 && y < 4) &&
					!(x < 4 && y > n - 5));
			if (on) cells.push({ x, y });
		}
	}
</script>

<div
	class="inline-block rounded-[10px] shadow-[0_2px_10px_rgba(0,0,0,0.12)]"
	style:padding="{size * 0.08}px"
	style:background-color={bg}
>
	<svg
		width={size}
		height={size}
		viewBox="0 0 {n} {n}"
		fill={fg}
		shape-rendering="crispEdges"
		aria-hidden="true"
	>
		{#each cells as { x, y } (x + '-' + y)}
			<rect {x} {y} width="1" height="1" />
		{/each}
	</svg>
</div>
