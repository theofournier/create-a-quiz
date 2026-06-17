<script lang="ts">
	let {
		creating,
		createError,
		oncreate,
		oncancel
	}: {
		creating: boolean;
		createError: string | null;
		oncreate: (title: string) => void;
		oncancel: () => void;
	} = $props();

	import { brand } from '$lib/brand';

	let title = $state('');
</script>

<div
	class="border-b px-[34px] py-5"
	style="border-color: var(--line); background: rgba(255,255,255,0.6)"
>
	<div class="mb-3 font-ui text-[13px] font-semibold text-brand">New quiz</div>
	<div class="flex items-end gap-3">
		<div class="flex-1">
			<label
				for="new-quiz-title"
				class="mb-1.5 block font-ui text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-faint"
			>
				Title
			</label>
			<input
				id="new-quiz-title"
				bind:value={title}
				type="text"
				placeholder="{brand.appName} — Name & Name"
				class="w-full rounded-[10px] border bg-white px-3.5 py-2.5 font-serif text-[16px] text-ink outline-none focus:border-brand placeholder:text-ink-faint"
				style="border-color: var(--line)"
			/>
		</div>
		<div class="flex gap-2">
			<button
				onclick={oncancel}
				class="cursor-pointer rounded-full border px-4 py-2.5 font-ui text-[13px] font-medium text-ink-soft"
				style="border-color: var(--line); background: transparent"
			>
				Cancel
			</button>
			<button
				onclick={() => oncreate(title.trim())}
				disabled={creating || !title.trim()}
				class="cursor-pointer rounded-full border-none bg-brand px-5 py-2.5 font-ui text-[13px] font-semibold text-white disabled:opacity-50"
			>
				{creating ? 'Creating…' : 'Create quiz →'}
			</button>
		</div>
	</div>
	{#if createError}
		<p class="mt-2 font-ui text-[12px] text-false">{createError}</p>
	{/if}
</div>
