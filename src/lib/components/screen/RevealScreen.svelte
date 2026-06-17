<script lang="ts">
	import DistBar from '$lib/components/DistBar.svelte';
	import ScreenChrome from './ScreenChrome.svelte';
	import Watermarks from './Watermarks.svelte';
	import type { Question, Choice } from '$lib/types';
	import type { ChoiceDistribution, RawAnswer } from '$lib/data';

	let {
		question,
		sessionCode,
		revealCorrect,
		revealCorrectLetter,
		distribution,
		rawAnswers
	}: {
		question: Question | undefined;
		sessionCode: string;
		revealCorrect: Choice | null;
		revealCorrectLetter: string;
		distribution: ChoiceDistribution[];
		rawAnswers: RawAnswer[];
	} = $props();
</script>

<div class="tex-surface-2 absolute inset-0 flex flex-col text-ink">
	<Watermarks tone="surface-2" />

	<ScreenChrome {sessionCode} tone="surface-2" />

	<!-- Correct answer -->
	<div class="z-10 py-3.5 text-center">
		<div class="font-ui text-xs tracking-[0.18em] text-ink-faint">THE CORRECT ANSWER WAS…</div>
		{#if question?.type === 'estimation' && question.target_number !== null}
			<div
				class="mt-2.5 inline-flex items-center gap-4 rounded-full px-7 py-2.5"
				style:background="linear-gradient(120deg,#D9BE8B,#C9A96E)"
				style:box-shadow="0 12px 30px rgba(168,133,75,0.3)"
			>
				<span class="font-display text-[38px] font-semibold" style:color="#3D2F18">
					{question.target_number.toLocaleString('en-US')} km
				</span>
			</div>
		{:else if revealCorrect}
			<div
				class="mt-2.5 inline-flex items-center gap-4 rounded-full px-7 py-2.5"
				style:background="linear-gradient(120deg,#D9BE8B,#C9A96E)"
				style:box-shadow="0 12px 30px rgba(168,133,75,0.3)"
			>
				<span
					class="grid place-items-center rounded-xl font-display text-[26px] font-semibold text-white"
					style:width="46px"
					style:height="46px"
					style:background="var(--brand)">{revealCorrectLetter}</span
				>
				<span class="font-display text-[38px] font-semibold" style:color="#3D2F18">
					{revealCorrect.label}
				</span>
			</div>
		{:else}
			<!-- Poll: no correct answer -->
			<div class="font-script mt-2 text-[40px] text-brand">vote results</div>
		{/if}
	</div>

	<!-- Vote distribution (choices) -->
	{#if question?.type === 'mystery_photo'}
		<!-- Mystery-photo reveal: unblurred photo + distribution side by side -->
		<div class="z-10 flex flex-1 items-center gap-10 px-10 pb-7">
			<div class="relative shrink-0">
				<div
					class="rounded-sm bg-white"
					style:padding="12px"
					style:box-shadow="var(--shadow-polaroid)"
					style:transform="rotate(-4deg)"
				>
					{#if question.image_url}
						<img
							src={question.image_url}
							alt="Mystery"
							class="object-cover"
							style:width="420px"
							style:height="420px"
							style:border-radius="2px"
						/>
					{:else}
						<div class="ph" style:width="420px" style:height="420px" style:border-radius="2px">
							mystery photo
						</div>
					{/if}
				</div>
			</div>
			<div class="flex flex-1 flex-col justify-center gap-4.5 pb-2">
				{#each distribution as dist (dist.choice.id)}
					<DistBar
						letter={dist.letter}
						label={dist.choice.label}
						pct={dist.pct}
						sub="{dist.votes} guests"
						correct={dist.choice.is_correct}
						dark={false}
					/>
				{/each}
			</div>
		</div>
	{:else if distribution.length > 0}
		<div class="z-10 flex flex-1 flex-col justify-center gap-4.5 px-22.5 pb-7">
			{#each distribution as dist (dist.choice.id)}
				<DistBar
					letter={dist.letter}
					label={dist.choice.label}
					pct={dist.pct}
					sub="{dist.votes} guests"
					correct={dist.choice.is_correct}
					dark={false}
				/>
			{/each}
		</div>
	{:else if rawAnswers.length > 0 && question?.type === 'prediction'}
		<!-- Text answers (prediction) — multi-column grid, no nicknames -->
		<div class="z-10 flex flex-1 items-center px-16 pb-7">
			<div class="columns-2 gap-5 w-full">
				{#each rawAnswers as a (a)}
					<div class="mb-4 break-inside-avoid rounded-[14px] bg-brand/8 px-5 py-4">
						<span class="font-serif text-[28px] leading-snug text-brand">
							{a.text_value ?? '—'}
						</span>
					</div>
				{/each}
			</div>
		</div>
	{:else}
		<div class="flex-1"></div>
	{/if}
</div>
