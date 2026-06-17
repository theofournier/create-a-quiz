<script lang="ts">
	import type { LayoutData } from './$types';
	import type { QuizStatus } from '$lib/types';
	import { page } from '$app/state';
	import Monogram from '$lib/components/Monogram.svelte';
	import { updateQuiz } from '$lib/data';
	import { brand } from '$lib/brand';

	let { data, children }: { data: LayoutData; children: import('svelte').Snippet } = $props();

	let quizTitle = $derived(data.quiz.title);
	let quizStatus = $derived(data.quiz.status);
	let savingStatus = $state(false);

	async function setStatus(s: QuizStatus) {
		if (s === quizStatus || savingStatus) return;
		savingStatus = true;
		try {
			await updateQuiz(data.quiz.id, { status: s });
			quizStatus = s;
		} finally {
			savingStatus = false;
		}
	}

	let editingTitle = $state(false);
	let titleDraft = $state('');
	let savingTitle = $state(false);

	function startEditTitle() {
		titleDraft = quizTitle;
		editingTitle = true;
	}

	async function saveTitle() {
		const trimmed = titleDraft.trim();
		if (!trimmed || trimmed === quizTitle) { editingTitle = false; return; }
		savingTitle = true;
		try {
			await updateQuiz(data.quiz.id, { title: trimmed });
			quizTitle = trimmed;
			editingTitle = false;
		} finally {
			savingTitle = false;
		}
	}

	function onTitleKeydown(e: KeyboardEvent) {
		if (e.key === 'Enter') saveTitle();
		if (e.key === 'Escape') { titleDraft = quizTitle; editingTitle = false; }
	}

	const TABS = [
		{ key: 'questions', label: 'Questions' },
		{ key: 'sessions', label: 'Sessions' }
	] as const;

	const TAB_KEYS = ['questions', 'sessions'] as const;
	let activeTab = $derived(
		TAB_KEYS.find((k) => page.url.pathname.split('/').includes(k)) ?? 'questions'
	);

	const STATUS_LABEL: Record<QuizStatus, string> = {
		draft: "Editing",
		ready: 'Ready to launch',
		archived: 'Archived'
	};

	const STATUS_COLOR: Record<QuizStatus, string> = {
		draft: 'var(--ink-faint)',
		ready: 'var(--brand-soft)',
		archived: 'var(--ink-faint)'
	};
</script>

<div class="tex-surface-2 flex h-[100dvh] overflow-hidden font-serif text-ink">
	<!-- Sidebar -->
	<aside class="flex w-[230px] shrink-0 flex-col bg-brand px-[22px] py-[26px] text-on-brand">
		<div class="flex items-center gap-2.5">
			<Monogram size={38} color="var(--on-brand)" />
			<div class="font-display text-[13px] leading-[1.2] tracking-[0.18em]">
				{brand.title}
			</div>
		</div>

		<!-- Back link -->
		<a
			href="/admin"
			class="mt-[26px] flex items-center gap-1.5 font-ui text-[12px] font-medium transition-opacity hover:opacity-80"
			style="color: var(--on-brand-soft)"
		>
			← All quizzes
		</a>

		<!-- Quiz info -->
		<div
			class="mt-3 rounded-[10px] border px-3.5 py-3"
			style="background: rgba(255,255,255,0.07); border-color: rgba(255,255,255,0.10)"
		>
			{#if editingTitle}
				<div class="flex items-center gap-1.5">
					<!-- svelte-ignore a11y_autofocus -->
					<input
						bind:value={titleDraft}
						onkeydown={onTitleKeydown}
						onblur={saveTitle}
						autofocus
						class="min-w-0 flex-1 rounded-sm bg-white/10 px-2 py-1 font-serif text-[13px] font-semibold leading-tight text-on-brand outline-none placeholder:text-on-brand/40"
					/>
					{#if savingTitle}
						<span class="font-ui text-[11px]" style="color: var(--on-brand-soft)">…</span>
					{/if}
				</div>
			{:else}
				<button
					onclick={startEditTitle}
					class="group flex w-full cursor-pointer items-start justify-between gap-1 text-left"
				>
					<span class="line-clamp-2 font-serif text-[14px] font-semibold leading-tight text-on-brand">
						{quizTitle}
					</span>
					<span
						class="mt-0.5 shrink-0 font-ui text-[11px] opacity-0 transition-opacity group-hover:opacity-60"
						style="color: var(--on-brand)"
					>✏</span>
				</button>
			{/if}
			<div class="mt-2.5 flex gap-1">
				{#each (['draft', 'ready', 'archived'] as QuizStatus[]) as s (s)}
					{@const isActive = quizStatus === s}
					<button
						onclick={() => setStatus(s)}
						disabled={savingStatus}
						class="flex-1 cursor-pointer rounded-[7px] py-1.25 font-ui text-[10px] font-semibold transition-colors disabled:opacity-50"
						style="background: {isActive ? (s === 'ready' ? 'var(--brand-soft)' : 'rgba(255,255,255,0.18)') : 'rgba(255,255,255,0.06)'}; color: {isActive ? (s === 'ready' ? '#1a3520' : 'var(--on-brand)') : 'var(--on-brand-soft)'}"
					>
						{s === 'draft' ? 'Draft' : s === 'ready' ? 'Ready' : 'Archived'}
					</button>
				{/each}
			</div>
		</div>

		<!-- Tab navigation -->
		<nav class="mt-4 flex flex-col gap-0.5">
			{#each TABS as tab (tab.key)}
				{@const isActive = activeTab === tab.key}
				{@const count = tab.key === 'questions' ? data.questionCount : tab.key === 'sessions' ? data.sessionCount : null}
				<a
					href="/admin/quiz/{data.quiz.id}/{tab.key}"
					class="flex cursor-pointer items-center justify-between rounded-[10px] px-[14px] py-[10px] font-ui text-[14px] transition-colors"
					style="font-weight: {isActive ? 600 : 500}; background: {isActive
						? 'rgba(255,255,255,0.10)'
						: 'transparent'}; color: {isActive ? 'var(--on-brand)' : 'var(--on-brand-soft)'}"
				>
					<span>{tab.label}</span>
					{#if count !== null}
						<span
							class="rounded-full px-[7px] py-[1px] font-ui text-[11px] tabular-nums"
							style="background: rgba(255,255,255,0.12); color: {isActive
								? 'var(--on-brand)'
								: 'var(--on-brand-soft)'}"
						>
							{count}
						</span>
					{/if}
				</a>
			{/each}
		</nav>

<form action="/admin/login?/logout" method="POST" class="mt-auto">
			<button
				type="submit"
				class="w-full cursor-pointer rounded-[10px] px-3.5 py-2.5 text-left font-ui text-[13px] font-medium transition-colors"
				style="background: rgba(255,255,255,0.05); color: var(--on-brand-soft)"
			>
				↩ Log out
			</button>
		</form>
	</aside>

	<!-- Main content -->
	<div class="flex min-w-0 flex-1 flex-col overflow-hidden">
		{@render children()}
	</div>
</div>
