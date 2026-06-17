<script lang="ts">
	import type { PageData } from './$types';
	import { getPlayer, getPlayersForSession } from '$lib/data';
	import { getSessionState } from '$lib/state/session.svelte';
	import { beforeNavigate } from '$app/navigation';
	import type { Player } from '$lib/types';
	import { brand } from '$lib/brand';
	import {
		answerIsCorrect as computeAnswerIsCorrect,
		answerDisplayText as computeAnswerDisplayText,
		writeLastPlayer,
		type AnswerState,
		type Screen
	} from '$lib/utils/play';

	import WaitingScreen from '$lib/components/play/WaitingScreen.svelte';
	import AnsweredScreen from '$lib/components/play/AnsweredScreen.svelte';
	import ScoreScreen from '$lib/components/play/ScoreScreen.svelte';
	import PodiumScreen from '$lib/components/play/PodiumScreen.svelte';
	import LeaderboardScreen from '$lib/components/play/LeaderboardScreen.svelte';
	import MultipleChoiceQuestion from '$lib/components/play/MultipleChoiceQuestion.svelte';
	import TrueFalseQuestion from '$lib/components/play/TrueFalseQuestion.svelte';
	import EstimationQuestion from '$lib/components/play/EstimationQuestion.svelte';
	import WhoSaidItQuestion from '$lib/components/play/WhoSaidItQuestion.svelte';
	import MysteryPhotoQuestion from '$lib/components/play/MysteryPhotoQuestion.svelte';
	import GreatDebateQuestion from '$lib/components/play/GreatDebateQuestion.svelte';
	import AudienceQuestion from '$lib/components/play/AudienceQuestion.svelte';
	import PredictionQuestion from '$lib/components/play/PredictionQuestion.svelte';

	let { data }: { data: PageData } = $props();

	const sessionState = getSessionState();

	// Confirm before leaving during gameplay
	beforeNavigate(({ cancel, type }) => {
		if (type === 'popstate') {
			const ok = window.confirm('Leave the quiz in progress? Your progress will be lost.');
			if (!ok) cancel();
		}
	});

	$effect(() => {
		history.pushState(null, '', window.location.href);
		const onPopstate = () => {
			const ok = window.confirm('Leave the quiz in progress? Your progress will be lost.');
			if (!ok) history.pushState(null, '', window.location.href);
		};
		window.addEventListener('popstate', onPopstate);
		return () => window.removeEventListener('popstate', onPopstate);
	});

	// Persist player to cookie so /play can offer a resume banner
	$effect(() => {
		if (!player) return;
		writeLastPlayer({
			playerId: player.id,
			sessionCode: data.session.session_code,
			nickname: player.nickname
		});
	});

	// ── Initialization + Realtime ─────────────────────────────────────────
	$effect(() => {
		sessionState.setSession(data.session);
		sessionState.setPlayers(data.players);
	});

	$effect(() => {
		return sessionState.subscribeSession(data.session.id);
	});

	// ── Screen state machine ──────────────────────────────────────────────
	let screen = $derived<Screen>(data.session.status === 'finished' ? 'podium' : 'waiting');
	let nickname = $derived(data.player?.nickname ?? '');
	let player = $derived<Player | null>(data.player ?? null);
	let questionIndex = $state(0);
	let score = $derived(data.player?.total_score ?? 0);
	let lastPoints = $state(0);
	let rank = $derived(data.player?.rank ?? 0);
	let rankDelta = $state(0);
	let scoreSnapshot = 0;
	let rankSnapshot = 0;
	let timer = $state(20);
	let leaderboardPlayers = $state<Player[]>([]);

	let selectedAnswer = $state<AnswerState | null>(null);

	// ── Derived ──────────────────────────────────────────────────────────
	let currentQuestion = $derived(data.questions[questionIndex]);
	let currentChoices = $derived(
		data.allChoices
			.filter((c) => c.question_id === currentQuestion?.id)
			.sort((a, b) => a.position - b.position)
	);
	let totalQuestions = $derived(data.questions.length);
	let totalPlayers = $derived(sessionState.totalPlayers);

	let answerIsCorrect = $derived(
		computeAnswerIsCorrect(currentQuestion, currentChoices, selectedAnswer, lastPoints)
	);
	let answerDisplayText = $derived(
		computeAnswerDisplayText(currentQuestion, currentChoices, selectedAnswer)
	);

	// ── Auto-advance when the host starts the question ───────────────────
	$effect(() => {
		const status = sessionState.session?.status;
		const newQuestionId = sessionState.session?.current_question_id;
		if (status !== 'question_active' || !newQuestionId) return;
		if (screen === 'podium') return;

		const idx = data.questions.findIndex((q) => q.id === newQuestionId);
		if (idx >= 0 && (screen === 'waiting' || idx !== questionIndex)) {
			questionIndex = idx;
			goToQuestion();
		}
	});

	// ── Switch to podium when the session ends ────────────────────────────
	$effect(() => {
		if (
			sessionState.session?.status === 'finished' &&
			screen !== 'podium' &&
			screen !== 'leaderboard'
		) {
			screen = 'podium';
		}
	});

	// ── Subscribe to the answer count for the current question ───────────
	$effect(() => {
		const qId = sessionState.session?.current_question_id;
		const status = sessionState.session?.status;
		if (!qId || status !== 'question_active') return;
		return sessionState.subscribeAnswers(data.session.id, qId);
	});

	// ── Timer based on question_started_at ───────────────────────────────
	$effect(() => {
		if (screen !== 'question') return;
		const startedAt = sessionState.session?.question_started_at;
		if (startedAt) {
			const elapsed = Math.floor((Date.now() - new Date(startedAt).getTime()) / 1000);
			timer = Math.max(0, currentQuestion.time_limit - elapsed);
		} else {
			timer = currentQuestion.time_limit;
		}
		const id = setInterval(() => {
			if (timer > 0) timer--;
		}, 1000);
		return () => clearInterval(id);
	});

	// ── Auto-transition to score when host reveals ───────────────────────
	$effect(() => {
		if (sessionState.session?.status !== 'reveal') return;
		if (screen === 'waiting' || screen === 'score' || screen === 'podium') return;
		if (!player) {
			screen = 'score';
			return;
		}
		getPlayer(player.id).then((p) => {
			if (!p) return;
			lastPoints = p.total_score - scoreSnapshot;
			rankDelta = rankSnapshot > 0 ? rankSnapshot - (p.rank ?? 0) : 0;
			score = p.total_score;
			rank = p.rank ?? 0;
			screen = 'score';
		});
	});

	// ── Actions ──────────────────────────────────────────────────────────
	function goToQuestion() {
		scoreSnapshot = score;
		rankSnapshot = rank;
		selectedAnswer = null;
		screen = 'question';
	}

	function submitAnswer(answer: AnswerState) {
		selectedAnswer = answer;
		timer = 0;

		if (player) {
			fetch('/api/answers/submit', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					session_id: data.session.id,
					question_id: currentQuestion.id,
					player_id: player.id,
					choice_id: answer.choiceId ?? null,
					numeric_value: answer.numericValue ?? null,
					text_value: answer.textValue ?? null
				})
			}).catch(() => {
				/* non-blocking */
			});
		}

		screen = 'answered';
	}

	async function showLeaderboard() {
		leaderboardPlayers = await getPlayersForSession(data.session.id);
		screen = 'leaderboard';
	}
