<script lang="ts">
	let {
		creating,
		oncreate,
		oncancel
	}: { creating: boolean; oncreate: (code: string) => void; oncancel: () => void } = $props();

	import { brand } from '$lib/brand';

	let code = $state('');
</script>

<div
	class="border-b px-[34px] py-5"
	style="border-color: var(--line); background: rgba(255,255,255,0.6)"
>
	<div class="mb-3 font-ui text-[13px] font-semibold text-brand">New session</div>
	<div class="flex items-end gap-3">
		<div class="w-[200px]">
			<label
				for="new-session-code"
				class="mb-1.5 block font-ui text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-faint"
			>
				Session code
			</label>
			<input
				id="new-session-code"
				bind:value={code}
				type="text"
				placeholder={brand.sessionCodeExample}
				class="w-full rounded-[10px] border bg-white px-3.5 py-2.5 font-ui text-[16px] font-semibold uppercase tracking-wider text-brand outline-none focus:border-brand placeholder:text-ink-faint"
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
				onclick={() => oncreate(code.trim())}
				disabled={creating || !code.trim()}
				class="cursor-pointer rounded-full border-none bg-brand px-5 py-2.5 font-ui text-[13px] font-semibold text-white disabled:opacity-50"
			>
				{creating ? 'Creating…' : 'Create →'}
			</button>
		</div>
	</div>
</div>
