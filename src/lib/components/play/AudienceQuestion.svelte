<script lang="ts">
	import type { AnswerState } from '$lib/utils/play';
	import type { Question, Choice } from '$lib/types';

	let {
		question,
		choices,
		onsubmit
	}: {
		question: Question;
		choices: Choice[];
		onsubmit: (answer: AnswerState) => void;
	} = $props();
</script>

<div class="tex-surface flex h-full flex-col overflow-hidden">
	<div class="px-5 pt-2.5">
		<div class="mb-1.5 font-ui text-[11px] tracking-[0.12em] text-accent-deep">AUDIENCE · POLL</div>
	</div>
	<div class="px-5 pb-1 pt-2 font-display text-[26px] font-semibold leading-[1.12] text-brand">
		{question.question_text}
	</div>
	<div class="px-5 pb-4 font-serif text-[15px] italic text-ink-soft">
		Vote! Your opinion counts for everyone.
	</div>
	<div class="mt-auto flex flex-col gap-3 px-5 pb-6">
		{#each choices as choice (choice.id)}
			<button
				onclick={() => onsubmit({ choiceId: choice.id })}
				class="min-h-[64px] w-full rounded-[18px] border-[1.5px] border-[var(--line)] bg-white px-5 font-serif text-[21px] font-semibold text-ink shadow-[var(--shadow-card)] active:opacity-85"
			>
				{choice.label}
			</button>
		{/each}
	</div>
</div>
