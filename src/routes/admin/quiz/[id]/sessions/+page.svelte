<script lang="ts">
	import type { PageData } from './$types';
	import { createSession } from '$lib/data';
	import { invalidateAll } from '$app/navigation';
	import { page } from '$app/state';
	import SectionHeader from '$lib/components/admin/SectionHeader.svelte';
	import CreateSessionForm from '$lib/components/admin-sessions/CreateSessionForm.svelte';
	import PinBanner from '$lib/components/admin-sessions/PinBanner.svelte';
	import SessionsTable from '$lib/components/admin-sessions/SessionsTable.svelte';

	let { data }: { data: PageData } = $props();

	let quizId = $derived(page.params.id ?? '');
	let sessions = $derived([...data.sessions]);

	// ── Create session ────────────────────────────────────────────────────
	let creating = $state(false);
	let createError = $state<string | null>(null);
	let newSessionPin = $state<string | null>(null);
	let showCreateForm = $state(false);

	function randomPin() {
		return String(Math.floor(1000 + Math.random() * 9000));
	}

	async function handleCreate(code: string) {
		if (!code) return;
		creating = true;
		createError = null;
		newSessionPin = null;
		const pin = randomPin();
		try {
			const session = await createSession(data.quiz.id, pin, code.toUpperCase());
			sessions = [session, ...sessions];
			newSessionPin = pin;
			showCreateForm = false;
			await invalidateAll();
		} catch (e) {
			createError = e instanceof Error ? e.message : 'Error while creating';
		} finally {
			creating = false;
		}
	}
</script>

<SectionHeader
	eyebrow="Sessions"
	title="{sessions.length} session{sessions.length !== 1 ? 's' : ''}"
>
	{#snippet action()}
		<button
			onclick={() => {
				showCreateForm = !showCreateForm;
				createError = null;
			}}
			class="cursor-pointer rounded-full border-none bg-brand px-6 py-3 font-ui text-[14px] font-semibold text-white shadow-[0_8px_20px_rgba(45,74,53,0.22)]"
		>
			+ New session
		</button>
	{/snippet}
</SectionHeader>

{#if showCreateForm}
	<CreateSessionForm {creating} oncreate={handleCreate} oncancel={() => (showCreateForm = false)} />
{/if}

{#if newSessionPin}
	<PinBanner pin={newSessionPin} ondismiss={() => (newSessionPin = null)} />
{/if}

{#if createError}
	<div
		class="border-b px-[34px] py-3"
		style="border-color: rgba(176,106,85,0.25); background: rgba(176,106,85,0.08)"
	>
		<p class="font-ui text-[13px] text-false">{createError}</p>
	</div>
{/if}

<SessionsTable {sessions} {quizId} />
