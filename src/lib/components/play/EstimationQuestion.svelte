<script lang="ts">
	import QuestionTimerHeader from './QuestionTimerHeader.svelte';
	import { estimMaxFor, type AnswerState } from '$lib/utils/play';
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

	let estimMax = $derived(estimMaxFor(question));
	let estimValue = $derived(Math.round((question.target_number ?? 150) * 0.35));
</script>

<div class="tex-surface-2 flex h-full flex-col overflow-hidden">
	<QuestionTimerHeader type="estimation" {timer} timeLimit={question.time_limit} />
	<div class="px-5 pb-2 pt-4 font-display text-[23px] font-semibold leading-[1.14] text-brand">
		{question.question_text}
	</div>
	<div class="flex flex-1 flex-col justify-center px-6">
		<div class="mb-6 text-center">
			<span class="font-ui text-[52px] font-bold tabular-nums text-brand">
				{estimValue}
			</span>
			<span class="ml-1.5 font-ui text-[20px] text-ink-soft">km</span>
		</div>
		<div class="relative h-[14px] rounded-full" style="background: rgba(45,74,53,0.12)">
			<div
				class="absolute inset-y-0 left-0 rounded-full"
				style="width: {(estimValue / estimMax) *
					100}%; background: linear-gradient(90deg,var(--brand-soft),var(--accent))"
			></div>
			<div
				class="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 h-[34px] w-[34px] rounded-full border-[3px] border-accent bg-white shadow-[0_3px_10px_rgba(0,0,0,0.2)]"
				style="left: {(estimValue / estimMax) * 100}%"
			></div>
			<input
				type="range"
				min="0"
				max={estimMax}
				step="5"
				bind:value={estimValue}
				class="absolute inset-0 h-full w-full cursor-pointer opacity-0"
			/>
		</div>
		<div class="mt-2.5 flex justify-between font-ui text-[13px] text-ink-faint">
			<span>0 km</span>
			<span>{estimMax} km</span>
		</div>
	</div>
	<div class="px-5 pb-6">
		<button
			onclick={() => onsubmit({ numericValue: estimValue })}
			class="h-[60px] w-full rounded-[16px] bg-brand font-ui text-[18px] font-semibold text-white active:opacity-90"
		>
			Confirm {estimValue} km
		</button>
	</div>
</div>
