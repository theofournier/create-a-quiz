<script lang="ts">
	import type { PageData } from './$types';
	import type { Question } from '$lib/types';
	import { dndzone } from 'svelte-dnd-action';
	import { flip } from 'svelte/animate';
	import SectionHeader from '$lib/components/admin/SectionHeader.svelte';
	import QuestionRow from '$lib/components/admin-questions/QuestionRow.svelte';

	let { data }: { data: PageData } = $props();

	let editableQuestions = $derived<Question[]>([...data.questions]);

	const FLIP_MS = 200;
	let dndContainer = $state<HTMLElement | null>(null);

	$effect(() => {
		if (!dndContainer) return;
		function onConsider(e: Event) {
			editableQuestions = (e as CustomEvent<{ items: Question[] }>).detail.items;
		}
		function onFinalize(e: Event) {
			editableQuestions = (e as CustomEvent<{ items: Question[] }>).detail.items.map((q, i) => ({
				...q,
				position: i + 1
			}));
		}
		dndContainer.addEventListener('consider', onConsider);
		dndContainer.addEventListener('finalize', onFinalize);
		return () => {
			dndContainer?.removeEventListener('consider', onConsider);
			dndContainer?.removeEventListener('finalize', onFinalize);
		};
	});
</script>

<SectionHeader
	eyebrow="Questions"
	title="{editableQuestions.length} question{editableQuestions.length !== 1 ? 's' : ''}"
>
	{#snippet action()}
		<div class="flex gap-3">
			<a
				href="questions/new"
				class="cursor-pointer rounded-full border px-5 py-3 font-ui text-[14px] font-semibold text-brand"
				style="border-color: rgba(45,74,53,0.25); background: transparent"
			>
				+ New question
			</a>
		</div>
	{/snippet}
</SectionHeader>

<!-- Question list (dnd) -->
<div class="flex-1 overflow-y-auto px-[34px] py-5">
	{#if editableQuestions.length === 0}
		<div class="flex h-full flex-col items-center justify-center text-center">
			<div class="mb-2 font-serif text-[20px] font-semibold text-ink-faint">No questions</div>
			<p class="font-ui text-[13px] text-ink-faint">Add your first question above.</p>
		</div>
	{:else}
		<div
			bind:this={dndContainer}
			use:dndzone={{ items: editableQuestions, flipDurationMs: FLIP_MS }}
			class="flex flex-col gap-2"
		>
			{#each editableQuestions as q, i (q.id)}
				<div animate:flip={{ duration: FLIP_MS }}>
					<QuestionRow question={q} index={i} />
				</div>
			{/each}
		</div>
	{/if}
</div>
