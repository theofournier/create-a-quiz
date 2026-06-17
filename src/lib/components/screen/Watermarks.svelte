<script lang="ts">
	import BotanicalSprig from '$lib/components/BotanicalSprig.svelte';

	let { tone = 'brand' }: { tone?: 'brand' | 'surface-2' } = $props();

	let color = $derived(tone === 'brand' ? 'var(--brand-soft-2)' : 'var(--brand)');
	let opacity = $derived(tone === 'brand' ? 0.1 : 0.06);
</script>

<BotanicalSprig size={220} {color} {opacity} class="absolute -top-7.5 -left-5" />
<BotanicalSprig size={180} {color} {opacity} class="absolute -bottom-10 -right-2.5 rotate-165" />
