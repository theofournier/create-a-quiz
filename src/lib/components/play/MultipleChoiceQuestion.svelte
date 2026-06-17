<script lang="ts">
	import { deriveLetter } from '$lib/data';
	import LetterToken from '$lib/components/LetterToken.svelte';
	import QuestionTimerHeader from './QuestionTimerHeader.svelte';
	import { TONES, BTN_CLS, letterTone, type AnswerState } from '$lib/utils/play';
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
	<QuestionTimerHeader type="multiple_choice" {timer} timeLimit={question.time_limit} />
	<div class="px-5 pb-2 pt-4 font-display text-[23px] font-semibold leading-[1.14] text-brand">
		{question.question_text}
	</div>
	<div class="mt-auto flex flex-col gap-[11px] px-5 pb-6">
		{#each choices as choice, i (choice.id)}
			{@const tone = TONES[i] ?? 'clay'}
			<button
				onclick={() => onsubmit({ choiceId: choice.id })}
				class="flex min-h-[60px] w-full items-center gap-3.5 rounded-[16px] px-[18px] text-left shadow-[0_4px_14px_rgba(36,49,39,0.08)] active:opacity-85 {BTN_CLS[
					tone
				]}"
			>
				<LetterToken
					letter={deriveLetter(question.type, choice.position)}
					tone={letterTone(tone)}
					size={34}
				/>
				<span class="font-serif text-[21px] font-semibold">{choice.label}</span>
			</button>
		{/each}
	</div>
</div>
