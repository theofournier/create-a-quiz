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
	<QuestionTimerHeader type="true_false" {timer} timeLimit={question.time_limit} />
	<div class="px-5 pb-2 pt-4 font-display text-[27px] font-semibold leading-[1.14] text-brand">
		{question.question_text}
	</div>
	<div class="flex flex-1 flex-col gap-3.5 px-5 pb-6 pt-2.5">
		<button
			onclick={() => onsubmit({ choiceId: choices[0]?.id })}
			class="flex flex-1 flex-col items-center justify-center gap-1.5 rounded-[20px] text-white shadow-[0_8px_22px_rgba(91,126,84,0.3)] active:opacity-90"
			style="background: var(--true)"
		>
			<span class="text-[34px]">✓</span>
			<span class="font-display text-[40px] font-semibold">TRUE</span>
		</button>
		<button
			onclick={() => onsubmit({ choiceId: choices[1]?.id })}
			class="flex flex-1 flex-col items-center justify-center gap-1.5 rounded-[20px] bg-white active:opacity-90"
			style="color:#B06A55; border: 2px solid rgba(176,106,85,0.4)"
		>
			<span class="text-[34px]">✕</span>
			<span class="font-display text-[40px] font-semibold">FALSE</span>
		</button>
	</div>
</div>
