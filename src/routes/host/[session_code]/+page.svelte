<script lang="ts">
	import type { PageData } from './$types';
	import type { Player } from '$lib/types';
	import { brand } from '$lib/brand';
	import { getSessionState } from '$lib/state/session.svelte';
	import {
		deriveLetter,
		getLeaderboardForSession,
		type ChoiceDistribution,
		type RawAnswer
	} from '$lib/data';
	import {
		STATUS_TO_HOST,
		recentArrivals,
		postSessionNext,
		postSessionReveal,
		loadRevealData,
		type HostScreen
	} from '$lib/utils/host';

	import WaitingScreen from '$lib/components/host/WaitingScreen.svelte';
	import QuestionActiveScreen from '$lib/components/host/QuestionActiveScreen.svelte';
	import RevealScreen from '$lib/components/host/RevealScreen.svelte';
	import LeaderboardScreen from '$lib/components/host/LeaderboardScreen.svelte';
	import PodiumScreen from '$lib/components/host/PodiumScreen.svelte';

	let { data }: { data: PageData } = $props();

	const sessionState = getSessionState();

	// ── Initialization ────────────────────────────────────────────────────────
	$effect(() => {
		sessionState.setSession(data.session);
		sessionState.setPlayers(data.players);
	});

	// ── Realtime subscriptions ────────────────────────────────────────────────
	$effect(() => {
		return sessionState.subscribeSession(data.session.id);
	});

	// Live answer counter (Supabase only — active on question_active)
	$effect(() => {
		const sessionId = sessionState.session?.id;
		const questionId = currentQuestion?.id;
		if (!sessionId || !questionId || hostScreen !== 'question_active') return;
		return sessionState.subscribeAnswers(sessionId, questionId);
	});

	// ── Host state machine ────────────────────────────────────────────────────
	let hostScreen = $derived<HostScreen>(STATUS_TO_HOST[data.session.status] ?? 'waiting');
	let questionIndex = $derived(
		data.session.current_question_id
			? Math.max(
					0,
					data.questions.findIndex((q) => q.id === data.session.current_question_id)
				)
			: 0
	);
	let timer = $state(0);
	let leaderboard = $derived<Player[]>(data.leaderboard);
	let podiumLeaderboard = $state<Player[]>([]);

	$effect(() => {
		if (hostScreen !== 'podium') return;
		getLeaderboardForSession(data.session.id, 1000).then((rows) => {
			podiumLeaderboard = rows;
		});
	});

	// ── Derived ───────────────────────────────────────────────────────────────
	let currentQuestion = $derived(data.questions[questionIndex]);

	let currentChoices = $derived(
		data.allChoices
			.filter((c) => c.question_id === currentQuestion?.id)
			.sort((a, b) => a.position - b.position)
	);

	let currentDistribution = $state<ChoiceDistribution[]>([]);
	let rawAnswers = $state<RawAnswer[]>([]);

	let revealCorrect = $derived(currentChoices.find((c) => c.is_correct) ?? null);
	let revealCorrectLetter = $derived(
		revealCorrect && currentQuestion
			? deriveLetter(currentQuestion.type, revealCorrect.position)
			: '?'
	);
	let revealCorrectPct = $derived(currentDistribution.find((d) => d.choice.is_correct)?.pct ?? 0);
	let isSurvey = $derived((currentQuestion?.points ?? 0) === 0);

	let totalPlayers = $derived(sessionState.totalPlayers);
	let totalQuestions = $derived(data.questions.length);
	let answerPct = $derived(
		totalPlayers > 0 ? Math.round((sessionState.answeredCount / totalPlayers) * 100) : 0
	);

	// Waiting room: 7 most recent arrivals
	let waitingDisplay = $derived(recentArrivals(sessionState.players));

	// ── Timer ─────────────────────────────────────────────────────────────────
	$effect(() => {
		if (hostScreen !== 'question_active' || !currentQuestion) return;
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

	// ── Transitions ──────────────────────────────────────────────────────────
	// Guard against double-click + visual feedback during network actions.
	let busy = $state(false);
	async function runAction(fn: () => Promise<void>) {
		if (busy) return;
		busy = true;
		try {
			await fn();
		} finally {
			busy = false;
		}
	}

	async function launchQuestion(q: typeof currentQuestion) {
		sessionState.setCurrentQuestion(q);
		sessionState.setStatus('question_active');
		hostScreen = 'question_active';
		if (sessionState.session) {
			const updated = await postSessionNext({
				session_id: sessionState.session.id,
				status: 'question_active',
				current_question_id: q.id
			});
			// Apply server timestamp locally so the timer is accurate
			if (updated?.question_started_at) {
				sessionState.session.question_started_at = updated.question_started_at;
			}
		}
	}

	async function startQuiz() {
		await launchQuestion(data.questions[0]);
	}

	async function endQuestion() {
		if (sessionState.session && currentQuestion) {
			currentDistribution = [];
			rawAnswers = [];
			await postSessionReveal(sessionState.session.id, currentQuestion.id);
			const reveal = await loadRevealData(currentQuestion, sessionState.session.id);
			leaderboard = reveal.leaderboard;
			currentDistribution = reveal.distribution;
			rawAnswers = reveal.rawAnswers;
		}
		sessionState.setStatus('reveal');
		hostScreen = 'reveal';
	}

	async function showLeaderboard() {
		sessionState.setStatus('leaderboard');
		hostScreen = 'leaderboard';
		if (sessionState.session) {
			await postSessionNext({ session_id: sessionState.session.id, status: 'leaderboard' });
		}
	}

	async function goNext() {
		if (questionIndex >= totalQuestions - 1) {
			sessionState.setStatus('finished');
			hostScreen = 'podium';
			if (sessionState.session) {
				await postSessionNext({ session_id: sessionState.session.id, status: 'finished' });
			}
		} else {
			questionIndex++;
			await launchQuestion(data.questions[questionIndex]);
		}
	}
</script>

<svelte:head>
	<title>Host — {brand.title}</title>
</svelte:head>

<!-- ── Phone shell — dark forest background ─────────────────────────────────── -->
<div class="tex-brand-deep flex h-[100dvh] flex-col overflow-hidden font-ui text-on-brand">
	{#if hostScreen === 'waiting'}
		<WaitingScreen
			sessionCode={data.session.session_code}
			{totalPlayers}
			{totalQuestions}
			recentArrivals={waitingDisplay}
			onstart={() => runAction(startQuiz)}
			{busy}
		/>
	{:else if hostScreen === 'question_active' && currentQuestion}
		<QuestionActiveScreen
			question={currentQuestion}
			{questionIndex}
			{totalQuestions}
			{timer}
			answeredCount={sessionState.answeredCount}
			{totalPlayers}
			{answerPct}
			onend={() => runAction(endQuestion)}
			{busy}
		/>
	{:else if hostScreen === 'reveal' && currentQuestion}
		<RevealScreen
			question={currentQuestion}
			{questionIndex}
			{isSurvey}
			{revealCorrect}
			{revealCorrectLetter}
			{revealCorrectPct}
			distribution={currentDistribution}
			{rawAnswers}
			onshowleaderboard={() => runAction(showLeaderboard)}
			{busy}
		/>
	{:else if hostScreen === 'leaderboard'}
		<LeaderboardScreen
			sessionCode={data.session.session_code}
			{leaderboard}
			isLastQuestion={questionIndex >= totalQuestions - 1}
			onnext={() => runAction(goNext)}
			{busy}
		/>
	{:else if hostScreen === 'podium'}
		<PodiumScreen leaderboard={podiumLeaderboard} />
	{/if}
</div>
