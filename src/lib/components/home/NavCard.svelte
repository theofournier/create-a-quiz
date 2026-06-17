<script lang="ts">
	import type { Snippet } from 'svelte';

	let {
		href,
		title,
		subtitle,
		variant = 'secondary',
		icon
	}: {
		href: string;
		title: string;
		subtitle: string;
		variant?: 'primary' | 'secondary';
		icon: Snippet;
	} = $props();
</script>

{#if variant === 'primary'}
	<a
		{href}
		class="group col-span-full flex items-center gap-5 rounded-2xl bg-brand px-7 py-6 shadow-pop transition-transform hover:-translate-y-0.5 active:translate-y-0"
	>
		{@render icon()}
		<span class="flex-1 text-left">
			<span
				class="font-display block text-2xl font-semibold uppercase tracking-widest text-on-brand"
				>{title}</span
			>
			<span class="font-ui mt-0.5 block text-sm text-on-brand/70">{subtitle}</span>
		</span>
		<svg
			viewBox="0 0 24 24"
			aria-hidden="true"
			class="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-0.5"
			fill="none"
			stroke="var(--on-brand)"
			stroke-opacity="0.4"
			stroke-width="2"
			stroke-linecap="round"
			stroke-linejoin="round"
		>
			<polyline points="9 18 15 12 9 6" />
		</svg>
	</a>
{:else}
	<a
		{href}
		class="group flex items-center gap-4 rounded-2xl bg-surface px-6 py-5 shadow-card transition-transform hover:-translate-y-0.5 active:translate-y-0"
	>
		{@render icon()}
		<span>
			<span class="font-display block text-xl font-semibold uppercase tracking-widest text-ink"
				>{title}</span
			>
			<span class="font-ui mt-0.5 block text-xs text-ink-soft">{subtitle}</span>
		</span>
	</a>
{/if}
