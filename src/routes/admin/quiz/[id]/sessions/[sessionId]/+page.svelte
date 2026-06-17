<script lang="ts">
	import type { PageData } from './$types';
	import { deletePlayer, deleteSession } from '$lib/data';
	import { goto } from '$app/navigation';
	import { page } from '$app/state';

	import SessionHeader from '$lib/components/admin-session/SessionHeader.svelte';
	import InfoCards from '$lib/components/admin-session/InfoCards.svelte';
	import CurrentQuestionCard from '$lib/components/admin-session/CurrentQuestionCard.svelte';
	import PlayersTable from '$lib/components/admin-session/PlayersTable.svelte';

	let { data }: { data: PageData } = $props();

	// ── Reactive session (writable derived: resyncs from load data,
	//    and InfoCards can write inline edits back through bind:session) ───
	let session = $derived({ ...data.session });

	let players = $derived([...data.players]);

	// ── Delete player ────────────────────────────────────────────────────
	let deletingId = $state<string | null>(null);

	async function handleDeletePlayer(id: string, nickname: string) {
		if (!confirm(`Delete "${nickname}"?`)) return;
		deletingId = id;
		try {
			await deletePlayer(id);
			players = players.filter((p) => p.id !== id);
		} finally {
			deletingId = null;
		}
	}

	// ── Elapsed time for current question ────────────────────────────────
	let elapsed = $state(0);

	$effect(() => {
		if (!session.question_started_at || session.status !== 'question_active') {
			elapsed = 0;
			return;
		}
		const start = Date.parse(session.question_started_at);
		function tick() {
			elapsed = Math.floor((Date.now() - start) / 1000);
		}
		tick();
		const id = setInterval(tick, 1000);
		return () => clearInterval(id);
	});

	let currentQuestionIndex = $derived(
		data.currentQuestion ? data.questions.findIndex((q) => q.id === data.currentQuestion?.id) : -1
	);

	let quizId = $derived(page.params.id ?? '');

	// ── Delete session ────────────────────────────────────────────────────
	let deletingSession = $state(false);

	async function handleDeleteSession() {
		if (!confirm('Delete this session? This action is irreversible.')) return;
		deletingSession = true;
		try {
			await deleteSession(session.id);
			await goto(`/admin/quiz/${quizId}/sessions`);
		} finally {
			deletingSession = false;
		}
	}

	// ── External links ────────────────────────────────────────────────────
	let playUrl = $derived(`/play?session_code=${session.session_code}`);
	let hostUrl = $derived(`/host?session_code=${session.session_code}&host_pin=${session.host_pin}`);
	let screenUrl = $derived(`/screen/${session.session_code}`);
</script>

<SessionHeader
	{quizId}
	sessionCode={session.session_code}
	{playUrl}
	{hostUrl}
	{screenUrl}
	{deletingSession}
	ondelete={handleDeleteSession}
/>

<div class="flex-1 overflow-y-auto px-[34px] py-6">
	<InfoCards bind:session questions={data.questions} />

	{#if data.currentQuestion}
		<CurrentQuestionCard
			question={data.currentQuestion}
			questionIndex={currentQuestionIndex}
			totalQuestions={data.questions.length}
			{elapsed}
			questionStartedAt={session.question_started_at}
		/>
	{:else if session.status !== 'waiting' && session.status !== 'finished'}
		<div
			class="mb-6 rounded-[14px] border border-dashed px-5 py-4 font-ui text-[13px] text-ink-faint"
			style="border-color: var(--line)"
		>
			No active question at the moment.
		</div>
	{/if}

	<PlayersTable {players} {deletingId} ondelete={handleDeletePlayer} />
</div>
