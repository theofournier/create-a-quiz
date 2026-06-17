<script lang="ts">
	import TypeGlyph from '$lib/components/TypeGlyph.svelte';
	import { TYPE_LABELS } from '$lib/utils/labels';
	import { ALL_TYPES } from '$lib/utils/question-editor';
	import type { QuestionType } from '$lib/types';

	let {
		selectedType,
		onchange
	}: { selectedType: QuestionType; onchange: (t: QuestionType) => void } = $props();
</script>

<div>
	<div class="mb-2 font-ui text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-faint">
		Question type
	</div>
	<div class="flex flex-wrap gap-2">
		{#each ALL_TYPES as t (t)}
			<button
				onclick={() => onchange(t)}
				class="flex shrink-0 cursor-pointer items-center gap-1.5 rounded-[10px] px-3 py-2 font-ui text-[12.5px] font-semibold"
				style="background: {selectedType === t ? 'var(--brand)' : '#fff'}; color: {selectedType ===
				t
					? '#fff'
					: 'var(--ink-soft)'}; border: {selectedType === t ? 'none' : '1px solid var(--line)'}"
			>
				<TypeGlyph type={t} size={16} color={selectedType === t ? '#fff' : 'var(--ink-faint)'} />
				{TYPE_LABELS[t]}
			</button>
		{/each}
	</div>
</div>
