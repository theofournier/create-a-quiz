<script lang="ts">
	import QuestionTimerHeader from './QuestionTimerHeader.svelte';
	import type { AnswerState } from '$lib/utils/play';
	import type { Question } from '$lib/types';

	let {
		question,
		timer,
		onsubmit
	}: {
		question: Question;
		timer: number;
		onsubmit: (answer: AnswerState) => void;
	} = $props();

	let predictionText = $state('');
</script>

<div class="tex-surface-2 flex h-full flex-col overflow-hidden">
	<QuestionTimerHeader type="prediction" {timer} timeLimit={question.time_limit} />
	<div class="px-5 pb-2 pt-4 font-display text-[23px] font-semibold leading-[1.14] text-brand">
		{question.question_text}
	</div>
	<div class="px-5 pt-1">
		<textarea
			bind:value={predictionText}
			maxlength="140"
			rows={4}
			placeholder="Your prediction…"
			class="w-full resize-none rounded-[16px] border-[1.5px] border-[var(--line)] bg-white px-4 py-3.5 font-serif text-[22px] text-ink outline-none placeholder:text-ink-faint"
		></textarea>
		<div class="mt-1.5 text-right font-ui text-[12px] text-ink-faint">
			{predictionText.length} / 140
		</div>
	</div>
	<div class="mt-auto px-5 pb-6">
		<button
			onclick={() => onsubmit({ textValue: predictionText })}
			disabled={!predictionText.trim()}
			class="h-[60px] w-full rounded-[16px] bg-accent font-ui text-[18px] font-semibold text-[#3D2F18] active:opacity-90 disabled:opacity-40"
		>
			Send my prediction
		</button>
	</div>
</div>
