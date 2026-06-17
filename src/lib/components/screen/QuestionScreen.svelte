<script lang="ts">
	import { deriveLetter } from '$lib/data';
	import LetterToken from '$lib/components/LetterToken.svelte';
	import ScreenChrome from './ScreenChrome.svelte';
	import Watermarks from './Watermarks.svelte';
	import { CHOICE_TONES } from '$lib/utils/screen';
	import { photoBlurFor } from '$lib/utils/play';
	import type { Question, Choice } from '$lib/types';

	let {
		question,
		choices,
		questionIndex,
		totalQuestions,
		sessionCode,
		timer,
		answeredCount,
		totalPlayers
	}: {
		question: Question | undefined;
		choices: Choice[];
		questionIndex: number;
		totalQuestions: number;
		sessionCode: string;
		timer: number;
		answeredCount: number;
		totalPlayers: number;
	} = $props();

	let photoBlur = $derived(photoBlurFor(question, timer));
</script>

<div class="tex-surface-2 absolute inset-0 flex flex-col text-ink">
	<Watermarks tone="surface-2" />

	<ScreenChrome {sessionCode} tone="surface-2" />

	<!-- Countdown ring (absolute top-right) -->
	{#if question}
		<div class="absolute right-10 top-6 z-20">
			<div class="relative inline-grid place-items-center" style:width="84px" style:height="84px">
				<svg class="-rotate-90" width="84" height="84">
					<circle
						cx="42"
						cy="42"
						r={38.5}
						stroke="rgba(45,74,53,0.12)"
						stroke-width="7"
						fill="none"
					/>
					<circle
						class="transition-[stroke-dashoffset] duration-1000 ease-linear"
						cx="42"
						cy="42"
						r={38.5}
						stroke={timer <= Math.ceil(question.time_limit * 0.25) ? '#D98A6A' : 'var(--accent)'}
						stroke-width="7"
						fill="none"
						stroke-linecap="round"
						stroke-dasharray={2 * Math.PI * 38.5}
						stroke-dashoffset={2 * Math.PI * 38.5 * (1 - timer / question.time_limit)}
					/>
				</svg>
				<span class="font-ui absolute font-bold tabular-nums text-brand" style:font-size="30px"
					>{timer}</span
				>
			</div>
		</div>
	{/if}

	<!-- Question eyebrow -->
	<div class="z-10 mt-2.5 text-center">
		<div class="font-ui text-xs tracking-[0.16em] text-ink-faint">
			QUESTION {questionIndex + 1} / {totalQuestions}
			{#if question}
				· {question.type.replace('_', ' ').toUpperCase()}
			{/if}
		</div>
	</div>

	{#if question?.type === 'mystery_photo'}
		<!-- Mystery-photo layout: polaroid left, choices right -->
		<div class="z-10 flex flex-1 items-center gap-[46px] px-[60px]">
			<!-- Polaroid -->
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
							class="object-cover transition-[filter] duration-1000 ease-linear"
							style:width="420px"
							style:height="420px"
							style:border-radius="2px"
							style:filter="blur({photoBlur}px)"
						/>
					{:else}
						<div
							class="ph"
							style:width="420px"
							style:height="420px"
							style:border-radius="2px"
							style:filter="blur({photoBlur}px)"
						>
							mystery photo
						</div>
					{/if}
				</div>
				<div
					class="font-ui absolute -right-3.5 -top-2.5 rounded-full px-3 py-1.5 text-xs font-semibold text-white"
					style:background="var(--brand)"
					style:transform="rotate(4deg)"
				>
					revealing…
				</div>
			</div>

			<!-- Question + choices -->
			<div class="flex-1">
				<div class="font-ui mb-2.5 text-xs tracking-[0.16em] text-ink-faint">MYSTERY PHOTO</div>
				<div class="font-display mb-5 text-[38px] font-semibold leading-[1.1] text-brand">
					{question.question_text}
				</div>
				<div class="grid grid-cols-2 gap-3">
					{#each choices as choice (choice.id)}
						{@const letter = deriveLetter(question.type, choice.position)}
						<div
							class="flex items-center gap-3 rounded-[14px] bg-white px-4 py-3"
							style:box-shadow="var(--shadow-card)"
						>
							<LetterToken {letter} tone="brand" size={36} />
							<span class="font-serif text-2xl font-semibold text-ink">{choice.label}</span>
						</div>
					{/each}
				</div>
			</div>
		</div>
	{:else}
		<!-- Standard layout (multiple choice + all other types) -->
		<div class="z-10 px-[70px] py-1 text-center" style:padding-top="4px" style:padding-bottom="2px">
			<div class="font-display text-[44px] font-semibold leading-[1.08] text-brand">
				{#if question}
					{question.question_text}
				{/if}
			</div>
		</div>

		{#if choices.length > 0}
			<!-- Choice grid -->
			<div class="z-10 grid flex-1 grid-cols-2 content-center gap-4 px-[50px] pb-10 pt-3.5">
				{#each choices as choice, i (choice.id)}
					{@const letter = deriveLetter(question!.type, choice.position)}
					<div
						class="flex items-center gap-4.5 rounded-[18px] bg-white px-6 py-5"
						style:box-shadow="var(--shadow-card)"
						style:border="1px solid var(--line-soft)"
					>
						<span
							class="grid shrink-0 place-items-center rounded-xl font-display text-[26px] font-semibold"
							style:width="48px"
							style:height="48px"
							style:background={CHOICE_TONES[i % CHOICE_TONES.length]}
							style:color={i === 2 ? '#3D2F18' : '#fff'}>{letter}</span
						>
						<span class="font-serif text-[32px] font-semibold text-ink">{choice.label}</span>
					</div>
				{/each}
			</div>
		{:else}
			<!-- Questions without choices (estimation, prediction) -->
			<div class="z-10 flex flex-1 items-center justify-center">
				<div class="font-script text-[48px] text-brand opacity-50">
					{question?.type === 'estimation' ? 'Enter your estimate…' : 'Answer freely…'}
				</div>
			</div>
		{/if}
	{/if}

	<!-- Answers counter -->
	<div class="absolute bottom-6 left-1/2 z-20 -translate-x-1/2">
		<div
			class="inline-flex items-center gap-3 rounded-full px-5 py-2.5"
			style:background="rgba(45,74,53,0.08)"
			style:border="1px solid rgba(45,74,53,0.12)"
		>
			<span class="h-2 w-2 rounded-full" style:background="var(--brand)" style:opacity="0.5"
			></span>
			<span class="font-ui text-[18px] font-semibold text-brand tabular-nums">
				{answeredCount}
				<span class="font-normal opacity-50">/ {totalPlayers}</span>
			</span>
			<span class="font-ui text-[13px] tracking-[0.08em] text-ink-faint">answers</span>
		</div>
	</div>
</div>
