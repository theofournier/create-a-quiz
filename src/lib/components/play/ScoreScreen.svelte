<script lang="ts">
	import BotanicalSprig from '$lib/components/BotanicalSprig.svelte';
	import ScoreBadge from '$lib/components/ScoreBadge.svelte';
	import { ordinal } from '$lib/utils/play';

	let {
		answerIsCorrect,
		answerDisplayText,
		rankDelta,
		nickname,
		score,
		lastPoints,
		rank,
		totalPlayers,
		isLastQuestion
	}: {
		answerIsCorrect: boolean | null;
		answerDisplayText: string;
		rankDelta: number;
		nickname: string;
		score: number;
		lastPoints: number;
		rank: number;
		totalPlayers: number;
		isLastQuestion: boolean;
	} = $props();
</script>

<div class="tex-surface-2 relative flex h-full flex-col overflow-hidden">
	<BotanicalSprig
		size={120}
		color="var(--brand-soft)"
		opacity={0.1}
		class="absolute -top-3 -right-4 pointer-events-none"
	/>

	<div class="relative z-10 flex flex-1 flex-col items-center justify-center px-7 text-center">
		{#if answerIsCorrect === true}
			<div
				class="mb-3 inline-flex items-center gap-2 rounded-full px-4 py-1.5"
				style="background: rgba(91,126,84,0.16)"
			>
				<span class="font-ui text-[15px]" style="color:#3f5a37">✓</span>
				<span class="font-ui text-[14px] font-semibold" style="color:#3f5a37">
					Correct answer
					{#if answerDisplayText}· {answerDisplayText}{/if}
				</span>
			</div>
		{:else if answerIsCorrect === false}
			<div
				class="mb-3 inline-flex items-center gap-2 rounded-full px-4 py-1.5"
				style="background: rgba(176,106,85,0.12)"
			>
				<span class="font-ui text-[15px]" style="color:#8a4a39">✕</span>
				<span class="font-ui text-[14px] font-semibold" style="color:#8a4a39">
					Wrong answer
					{#if answerDisplayText}· {answerDisplayText}{/if}
				</span>
			</div>
		{:else if answerDisplayText}
			<div
				class="mb-3 inline-flex items-center gap-2 rounded-full px-4 py-1.5"
				style="background: rgba(45,74,53,0.08)"
			>
				<span class="font-ui text-[14px] font-semibold text-ink-soft">{answerDisplayText}</span>
			</div>
		{/if}
		{#if rankDelta > 0}
			<div
				class="mb-4.5 inline-flex items-center gap-2 rounded-full px-4 py-1.5"
				style="background: rgba(91,126,84,0.16)"
			>
				<span class="font-ui text-[14px] font-semibold" style="color:#3f5a37">
					▲ +{rankDelta} place{rankDelta > 1 ? 's' : ''}
				</span>
			</div>
		{:else if rankDelta === 0}
			<div
				class="mb-4.5 inline-flex items-center gap-2 rounded-full px-4 py-1.5"
				style="background: rgba(45,74,53,0.08)"
			>
				<span class="font-ui text-[14px] font-semibold text-ink-soft">= same rank</span>
			</div>
		{:else}
			<div
				class="mb-4.5 inline-flex items-center gap-2 rounded-full px-4 py-1.5"
				style="background: rgba(176,106,85,0.12)"
			>
				<span class="font-ui text-[14px] font-semibold" style="color:#8a4a39">
					▼ {rankDelta} place{Math.abs(rankDelta) > 1 ? 's' : ''}
				</span>
			</div>
		{/if}

		<div class="mt-1.5 font-ui text-[62px] font-bold tabular-nums leading-none text-brand">
			{score.toLocaleString('en-US')}
		</div>
		<div class="mt-0.5 font-ui text-[13px] tracking-[0.14em] text-ink-faint">POINTS</div>

		{#if lastPoints > 0}
			<div class="mt-2.5">
				<ScoreBadge points="+{lastPoints}" size="md" />
			</div>
		{/if}

		<div
			class="mt-7 flex items-center gap-3.5 rounded-[18px] bg-white px-6 py-4 shadow-(--shadow-card)"
		>
			<span class="font-display text-[40px] font-bold text-accent-deep">
				{ordinal(rank)}
			</span>
			<div class="text-left">
				<div class="font-ui text-[12px] text-ink-faint">YOUR RANK</div>
				<div class="font-serif text-[18px] text-ink">out of {totalPlayers} guests</div>
			</div>
		</div>
	</div>

	<div class="relative z-10 px-7 pb-7 text-center">
		<div class="font-ui text-[14px] text-ink-soft">
			{#if isLastQuestion}
				Waiting for the <b class="text-brand">podium…</b>
			{:else}
				Waiting for the <b class="text-brand">next question…</b>
			{/if}
		</div>
	</div>
</div>
