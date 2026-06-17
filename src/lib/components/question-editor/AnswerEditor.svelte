<script lang="ts">
	import LetterToken from '$lib/components/LetterToken.svelte';
	import type { Question, Choice } from '$lib/types';

	let { question = $bindable(), choices = $bindable() }: { question: Question; choices: Choice[] } =
		$props();

	function toggleCorrect(choiceId: string) {
		if (question.type === 'true_false') {
			choices = choices.map((c) => ({ ...c, is_correct: c.id === choiceId }));
		} else {
			choices = choices.map((c) => (c.id === choiceId ? { ...c, is_correct: !c.is_correct } : c));
		}
	}

	function addChoice() {
		choices = [
			...choices,
			{
				id: crypto.randomUUID(),
				question_id: question.id,
				label: '',
				is_correct: false,
				position: choices.length
			}
		];
	}
</script>

<div>
	<div class="mb-2 font-ui text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-faint">
		{question.points > 0 ? 'Answers · ✓ = correct answer' : 'Poll options'}
	</div>

	{#if question.type === 'multiple_choice' || question.type === 'mystery_photo' || question.type === 'audience'}
		<div class="flex flex-col gap-2.5">
			{#each choices as choice, i (choice.id)}
				<div
					class="flex items-center gap-2.5 rounded-[10px] border bg-white px-3 py-2.5"
					style="border-color: {choice.is_correct ? 'var(--accent)' : 'var(--line)'}"
				>
					<LetterToken
						letter={String.fromCharCode(65 + i)}
						tone={choice.is_correct ? 'accent' : 'outline'}
						size={30}
					/>
					<input
						bind:value={choice.label}
						class="flex-1 bg-transparent font-serif text-[18px] text-ink outline-none placeholder:text-ink-faint"
						placeholder="Answer {String.fromCharCode(65 + i)}…"
					/>
					{#if question.points > 0}
						<button
							onclick={() => toggleCorrect(choice.id)}
							class="grid h-[22px] w-[22px] shrink-0 cursor-pointer place-items-center rounded-full border-2 text-[12px]"
							style="border-color: {choice.is_correct
								? 'var(--accent-deep)'
								: 'var(--line)'}; background: {choice.is_correct
								? 'var(--accent)'
								: 'transparent'}; color: #3D2F18"
						>
							{#if choice.is_correct}✓{/if}
						</button>
					{/if}
				</div>
			{/each}
			{#if choices.length < 4}
				<button
					onclick={addChoice}
					class="cursor-pointer self-start rounded-[10px] border px-3.5 py-2.5 font-ui text-[13px] font-semibold text-brand"
					style="border: 1.5px dashed var(--line); background: none"
				>
					+ Add a choice
				</button>
			{/if}
		</div>
	{:else if question.type === 'true_false'}
		<div class="flex gap-3">
			{#each choices as choice (choice.id)}
				<button
					onclick={() => toggleCorrect(choice.id)}
					class="flex h-[70px] flex-1 cursor-pointer items-center justify-center gap-2.5 rounded-[12px] border-2 font-serif text-[24px] font-semibold"
					style="border-color: {choice.is_correct
						? 'var(--accent)'
						: 'var(--line)'}; background: {choice.is_correct
						? 'rgba(201,169,110,0.12)'
						: '#fff'}; color: {choice.is_correct ? 'var(--accent-deep)' : 'var(--ink-soft)'}"
				>
					{choice.label}
					{#if choice.is_correct}<span class="text-[14px]">✓ correct</span>{/if}
				</button>
			{/each}
		</div>
	{:else if question.type === 'estimation'}
		<div class="flex gap-3">
			<div class="flex-1">
				<div
					class="mb-2 font-ui text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-faint"
				>
					Target value (hidden)
				</div>
				<div
					class="flex h-[50px] items-center rounded-[10px] border bg-white px-3.5"
					style="border-color: var(--line)"
				>
					<input
						type="number"
						bind:value={question.target_number}
						class="flex-1 bg-transparent font-ui text-[20px] font-semibold tabular-nums text-brand outline-none"
					/>
				</div>
			</div>
		</div>
	{:else if question.type === 'who_said_it'}
		<div class="flex gap-3">
			{#each choices as choice (choice.id)}
				{@const isAnswer = question.speaker === choice.label.toLowerCase()}
				<button
					onclick={() => (question.speaker = choice.label.toLowerCase())}
					class="flex flex-1 cursor-pointer flex-col items-center rounded-[12px] border-2 bg-white p-3.5 text-center"
					style="border-color: {isAnswer ? 'var(--accent)' : 'var(--line)'}"
				>
					<div class="font-serif text-[20px] font-semibold text-ink">{choice.label}</div>
					{#if isAnswer}
						<div class="mt-1 font-ui text-[12px] font-semibold text-accent-deep">
							✓ this is the answer
						</div>
					{/if}
				</button>
			{/each}
		</div>
	{:else if question.type === 'great_debate'}
		<div class="flex gap-3">
			{#each choices as choice, i (choice.id)}
				<div
					class="flex h-[70px] flex-1 items-center justify-center rounded-[12px] border bg-white px-3"
					style="border-color: var(--line)"
				>
					<input
						bind:value={choice.label}
						class="w-full bg-transparent text-center font-serif text-[20px] font-semibold text-ink outline-none placeholder:text-ink-faint"
						placeholder="Option {i + 1}…"
					/>
				</div>
			{/each}
		</div>
	{:else if question.type === 'prediction'}
		<div
			class="flex h-[50px] items-center rounded-[10px] border bg-white px-3.5 font-serif text-[18px] italic text-ink-faint"
			style="border: 1px dashed var(--line)"
		>
			{question.question_text || 'Free text from guests'}
		</div>
	{/if}
</div>
