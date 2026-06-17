<script lang="ts">
	import { deriveLetter } from '$lib/data';
	import LetterToken from '$lib/components/LetterToken.svelte';
	import QuestionTimerHeader from './QuestionTimerHeader.svelte';
	import { TONES, BTN_CLS, letterTone, photoBlurFor, type AnswerState } from '$lib/utils/play';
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

	let photoBlur = $derived(photoBlurFor(question, timer));
</script>

<div class="tex-surface-2 flex h-full flex-col overflow-hidden">
	<QuestionTimerHeader type="mystery_photo" {timer} timeLimit={question.time_limit} />
	<div class="flex min-h-0 flex-1 flex-col px-5 pt-3">
		{#if question.image_url}
			<img
				src={question.image_url}
				alt="Mystery"
				class="min-h-0 w-full flex-1 rounded-[14px] object-cover transition-[filter] duration-1000 ease-linear"
				style="filter: blur({photoBlur}px)"
			/>
		{:else}
			<div
				class="ph min-h-0 w-full flex-1 rounded-[14px] text-[10px]"
				style="filter: blur({photoBlur}px)"
			>
				mystery photo
			</div>
		{/if}
		<div class="mt-3 font-display text-[20px] font-semibold leading-[1.15] text-brand">
			{question.question_text}
		</div>
	</div>
	<div class="grid grid-cols-2 gap-2.5 px-5 pb-6 pt-3">
		{#each choices as choice, i (choice.id)}
			{@const tone = TONES[i] ?? 'clay'}
			<button
				onclick={() => onsubmit({ choiceId: choice.id })}
				class="flex min-h-[56px] items-center gap-2.5 rounded-[16px] px-[14px] text-left shadow-[0_4px_14px_rgba(36,49,39,0.08)] active:opacity-85 {BTN_CLS[
					tone
				]}"
			>
				<LetterToken
					letter={deriveLetter(question.type, choice.position)}
					tone={letterTone(tone)}
					size={30}
				/>
				<span class="font-serif text-[18px] font-semibold leading-tight">{choice.label}</span>
			</button>
		{/each}
	</div>
</div>
