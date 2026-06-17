<script lang="ts">
	import type { Session, Question } from '$lib/types';
	import { updateSession } from '$lib/data';
	import { invalidateAll } from '$app/navigation';
	import { STATUS_META, statusChangePatch } from '$lib/utils/admin-session';
	import { formatDateTime } from '$lib/utils/format';

	let { session = $bindable(), questions }: { session: Session; questions: Question[] } = $props();

	// ── Status change ─────────────────────────────────────────────────────
	let savingStatus = $state(false);

	async function handleStatusChange(e: Event) {
		const newStatus = (e.target as HTMLSelectElement).value as Session['status'];
		if (newStatus === session.status) return;
		savingStatus = true;
		try {
			session = await updateSession(session.id, statusChangePatch(newStatus, session));
		} finally {
			savingStatus = false;
		}
	}

	// ── Question change ────────────────────────────────────────────────────
	let savingQuestion = $state(false);

	async function handleQuestionChange(e: Event) {
		const newQuestionId = (e.target as HTMLSelectElement).value || null;
		if (newQuestionId === session.current_question_id) return;
		savingQuestion = true;
		try {
			session = await updateSession(session.id, {
				current_question_id: newQuestionId,
				question_started_at: new Date().toISOString()
			});
			await invalidateAll();
		} finally {
			savingQuestion = false;
		}
	}

	// ── PIN edit ──────────────────────────────────────────────────────────
	let editingPin = $state(false);
	let pinValue = $derived(session.host_pin);
	let savingPin = $state(false);
	let pinError = $state<string | null>(null);

	async function savePin() {
		const trimmed = pinValue.trim();
		if (!trimmed || trimmed === session.host_pin) {
			editingPin = false;
			return;
		}
		savingPin = true;
		pinError = null;
		try {
			session = await updateSession(session.id, { host_pin: trimmed });
			pinValue = session.host_pin;
			editingPin = false;
			await invalidateAll();
		} catch (e) {
			pinError = e instanceof Error ? e.message : 'Error';
		} finally {
			savingPin = false;
		}
	}

	function onPinKeydown(e: KeyboardEvent) {
		if (e.key === 'Enter') savePin();
		if (e.key === 'Escape') {
			pinValue = session.host_pin;
			editingPin = false;
		}
	}

	// ── Session code edit ─────────────────────────────────────────────────
	let editingCode = $state(false);
	let codeValue = $derived(session.session_code);
	let savingCode = $state(false);
	let codeError = $state<string | null>(null);

	async function saveCode() {
		const trimmed = codeValue.trim().toUpperCase();
		if (!trimmed || trimmed === session.session_code) {
			editingCode = false;
			return;
		}
		savingCode = true;
		codeError = null;
		try {
			session = await updateSession(session.id, { session_code: trimmed });
			codeValue = session.session_code;
			editingCode = false;
			await invalidateAll();
		} catch (e) {
			codeError = e instanceof Error ? e.message : 'Error';
		} finally {
			savingCode = false;
		}
	}

	function onCodeKeydown(e: KeyboardEvent) {
		if (e.key === 'Enter') saveCode();
		if (e.key === 'Escape') {
			codeValue = session.session_code;
			editingCode = false;
		}
	}

	let st = $derived(STATUS_META[session.status]);
</script>

