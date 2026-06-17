<script lang="ts">
	import Monogram from '$lib/components/Monogram.svelte';
	import { brand } from '$lib/brand';

	let { sessionCode, tone = 'brand' }: { sessionCode: string; tone?: 'brand' | 'surface-2' } =
		$props();

	let monoColor = $derived(tone === 'brand' ? 'var(--accent-soft)' : 'var(--brand)');
	let titleCls = $derived(tone === 'brand' ? 'text-on-brand' : 'text-brand');
	let codeCls = $derived(tone === 'brand' ? 'text-(--on-brand-soft)' : 'text-ink-faint');
</script>

<div class="z-10 flex items-center justify-between px-10 pt-6">
	<div class="flex items-center gap-3">
		<Monogram size={34} color={monoColor} />
		<span class="font-display pl-[0.28em] text-sm tracking-[0.28em] {titleCls}"
			>{brand.title}</span
		>
	</div>
	<span class="font-ui text-[13px] tracking-[0.14em] {codeCls}">{sessionCode}</span>
</div>
