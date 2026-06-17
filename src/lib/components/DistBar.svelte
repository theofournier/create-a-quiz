<script lang="ts">
	import LetterToken from './LetterToken.svelte';

	/* Distribution bar — vote result for one choice. Tailwind drives the static
	   layout & conditional colours; the bar fill (which can be a runtime `tone`
	   string) and its width stay inline. */
	interface Props {
		pct: number;
		label: string;
		sub?: string;
		correct?: boolean;
		tone?: string;
		dark?: boolean;
		letter?: string;
	}
	let { pct, label, sub, correct = false, tone, dark = true, letter }: Props = $props();

	let fill = $derived(
		correct
			? 'linear-gradient(90deg, var(--accent-deep), var(--accent))'
			: (tone ?? (dark ? 'rgba(143,168,130,0.55)' : 'var(--brand-soft)'))
	);
</script>

<div class="flex items-center gap-3.5">
	{#if letter}
		<LetterToken {letter} tone={correct ? 'accent' : 'outline'} size={38} />
	{/if}
	<div class="flex-1">
		<div class="mb-1.5 flex items-baseline justify-between">
			<span class="font-serif text-[21px] font-semibold {dark ? 'text-on-brand' : 'text-ink'}">
				{label}
			</span>
			<span
				class="font-ui text-base font-semibold tabular-nums {correct
					? 'text-accent'
					: dark
						? 'text-(--on-brand-soft)'
						: 'text-ink-soft'}"
			>
				{pct}%
			</span>
		</div>
		<div
			class="h-3.5 overflow-hidden rounded-full {dark
				? 'bg-[rgba(255,255,255,0.10)]'
				: 'bg-[rgba(45,74,53,0.10)]'}"
		>
			<div class="h-full rounded-full" style:width="{pct}%" style:background={fill}></div>
		</div>
		{#if sub}
			<div class="font-ui mt-1.25 text-xs {dark ? 'text-(--on-brand-soft)' : 'text-ink-faint'}">
				{sub}
			</div>
		{/if}
	</div>
</div>