<div class="mb-6 grid grid-cols-5 gap-4">
	<!-- Status -->
	<div
		class="rounded-[14px] border bg-white px-5 py-4 shadow-[var(--shadow-card)]"
		style="border-color: var(--line-soft)"
	>
		<div class="mb-2 font-ui text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-faint">
			Status
		</div>
		<div class="flex items-center gap-2">
			<span class="inline-block h-[9px] w-[9px] shrink-0 rounded-full" style="background: {st.dot}"
			></span>
			<select
				value={session.status}
				onchange={handleStatusChange}
				disabled={savingStatus}
				class="w-full cursor-pointer rounded-[8px] border px-2 py-1 font-ui text-[13px] font-semibold text-ink outline-none focus:border-brand disabled:opacity-50"
				style="border-color: var(--line)"
			>
				{#each Object.entries(STATUS_META) as [value, meta] (value)}
					<option {value}>{meta.label}</option>
				{/each}
			</select>
		</div>
	</div>

	<!-- Question -->
	<div
		class="rounded-[14px] border bg-white px-5 py-4 shadow-[var(--shadow-card)]"
		style="border-color: var(--line-soft)"
	>
		<div class="mb-2 font-ui text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-faint">
			Active question
		</div>
		<select
			value={session.current_question_id ?? ''}
			onchange={handleQuestionChange}
			disabled={savingQuestion}
			class="w-full cursor-pointer rounded-[8px] border px-2 py-1 font-ui text-[13px] font-semibold text-ink outline-none focus:border-brand disabled:opacity-50"
			style="border-color: var(--line)"
		>
			<option value="">— None —</option>
			{#each questions as q, i (q.id)}
				<option value={q.id}
					>Q{i + 1} — {q.question_text.length > 30
						? q.question_text.slice(0, 30) + '…'
						: q.question_text}</option
				>
			{/each}
		</select>
	</div>

	<!-- Start time -->
	<div
		class="rounded-[14px] border bg-white px-5 py-4 shadow-[var(--shadow-card)]"
		style="border-color: var(--line-soft)"
	>
		<div class="mb-1 font-ui text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-faint">
			Start
		</div>
		<div class="font-ui text-[15px] font-semibold text-ink">
			{formatDateTime(session.started_at)}
		</div>
	</div>

	<!-- PIN -->
	<div
		class="rounded-[14px] border bg-white px-5 py-4 shadow-[var(--shadow-card)]"
		style="border-color: var(--line-soft)"
	>
		<div class="mb-1 font-ui text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-faint">
			Host PIN
		</div>
		{#if editingPin}
			<div class="flex items-center gap-2">
				<!-- svelte-ignore a11y_autofocus -->
				<input
					bind:value={pinValue}
					onkeydown={onPinKeydown}
					maxlength={8}
					autofocus
					class="w-[90px] rounded-[8px] border px-2 py-1 font-ui text-[20px] font-bold tabular-nums tracking-[0.2em] text-brand outline-none focus:border-brand"
					style="border-color: var(--line)"
				/>
				<button
					onclick={savePin}
					disabled={savingPin}
					class="cursor-pointer rounded-full bg-brand px-3 py-1 font-ui text-[12px] font-semibold text-white disabled:opacity-50"
				>
					{savingPin ? '…' : '✓'}
				</button>
				<button
					onclick={() => {
						pinValue = session.host_pin;
						editingPin = false;
					}}
					class="cursor-pointer font-ui text-[18px] text-ink-faint"
				>
					✕
				</button>
			</div>
			{#if pinError}
				<p class="mt-1 font-ui text-[11px] text-false">{pinError}</p>
			{/if}
		{:else}
			<div class="flex items-center gap-3">
				<span class="font-ui text-[26px] font-bold tabular-nums tracking-[0.22em] text-accent-deep"
					>{session.host_pin}</span
				>
				<button
					onclick={() => (editingPin = true)}
					class="cursor-pointer rounded-[7px] border px-2.5 py-1 font-ui text-[11px] font-semibold text-brand transition-colors hover:bg-brand-tint"
					style="border-color: rgba(45,74,53,0.2)"
				>
					Edit
				</button>
			</div>
		{/if}
	</div>

	<!-- Session code -->
	<div
		class="rounded-[14px] border bg-white px-5 py-4 shadow-[var(--shadow-card)]"
		style="border-color: var(--line-soft)"
	>
		<div class="mb-1 font-ui text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-faint">
			Session code
		</div>
		{#if editingCode}
			<div class="flex items-center gap-2">
				<!-- svelte-ignore a11y_autofocus -->
				<input
					bind:value={codeValue}
					onkeydown={onCodeKeydown}
					maxlength={16}
					autofocus
					class="w-[120px] rounded-[8px] border px-2 py-1 font-ui text-[16px] font-bold uppercase tabular-nums tracking-[0.1em] text-brand outline-none focus:border-brand"
					style="border-color: var(--line)"
				/>
				<button
					onclick={saveCode}
					disabled={savingCode}
					class="cursor-pointer rounded-full bg-brand px-3 py-1 font-ui text-[12px] font-semibold text-white disabled:opacity-50"
				>
					{savingCode ? '…' : '✓'}
				</button>
				<button
					onclick={() => {
						codeValue = session.session_code;
						editingCode = false;
					}}
					class="cursor-pointer font-ui text-[18px] text-ink-faint"
				>
					✕
				</button>
			</div>
			{#if codeError}
				<p class="mt-1 font-ui text-[11px] text-false">{codeError}</p>
			{/if}
		{:else}
			<div class="flex items-center gap-3">
				<span class="font-ui text-[20px] font-bold uppercase tracking-[0.12em] text-brand"
					>{session.session_code}</span
				>
				<button
					onclick={() => (editingCode = true)}
					class="cursor-pointer rounded-[7px] border px-2.5 py-1 font-ui text-[11px] font-semibold text-brand transition-colors hover:bg-brand-tint"
					style="border-color: rgba(45,74,53,0.2)"
				>
					Edit
				</button>
			</div>
		{/if}
	</div>
</div>
