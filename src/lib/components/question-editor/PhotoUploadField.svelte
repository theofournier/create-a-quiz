<script lang="ts">
	import type { Question } from '$lib/types';

	let {
		question = $bindable(),
		photoUrl,
		onupload
	}: {
		question: Question;
		photoUrl: string | null;
		onupload: (e: Event) => void;
	} = $props();
</script>

<div>
	<div class="mb-2 font-ui text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-faint">
		Photo
	</div>
	<div class="flex items-center gap-3.5">
		<div
			class="flex h-[88px] w-[120px] shrink-0 items-center justify-center overflow-hidden rounded-[10px] border"
			style="background: rgba(45,74,53,0.06); border-color: var(--line-soft)"
		>
			{#if photoUrl}
				<img src={photoUrl} alt="preview" class="h-full w-full object-cover" />
			{:else}
				<span class="font-ui text-[11px] text-ink-faint">upload .jpg</span>
			{/if}
		</div>
		<div class="flex flex-1 flex-col gap-2.5">
			<label
				class="flex cursor-pointer items-center gap-2 rounded-[10px] border px-3 py-2.5 font-ui text-[13px] font-semibold text-brand"
				style="border: 1.5px dashed rgba(45,74,53,0.25); background: #fff"
			>
				📎 Choose an image…
				<input type="file" accept="image/*" class="hidden" onchange={onupload} />
			</label>
			{#if question.type === 'mystery_photo'}
				<button
					onclick={() => (question.image_blur = !question.image_blur)}
					class="flex cursor-pointer items-center gap-2.5 rounded-[10px] border bg-white px-3 py-2.5 text-left"
					style="border-color: var(--line)"
				>
					<span
						class="relative h-[23px] w-10 shrink-0 rounded-full transition-colors"
						style="background: {question.image_blur ? 'var(--accent)' : 'rgba(45,74,53,0.12)'}"
					>
						<span
							class="absolute top-[2px] h-[19px] w-[19px] rounded-full bg-white shadow-sm transition-all"
							style="left: {question.image_blur ? 'calc(100% - 21px)' : '2px'}"
						></span>
					</span>
					<div>
						<div class="font-ui text-[14px] font-semibold text-ink">Blur progressively</div>
						<div class="font-ui text-[12px] text-ink-faint">
							The image reveals as the timer counts down
						</div>
					</div>
				</button>
			{/if}
		</div>
	</div>
</div>
