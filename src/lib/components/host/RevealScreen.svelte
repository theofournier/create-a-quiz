<script lang="ts">
	import HostTopBar from './HostTopBar.svelte';
	import DistBar from '$lib/components/DistBar.svelte';
	import LetterToken from '$lib/components/LetterToken.svelte';
	import type { Question, Choice } from '$lib/types';
	import type { ChoiceDistribution, RawAnswer } from '$lib/data';

	let {
		question,
		questionIndex,
		isSurvey,
		revealCorrect,
		revealCorrectLetter,
		revealCorrectPct,
		distribution,
		rawAnswers,
		onshowleaderboard,
		busy = false
	}: {
		question: Question;
		questionIndex: number;
		isSurvey: boolean;
		revealCorrect: Choice | null;
		revealCorrectLetter: string;
		revealCorrectPct: number;
		distribution: ChoiceDistribution[];
		rawAnswers: RawAnswer[];
		onshowleaderboard: () => void;
		busy?: boolean;
	} = $props();
</script>

<HostTopBar label="Reveal · Q{questionIndex + 1}">
	{#snippet right()}
		<span class="text-[11px]" style="color:#7FB86B">✓ closed</span>
	{/snippet}
</HostTopBar>

<!-- Question text (smaller) + correct-answer card -->
<div class="px-5 pt-3.5">
	<div class="font-serif text-[18px] leading-snug text-(--on-brand-soft)">
		{question.question_text}
	</div>

	{#if question.type === 'estimation' && question.target_number !== null}
		<!-- Estimation: target value -->
		<div
			class="mt-2.5 flex items-center gap-3 rounded-[14px] p-3"
			style="background: linear-gradient(160deg,rgba(217,190,139,0.22),rgba(201,169,110,0.12)); border:1px solid rgba(201,169,110,0.4)"
		>
			<div>
				<div class="text-[11px] tracking-[0.1em] text-accent-soft">EXACT ANSWER</div>
				<div class="font-display text-[28px] font-bold tabular-nums text-on-brand">
					{question.target_number.toLocaleString('en-US')} km
				</div>
			</div>
		</div>
	{:else if isSurvey}
		<!-- Poll: no correct answer -->
		<div class="mt-2.5">
			<div class="font-script text-[22px] text-accent-soft">vote results</div>
		</div>
	{:else if revealCorrect}
		<!-- Multiple choice / True-False / Who / Photo: correct-answer card -->
		<div
			class="mt-2.5 flex items-center gap-3 rounded-[14px] p-3"
			style="background: linear-gradient(160deg,rgba(217,190,139,0.22),rgba(201,169,110,0.12)); border:1px solid rgba(201,169,110,0.4)"
		>
			<LetterToken letter={revealCorrectLetter} tone="accent" size={40} />
			<div>
				<div class="text-[11px] tracking-[0.1em] text-accent-soft">CORRECT ANSWER</div>
				<div class="font-serif text-[22px] font-semibold text-on-brand">
					{revealCorrect.label}{#if revealCorrectPct > 0}
						· {revealCorrectPct}%{/if}
				</div>
			</div>
		</div>
	{/if}
</div>

<!-- Vote distribution (choices) -->
{#if distribution.length > 0}
	<div class="mx-5 mt-3.5 flex flex-col gap-3 overflow-y-auto">
		{#each distribution as dist (dist.choice.id)}
			<DistBar
				letter={dist.letter}
				label={dist.choice.label}
				pct={dist.pct}
				correct={dist.choice.is_correct}
				dark={true}
			/>
		{/each}
	</div>
{:else if rawAnswers.length > 0}
	<div class="mx-5 mt-3.5 flex flex-col gap-1.5 overflow-y-auto">
		{#each rawAnswers as a (a)}
			<div class="flex items-baseline justify-between rounded-[10px] bg-white/6 px-3 py-1.5">
				<span class="font-ui text-[13px] text-on-brand">{a.player_nickname}</span>
				<span class="font-serif text-[15px] font-semibold text-accent-soft">
					{#if a.numeric_value !== null}
						{a.numeric_value.toLocaleString('en-US')} km
					{:else}
						{a.text_value ?? '—'}
					{/if}
				</span>
			</div>
		{/each}
	</div>
{/if}

<!-- Actions -->
<div class="mt-auto flex flex-col gap-2.5 px-4 pb-5 pt-3.5">
	<button
		onclick={onshowleaderboard}
		disabled={busy}
		class="flex min-h-[64px] w-full items-center justify-center rounded-[18px] font-ui text-[18px] font-semibold disabled:cursor-not-allowed disabled:opacity-60"
		style="background: var(--brand-soft); color:#16271a"
	>
		{busy ? 'Loading…' : 'Show the leaderboard'}
	</button>
</div>
