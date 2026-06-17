<script lang="ts">
	import type { Snippet } from 'svelte';
	import Monogram from '$lib/components/Monogram.svelte';

	let { label, right }: { label: string; right?: Snippet } = $props();
</script>

<div class="flex items-center justify-between px-5 pt-2">
	<div class="flex items-center gap-2">
		<Monogram size={26} color="var(--accent-soft)" />
		<span class="text-[11px] tracking-[0.16em] text-(--on-brand-soft) uppercase">{label}</span>
	</div>
	{@render right?.()}
</div>
