<script lang="ts">
	/* Progress bar — question N of M, accent fill. */
	interface Props {
		current: number;
		total: number;
		dark?: boolean;
		width?: string;
	}
	let { current, total, dark = false, width = '100%' }: Props = $props();
</script>

<div style:width>
	<div
		class="font-ui mb-1.75 flex justify-between text-[11px] uppercase tracking-[0.12em] {dark
			? 'text-(--on-brand-soft)'
			: 'text-ink-faint'}"
	>
		<span>Question {current}</span><span>{current} / {total}</span>
	</div>
	<div
		class="h-1.25 overflow-hidden rounded-full {dark
			? 'bg-[rgba(255,255,255,0.14)]'
			: 'bg-[rgba(45,74,53,0.12)]'}"
	>
		<div
			class="h-full rounded-full bg-[linear-gradient(90deg,var(--accent),var(--accent-soft))]"
			style:width="{(current / total) * 100}%"
		></div>
	</div>
</div>