</script>

<svelte:head>
	<title>Play — {brand.title}</title>
</svelte:head>

<div class="flex h-[100dvh] flex-col overflow-hidden font-ui text-ink">
	{#if screen !== 'waiting' && screen !== 'podium' && screen !== 'leaderboard'}
		<div
			class="flex shrink-0 items-center justify-between border-b border-[rgba(45,74,53,0.1)] bg-(--surface-2) px-5 py-2"
		>
			<span class="font-serif text-[15px] text-brand">{nickname}</span>
			<span class="font-ui text-[12px] font-semibold tabular-nums text-ink-faint">
				{questionIndex + 1}<span class="mx-0.5 opacity-50"> / </span>{totalQuestions}
			</span>
		</div>
	{/if}

	<div class="relative min-h-0 flex-1 overflow-hidden">
		{#if screen === 'waiting'}
			<WaitingScreen {nickname} {totalPlayers} />
		{:else if screen === 'question' && currentQuestion}
			{#if currentQuestion.type === 'multiple_choice'}
				<MultipleChoiceQuestion
					question={currentQuestion}
					choices={currentChoices}
					{timer}
					onsubmit={submitAnswer}
				/>
			{:else if currentQuestion.type === 'true_false'}
				<TrueFalseQuestion
					question={currentQuestion}
					choices={currentChoices}
					{timer}
					onsubmit={submitAnswer}
				/>
			{:else if currentQuestion.type === 'estimation'}
				<EstimationQuestion question={currentQuestion} {timer} onsubmit={submitAnswer} />
			{:else if currentQuestion.type === 'who_said_it'}
				<WhoSaidItQuestion
					question={currentQuestion}
					choices={currentChoices}
					{timer}
					onsubmit={submitAnswer}
				/>
			{:else if currentQuestion.type === 'mystery_photo'}
				<MysteryPhotoQuestion
					question={currentQuestion}
					choices={currentChoices}
					{timer}
					onsubmit={submitAnswer}
				/>
			{:else if currentQuestion.type === 'great_debate'}
				<GreatDebateQuestion
					question={currentQuestion}
					choices={currentChoices}
					onsubmit={submitAnswer}
				/>
			{:else if currentQuestion.type === 'audience'}
				<AudienceQuestion
					question={currentQuestion}
					choices={currentChoices}
					onsubmit={submitAnswer}
				/>
			{:else if currentQuestion.type === 'prediction'}
				<PredictionQuestion question={currentQuestion} {timer} onsubmit={submitAnswer} />
			{/if}
		{:else if screen === 'answered'}
			<AnsweredScreen
				{answerDisplayText}
				answeredCount={sessionState.answeredCount}
				{totalPlayers}
			/>
		{:else if screen === 'score'}
			<ScoreScreen
				{answerIsCorrect}
				{answerDisplayText}
				{rankDelta}
				{nickname}
				{score}
				{lastPoints}
				{rank}
				{totalPlayers}
				isLastQuestion={questionIndex >= totalQuestions - 1}
			/>
		{:else if screen === 'podium'}
			<PodiumScreen {rank} {score} {totalPlayers} onshowleaderboard={showLeaderboard} />
		{:else if screen === 'leaderboard'}
			<LeaderboardScreen players={leaderboardPlayers} playerId={player?.id} />
		{/if}
	</div>
</div>
