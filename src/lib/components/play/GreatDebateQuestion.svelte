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

<div class="tex-brand-deep flex h-full flex-col overflow-hidden text-on-brand">
	<div class="px-5 pt-2.5">
		<div class="mb-1.5 font-ui text-[11px] tracking-[0.12em] text-accent-soft">
			GREAT DEBATE · POLL
		</div>
	</div>
	<div class="px-5 pb-1 pt-2 font-display text-[28px] font-semibold leading-[1.12] text-on-brand">
		{question.question_text}
	</div>
	<div class="px-5 pb-4 font-serif text-[16px] text-[var(--on-brand-soft)]">
		No points — just your heart. The newlyweds will decide!
	</div>
	<div class="mt-auto flex flex-col gap-3 px-5 pb-6">
		{#each choices as choice, i (choice.id)}
			<button
				onclick={() => onsubmit({ choiceId: choice.id })}
				class="min-h-[68px] w-full rounded-[18px] font-serif text-[23px] font-semibold active:opacity-85"
				style={i === 0
					? 'background: var(--brand-soft); color: #16271a; border: none'
					: 'background: rgba(255,255,255,0.08); color: var(--on-brand); border: 1px solid rgba(255,255,255,0.18)'}
			>
				{choice.label}
			</button>
		{/each}
	</div>
</div>
