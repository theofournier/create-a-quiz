<script lang="ts">
	import type { PageData } from './$types';
	import type { Question, Choice, QuestionType } from '$lib/types';
	import { goto } from '$app/navigation';
	import { upsertQuestion, deleteQuestion } from '$lib/data';
	import { questionForType } from '$lib/utils/question-editor';

	import EditorTopBar from '$lib/components/question-editor/EditorTopBar.svelte';
	import TypeSelector from '$lib/components/question-editor/TypeSelector.svelte';
	import PhotoUploadField from '$lib/components/question-editor/PhotoUploadField.svelte';
	import AnswerEditor from '$lib/components/question-editor/AnswerEditor.svelte';
	import DurationModeBar from '$lib/components/question-editor/DurationModeBar.svelte';

	let { data }: { data: PageData } = $props();

	const backHref = $derived(`/admin/quiz/${data.quiz.id}/questions`);

	// Local editable copies (writable derived: reseed when the loaded
	// question changes, while child editors write edits back via bind).
	let editQ = $derived<Question>({ ...data.question });
	let editC = $derived<Choice[]>(data.choices.slice().sort((a, b) => a.position - b.position));
	let photoUrl = $derived<string | null>(data.question.image_url);
	let pendingFile = $state<File | null>(null);
	let saving = $state(false);
	let saveError = $state<string | null>(null);
	let deleting = $state(false);

	async function saveQuestion() {
		saving = true;
		saveError = null;
		try {
			if (pendingFile) {
				const fd = new FormData();
				fd.append('file', pendingFile);
				fd.append('question_id', editQ.id);
				const res = await fetch('/api/upload-image', { method: 'POST', body: fd });
				if (!res.ok) throw new Error((await res.json()).message ?? 'Upload failed');
				const { url } = await res.json();
				editQ = { ...editQ, image_url: url };
				pendingFile = null;
			}
			const { created_at: _, ...questionWithoutDate } = editQ;
			const choicesWithoutId = editC.map(({ id: _id, ...c }) => c);
			await upsertQuestion(questionWithoutDate, choicesWithoutId);
			goto(backHref);
		} catch (e) {
			saveError = e instanceof Error ? e.message : 'Error while saving';
		} finally {
			saving = false;
		}
	}

	async function handleDelete() {
		if (data.isNew) {
			goto(backHref);
			return;
		}
		if (!confirm('Delete this question?')) return;
		deleting = true;
		try {
			await deleteQuestion(editQ.id);
			goto(backHref);
		} catch (e) {
			saveError = e instanceof Error ? e.message : 'Error while deleting';
			deleting = false;
		}
	}

	function changeType(t: QuestionType) {
		const next = questionForType(editQ, t);
		editQ = next.question;
		editC = next.choices;
	}

	function handlePhotoUpload(e: Event) {
		const input = e.target as HTMLInputElement;
		const file = input.files?.[0];
		if (!file) return;
		if (photoUrl?.startsWith('blob:')) URL.revokeObjectURL(photoUrl);
		photoUrl = URL.createObjectURL(file);
		pendingFile = file;
	}
</script>

<EditorTopBar
	{backHref}
	isNew={data.isNew}
	position={editQ.position}
	{saveError}
	{saving}
	{deleting}
	onsave={saveQuestion}
	ondelete={handleDelete}
/>

<!-- Split pane -->
<div class="flex min-h-0 flex-1">
	<!-- Left: form -->
	<div class="flex min-w-0 flex-1 flex-col gap-[22px] overflow-y-auto px-7 py-6">
		<TypeSelector selectedType={editQ.type} onchange={changeType} />

		<!-- Question text -->
		<div>
			<div
				class="mb-2 font-ui text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-faint"
			>
				Question text
			</div>
			<div class="rounded-[12px] border bg-white px-[18px] py-4" style="border-color: var(--line)">
				<textarea
					bind:value={editQ.question_text}
					rows="2"
					class="w-full resize-none bg-transparent font-serif text-[23px] font-semibold leading-[1.25] text-ink outline-none placeholder:text-ink-faint"
					placeholder="Your question here…"
				></textarea>
			</div>
		</div>

		{#if editQ.type === 'mystery_photo'}
			<PhotoUploadField bind:question={editQ} {photoUrl} onupload={handlePhotoUpload} />
		{/if}

		<AnswerEditor bind:question={editQ} bind:choices={editC} />

		<DurationModeBar bind:question={editQ} />
	</div>
</div>
