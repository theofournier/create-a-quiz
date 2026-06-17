<script lang="ts">
	import QuestionTimerHeader from './QuestionTimerHeader.svelte';
	import type { AnswerState } from '$lib/utils/play';
	import type { Question, Choice } from '$lib/types';

	let {
		question,
		choices,
		timer,
		onsubmit
	}: {
		question: Question;
		choices: Choice[];
		timer: number;
		onsubmit: (answer: AnswerState) => void;
	} = $props();
</script>

<div class="tex-surface-2 flex h-full flex-col overflow-hidden">
	<QuestionTimerHeader type="who_said_it" {timer} timeLimit={question.time_limit} />
	<div class="px-[22px] pb-2.5 pt-4 font-serif text-[24px] italic leading-snug text-brand">
		{question.question_text}
	</div>
	<div class="flex flex-1 gap-3 px-5 pb-6 pt-1.5">
		{#each choices as choice (choice.id)}
			<button
				onclick={() => onsubmit({ choiceId: choice.id })}
				class="flex flex-1 items-center justify-center overflow-hidden rounded-[20px] border-[1.5px] border-[var(--line)] bg-white shadow-[0_6px_16px_rgba(36,49,39,0.08)] active:opacity-85"
			>
				<div class="py-3.5 font-display text-[26px] font-semibold text-brand">
					{choice.label}
				</div>
			</button>
		{/each}
	</div>
</div>
