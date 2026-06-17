<script lang="ts">
	import type { Snippet } from 'svelte';

	/* Polaroid-style image frame, tilted. Pass `children` to render a real image,
	   otherwise a hatched placeholder with `caption` is shown. */
	interface Props {
		w?: number;
		h?: number;
		rotate?: number;
		caption?: string;
		label?: string;
		class?: string;
		children?: Snippet;
	}
	let {
		w = 150,
		h = 150,
		rotate = -3,
		caption = 'photo',
		label,
		class: klass = '',
		children
	}: Props = $props();
</script>

<div
	class="rounded-xs bg-white px-2 pb-7.5 pt-2 shadow-polaroid {klass}"
	style:transform="rotate({rotate}deg)"
>
	{#if children}
		<div class="overflow-hidden" style:width="{w}px" style:height="{h}px">
			{@render children()}
		</div>
	{:else}
		<div class="ph" style:width="{w}px" style:height="{h}px">{caption}</div>
	{/if}
	{#if label}
		<div class="font-script mt-1 text-center text-[18px] leading-none text-brand">
			{label}
		</div>
	{/if}
</div>
