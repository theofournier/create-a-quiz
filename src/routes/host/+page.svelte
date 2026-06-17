<script lang="ts">
	import type { PageData, ActionData } from './$types';
	import Monogram from '$lib/components/Monogram.svelte';
	import BotanicalSprig from '$lib/components/BotanicalSprig.svelte';
	import { brand } from '$lib/brand';

	let { data, form }: { data: PageData; form: ActionData } = $props();

	let sessionCode = $derived(data.initialCode.toUpperCase());
	let pin = $derived(data.initialPin);
</script>

<svelte:head>
	<title>Host — {brand.title}</title>
</svelte:head>

<form
	method="POST"
	class="tex-brand-deep relative flex h-[100dvh] flex-col items-center justify-center gap-8 overflow-hidden font-ui text-on-brand"
>
	<BotanicalSprig
		size={120}
		color="var(--brand-soft-2)"
		opacity={0.08}
		class="pointer-events-none absolute -top-4 right-6"
	/>

	<div class="flex flex-col items-center gap-2 text-center">
		<Monogram size={56} color="var(--on-brand)" />
		<p class="font-ui text-[12px] uppercase tracking-[0.22em]" style="color: var(--on-brand-soft)">
			Host access
		</p>
		<div class="font-script text-[28px] text-brand-soft-2">control panel</div>
	</div>

	<div class="flex w-full max-w-xs flex-col gap-4 px-6">
		<div class="flex flex-col gap-1.5">
			<label for="code-input" class="text-[11px] tracking-[0.18em] text-[var(--on-brand-soft)]">
				SESSION CODE
			</label>
			<input
				id="code-input"
				name="session_code"
				type="text"
				placeholder="e.g. {brand.sessionCodeExample}"
				bind:value={sessionCode}
				oninput={() => { sessionCode = sessionCode.toUpperCase(); }}
				maxlength="16"
				autocomplete="off"
				autocapitalize="characters"
				class="h-[54px] rounded-[14px] border border-white/12 bg-white/9 px-5 text-center font-display text-[20px] font-semibold tracking-[0.18em] text-on-brand outline-none placeholder:font-ui placeholder:text-[15px] placeholder:font-normal placeholder:tracking-normal placeholder:text-[var(--on-brand-soft)]"
			/>
		</div>

		<div class="flex flex-col gap-1.5">
			<label for="pin-input" class="text-[11px] tracking-[0.18em] text-[var(--on-brand-soft)]">
				HOST PIN
			</label>
			<input
				id="pin-input"
				name="pin"
				type="password"
				inputmode="numeric"
				placeholder="4 digits"
				bind:value={pin}
				maxlength="4"
				autocomplete="current-password"
				onkeydown={(e) => { if (e.key === 'Enter' && sessionCode.trim() && pin.length >= 4) e.currentTarget.form?.requestSubmit(); }}
				class="h-[54px] rounded-[14px] border border-white/12 bg-white/9 px-5 text-center font-display text-[22px] tracking-[0.28em] text-on-brand outline-none placeholder:font-ui placeholder:text-[15px] placeholder:font-normal placeholder:tracking-normal placeholder:text-[var(--on-brand-soft)]"
			/>
		</div>

		{#if form?.error}
			<p
				class="rounded-full px-4 py-2 text-center font-ui text-[13px] font-semibold"
				style="background: rgba(176,106,85,0.18); color: var(--accent-soft)"
			>
				{form.error}
			</p>
		{/if}

		<button
			type="submit"
			disabled={!sessionCode.trim() || pin.length < 4}
			class="mt-1 h-[54px] rounded-[14px] font-ui text-[16px] font-semibold disabled:cursor-not-allowed disabled:opacity-30"
			style="background: var(--accent); color: #3D2F18; box-shadow: 0 10px 24px rgba(168,133,75,0.25)"
		>
			Access the panel
		</button>
	</div>
</form>
