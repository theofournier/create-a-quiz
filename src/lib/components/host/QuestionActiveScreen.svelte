<script lang="ts">
	import HostTopBar from './HostTopBar.svelte';
	import CountdownRing from '$lib/components/CountdownRing.svelte';
	import ScoreBadge from '$lib/components/ScoreBadge.svelte';
	import TypeGlyph from '$lib/components/TypeGlyph.svelte';
	import { TYPE_LABELS } from '$lib/utils/labels';
	import type { Question } from '$lib/types';

	let {
		question,
		questionIndex,
		totalQuestions,
		timer,
		answeredCount,
		totalPlayers,
		answerPct,
		onend,
		busy = false
	}: {
		question: Question;
		questionIndex: number;
		totalQuestions: number;
		timer: number;
		answeredCount: number;
		totalPlayers: number;
		answerPct: number;
		onend: () => void;
		busy?: boolean;
	} = $props();
</script>

<HostTopBar label="Question {questionIndex + 1} / {totalQuestions}">
	{#snippet right()}
		<ScoreBadge points="{question.time_limit} s" size="sm" />
	{/snippet}
</HostTopBar>

<!-- Type + question text -->
<div class="px-5 pt-3.5">
	<div class="mb-2 flex items-center gap-2">
		<span
			class="grid h-[30px] w-[30px] place-items-center rounded-lg"
			style="background: rgba(143,168,130,0.25)"
		>
			<TypeGlyph type={question.type} size={16} color="var(--brand-soft-2)" />
		</span>
		<span class="text-[11px] tracking-[0.12em] text-(--on-brand-soft) uppercase">
			{TYPE_LABELS[question.type] ?? question.type}
		</span>
	</div>
	<div class="font-display text-[23px] font-semibold leading-[1.15] text-on-brand">
		{question.question_text}
	</div>
</div>

<!-- Centered countdown ring -->
<div class="mt-3 flex flex-col items-center">
	<CountdownRing
		value={timer}
		total={question.time_limit}
		size={120}
		urgent={timer <= Math.ceil(question.time_limit * 0.25)}
	/>
</div>

<!-- Answers counter -->
<div class="mx-4 mt-4 rounded-[16px] p-4" style="background: rgba(255,255,255,0.05)">
	<div class="flex items-baseline justify-between">
		<span class="text-[12px] text-(--on-brand-soft)">Answers received</span>
		<span class="text-[15px] font-semibold text-on-brand">
			<b class="text-[20px] text-accent-soft tabular-nums">{answeredCount}</b>
			/ {totalPlayers}
		</span>
	</div>
	<div class="mt-2.5 h-2 overflow-hidden rounded-full" style="background: rgba(255,255,255,0.10)">
		<div
			class="h-full rounded-full transition-all duration-300"
			style="width: {answerPct}%; background: linear-gradient(90deg,var(--brand-soft),var(--accent))"
		></div>
	</div>
</div>

<!-- Actions -->
<div class="mt-auto flex flex-col gap-2.5 px-4 pb-5 pt-3.5">
	<button
		onclick={onend}
		disabled={busy}
		class="flex min-h-[64px] w-full flex-col items-center justify-center gap-0.5 rounded-[18px] font-ui text-[18px] font-semibold disabled:cursor-not-allowed disabled:opacity-60"
		style="background: linear-gradient(160deg,#D9BE8B,#C9A96E); color:#3D2F18; box-shadow:0 12px 26px rgba(168,133,75,0.3)"
	>
		{busy ? 'Revealing…' : 'End the question'}
		<span class="text-[12px] font-medium opacity-70">reveals the correct answer</span>
	</button>
</div>
