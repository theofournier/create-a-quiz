<script lang="ts">
	import type { Snippet } from 'svelte';

	/* Section eyebrow — small uppercase label with wide tracking. */
	interface Props {
		dark?: boolean;
		accent?: boolean;
		class?: string;
		children: Snippet;
	}
	let { dark = false, accent = false, class: klass = '', children }: Props = $props();

	let colorCls = $derived(
		accent ? 'text-accent-deep' : dark ? 'text-(--on-brand-soft)' : 'text-ink-faint'
	);
</script>

<div class="font-ui text-[11px] font-semibold uppercase tracking-[0.22em] {colorCls} {klass}">
	{@render children()}
</div>
