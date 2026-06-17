<script lang="ts">
	import TypeGlyph from '$lib/components/TypeGlyph.svelte';
	import { TYPE_LABELS } from '$lib/utils/labels';
	import type { Question } from '$lib/types';

	let { question, index }: { question: Question; index: number } = $props();
</script>

<a
	href="questions/{question.id}"
	class="flex w-full cursor-pointer items-center gap-3.5 rounded-[12px] border bg-white px-4 py-3 text-left shadow-[var(--shadow-card)]"
	style="border-color: var(--line-soft)"
>
	<span
		aria-hidden="true"
		class="shrink-0 cursor-grab text-[16px] leading-none text-ink-faint"
		onpointerdown={(e) => e.stopPropagation()}>⠿</span
	>
	<span class="w-[26px] shrink-0 font-ui text-[13px] font-semibold text-ink-faint">
		{String(index + 1).padStart(2, '0')}
	</span>
	<span
		class="grid h-[34px] w-[34px] shrink-0 place-items-center rounded-[8px] text-brand"
		style="background: var(--brand-tint)"
	>
		<TypeGlyph type={question.type} size={18} />
	</span>
	<div class="min-w-0 flex-1">
		<div
			class="overflow-hidden text-ellipsis whitespace-nowrap font-serif text-[18px] font-semibold text-ink"
		>
			{question.question_text || '(new question)'}
		</div>
		<div class="mt-0.5 font-ui text-[11.5px] text-ink-faint">
			{TYPE_LABELS[question.type]} · {question.time_limit}s · {question.points > 0
				? 'scored'
				: 'poll'}
		</div>
	</div>
	<span class="shrink-0 pl-1.5 text-[18px] text-ink-faint">⋯</span>
</a>
