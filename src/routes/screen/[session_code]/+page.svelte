<script lang="ts">
	import type { PageData } from './$types';
	import {
		deriveLetter,
		getLeaderboardForSession,
		getDistributionForSession,
		getRawAnswersForSession
	} from '$lib/data';
	import type { ChoiceDistribution, RawAnswer } from '$lib/data';
	import type { Player } from '$lib/types';
	import { brand } from '$lib/brand';
	import { getSessionState } from '$lib/state/session.svelte';
	import { STATUS_MAP } from '$lib/utils/screen';

	import WaitingScreen from '$lib/components/screen/WaitingScreen.svelte';
	import QuestionScreen from '$lib/components/screen/QuestionScreen.svelte';
	import RevealScreen from '$lib/components/screen/RevealScreen.svelte';
	import LeaderboardScreen from '$lib/components/screen/LeaderboardScreen.svelte';
	import PodiumScreen from '$lib/components/screen/PodiumScreen.svelte';

	let { data }: { data: PageData } = $props();

	const sessionState = getSessionState();

	// ── Initialization from loaded data ───────────────────────────────────────
	$effect(() => {
		sessionState.setSession(data.session);
		sessionState.setPlayers(data.players);
	});

	// ── Supabase Realtime subscription ────────────────────────────────────────
	$effect(() => {
		return sessionState.subscribeSession(data.session.id);
	});

	$effect(() => {
		const sessionId = sessionState.session?.id;
		const questionId = currentQuestion?.id;
		if (!sessionId || !questionId || screenState !== 'question') return;
		return sessionState.subscribeAnswers(sessionId, questionId);
	});

	// ── State machine derived from the session ────────────────────────────────
	let screenState = $derived(STATUS_MAP[sessionState.session?.status ?? 'waiting'] ?? 'waiting');

	let questionIndex = $derived(
		sessionState.session?.current_question_id
			? Math.max(
					0,
					data.questions.findIndex((q) => q.id === sessionState.session!.current_question_id)
				)
			: 0
	);

	// ── Question derived values ───────────────────────────────────────────────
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

	let leaderboard = $derived(data.leaderboard);
	let top5 = $derived(leaderboard.slice(0, 5));
	let top3 = $derived([leaderboard[1], leaderboard[0], leaderboard[2]]); // visual: 2,1,3

	$effect(() => {
		if (sessionState.session?.status !== 'reveal' || !currentQuestion) return;
		const qId = currentQuestion.id;
		const sId = data.session.id;
		const needsRaw = currentQuestion.type === 'estimation' || currentQuestion.type === 'prediction';
		getLeaderboardForSession(sId, 5).then((rows) => {
			leaderboard = rows;
		});
		if (needsRaw) {
			currentDistribution = [];
			getRawAnswersForSession(qId, sId).then((rows) => {
				rawAnswers = rows;
			});
		} else {
			rawAnswers = [];
			getDistributionForSession(qId, sId).then((rows) => {
				currentDistribution = rows;
			});
		}
	});

	// ── Timer ──────────────────────────────────────────────────────────────────
	let timer = $state(20);

	$effect(() => {
		if (screenState !== 'question' || !currentQuestion) return;
		const startedAt = sessionState.session?.question_started_at;
		if (startedAt) {
			const elapsed = Math.floor((Date.now() - new Date(startedAt).getTime()) / 1000);
			timer = Math.max(0, currentQuestion.time_limit - elapsed);
		} else {
			timer = currentQuestion.time_limit;
		}
		const id = setInterval(() => {
			timer -= 1;
			if (timer <= 0) clearInterval(id);
		}, 1000);
		return () => clearInterval(id);
	});

	// ── Waiting-room nicknames ticker ─────────────────────────────────────────
	let visiblePlayerCount = $state(0);
	let allNicknames = $derived(sessionState.players.map((p) => p.nickname));

	$effect(() => {
		if (screenState !== 'waiting') {
			visiblePlayerCount = 0;
			return;
		}
		const id = setInterval(() => {
			if (visiblePlayerCount < allNicknames.length) {
				visiblePlayerCount += 1;
			}
		}, 1200);
		return () => clearInterval(id);
	});

	// ── Game URL (absolute, for the QR code — ssr=false guaranteed) ──────────
	let playUrl = $derived(
		`${window.location.origin}/play?session_code=${data.session.session_code}`
	);

	// ── Full podium ranking ───────────────────────────────────────────────────
	let podiumLeaderboard = $state<Player[]>([]);

	$effect(() => {
		if (screenState !== 'podium') return;
		getLeaderboardForSession(data.session.id, 1000).then((rows) => {
			podiumLeaderboard = rows;
		});
	});
</script>

<svelte:head>
	<title>Screen — {brand.title}</title>
</svelte:head>

<!-- ── Root: fixed 16:9 viewport ──────────────────────────────────────────── -->
<div class="relative flex h-screen w-screen flex-col overflow-hidden" style:font-family="var(--ui)">
	{#if screenState === 'waiting'}
		<WaitingScreen
			sessionCode={data.session.session_code}
			{playUrl}
			{visiblePlayerCount}
			nicknames={allNicknames}
		/>
	{:else if screenState === 'question'}
		<QuestionScreen
			question={currentQuestion}
			choices={currentChoices}
			{questionIndex}
			totalQuestions={data.questions.length}
			sessionCode={data.session.session_code}
			{timer}
			answeredCount={sessionState.answeredCount}
			totalPlayers={sessionState.totalPlayers}
		/>
	{:else if screenState === 'reveal'}
		<RevealScreen
			question={currentQuestion}
			sessionCode={data.session.session_code}
			{revealCorrect}
			{revealCorrectLetter}
			distribution={currentDistribution}
			{rawAnswers}
		/>
	{:else if screenState === 'leaderboard'}
		<LeaderboardScreen sessionCode={data.session.session_code} {top5} />
	{:else if screenState === 'podium'}
		<PodiumScreen sessionCode={data.session.session_code} {top3} leaderboard={podiumLeaderboard} />
	{/if}
</div>
