<script lang="ts">
	import type { Snippet } from 'svelte';
	import Eyebrow from '$lib/components/Eyebrow.svelte';

	let { eyebrow, title, action }: { eyebrow: string; title: string; action?: Snippet } = $props();
</script>

<div
	class="flex items-end justify-between border-b px-[34px] py-[24px]"
	style="border-color: var(--line)"
>
	<div>
		<Eyebrow class="mb-1.5">{eyebrow}</Eyebrow>
		<div class="font-display text-[34px] font-medium leading-none text-brand">{title}</div>
	</div>
	{@render action?.()}
</div>
