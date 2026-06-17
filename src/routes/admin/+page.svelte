<script lang="ts">
	import type { PageData } from './$types';
	import { goto } from '$app/navigation';
	import { createQuiz } from '$lib/data';
	import AdminSidebar from '$lib/components/admin/AdminSidebar.svelte';
	import SectionHeader from '$lib/components/admin/SectionHeader.svelte';
	import CreateQuizForm from '$lib/components/admin/CreateQuizForm.svelte';
	import QuizList from '$lib/components/admin/QuizList.svelte';
	import { brand } from '$lib/brand';

	let { data }: { data: PageData } = $props();

	let quizzes = $derived(data.quizzes);

	// ── Create quiz form ─────────────────────────────────────────────────────
	let showCreateForm = $state(false);
	let creating = $state(false);
	let createError = $state<string | null>(null);

	async function handleCreate(title: string) {
		if (!title) return;
		creating = true;
		createError = null;
		try {
			const quiz = await createQuiz(title);
			await goto(`/admin/quiz/${quiz.id}`);
		} catch (e) {
			createError = e instanceof Error ? e.message : 'Error while creating';
			creating = false;
		}
	}
</script>

<svelte:head>
	<title>Admin — {brand.title}</title>
</svelte:head>

<div class="tex-surface-2 flex h-[100dvh] overflow-hidden font-serif text-ink">
	<AdminSidebar />

	<!-- Main -->
	<div class="flex min-w-0 flex-1 flex-col">
		<SectionHeader eyebrow="Dashboard" title="Your quizzes">
			{#snippet action()}
				<button
					onclick={() => {
						showCreateForm = !showCreateForm;
						createError = null;
					}}
					class="cursor-pointer rounded-full border-none bg-brand px-6 py-3 font-ui text-[14px] font-semibold text-white shadow-[0_8px_20px_rgba(45,74,53,0.22)]"
				>
					+ New quiz
				</button>
			{/snippet}
		</SectionHeader>

		{#if showCreateForm}
			<CreateQuizForm
				{creating}
				{createError}
				oncreate={handleCreate}
				oncancel={() => (showCreateForm = false)}
			/>
		{/if}

		<QuizList {quizzes} onselect={(id) => goto(`/admin/quiz/${id}`)} />
	</div>
</div>
