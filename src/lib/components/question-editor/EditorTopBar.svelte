<script lang="ts">
	let {
		backHref,
		isNew,
		position,
		saveError,
		saving,
		deleting,
		onsave,
		ondelete
	}: {
		backHref: string;
		isNew: boolean;
		position: number;
		saveError: string | null;
		saving: boolean;
		deleting: boolean;
		onsave: () => void;
		ondelete: () => void;
	} = $props();
</script>

<div
	class="flex shrink-0 items-center justify-between border-b px-7 py-4"
	style="border-color: var(--line); background: rgba(255,255,255,0.5)"
>
	<div class="flex items-center gap-3 font-ui text-[13px] text-ink-soft">
		<a href={backHref} class="cursor-pointer font-semibold text-brand">← Questions</a>
		<span class="text-ink-faint">/</span>
		<span class="font-semibold text-ink">{isNew ? 'New question' : `Edit · Q${position}`}</span>
	</div>
	<div class="flex items-center gap-2">
		{#if saveError}
			<span class="font-ui text-[12px] text-false">{saveError}</span>
		{/if}
		{#if !isNew}
			<button
				onclick={ondelete}
				disabled={deleting}
				class="cursor-pointer rounded-full border px-4 py-2.5 font-ui text-[13px] font-medium text-false disabled:opacity-50"
				style="border-color: rgba(176,106,85,0.3); background: transparent"
			>
				{deleting ? '…' : 'Delete'}
			</button>
		{/if}
		<button
			onclick={onsave}
			disabled={saving}
			class="cursor-pointer rounded-full border-none bg-brand px-[22px] py-2.5 font-ui text-[13px] font-semibold text-white disabled:opacity-60"
		>
			{saving ? 'Saving…' : 'Save'}
		</button>
	</div>
</div>
