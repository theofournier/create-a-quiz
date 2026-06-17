<script lang="ts">
	import TypeGlyph from '$lib/components/TypeGlyph.svelte';
	import { TYPE_LABELS } from '$lib/utils/labels';
	import { formatTime, formatElapsed } from '$lib/utils/format';
	import type { Question } from '$lib/types';

	let {
		question,
		questionIndex,
		totalQuestions,
		elapsed,
		questionStartedAt
	}: {
		question: Question;
		questionIndex: number;
		totalQuestions: number;
		elapsed: number;
		questionStartedAt: string | null;
	} = $props();
</script>

<div
	class="mb-6 overflow-hidden rounded-[16px] border"
	style="border-color: rgba(201,169,110,0.35); background: rgba(201,169,110,0.07)"
>
	<div
		class="flex items-center justify-between border-b px-5 py-3"
		style="border-color: rgba(201,169,110,0.25)"
	>
		<div class="flex items-center gap-2.5">
			<span
				class="inline-block h-[8px] w-[8px] animate-pulse rounded-full"
				style="background: var(--accent)"
			></span>
			<span class="font-ui text-[12px] font-semibold uppercase tracking-[0.12em] text-accent-deep"
				>Active question</span
			>
		</div>
		<div class="flex items-center gap-3 font-ui text-[12px] text-ink-soft">
			<span>
				Started
				<span class="font-semibold tabular-nums text-accent-deep">{formatElapsed(elapsed)}</span> ago
			</span>
			<span class="text-ink-faint">·</span>
			<span>
				Limit:
				<span class="font-semibold text-ink">{question.time_limit}s</span>
			</span>
		</div>
	</div>
	<div class="px-5 py-4">
		<div class="mb-2 flex items-center gap-2.5">
			{#if questionIndex >= 0}
				<span class="font-ui text-[12px] font-semibold text-ink-faint"
					>Q{questionIndex + 1} / {totalQuestions}</span
				>
				<span class="text-ink-faint">·</span>
			{/if}
			<span
				class="flex items-center gap-1.5 rounded-[7px] px-2.5 py-1 font-ui text-[11px] font-semibold"
				style="background: var(--brand-tint); color: var(--brand)"
			>
				<TypeGlyph type={question.type} size={13} color="var(--brand)" />
				{TYPE_LABELS[question.type]}
			</span>
			{#if question.points === 0}
				<span
					class="rounded-[7px] px-2.5 py-1 font-ui text-[11px] font-semibold"
					style="background: rgba(140,148,134,0.18); color: var(--ink-faint)"
				>
					Poll
				</span>
			{/if}
		</div>
		<p class="font-serif text-[20px] font-semibold leading-snug text-brand">
			{question.question_text}
		</p>
		{#if questionStartedAt}
			<p class="mt-2 font-ui text-[12px] text-ink-faint">
				Started at {formatTime(questionStartedAt)}
			</p>
		{/if}
	</div>
</div>
