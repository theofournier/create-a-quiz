<script lang="ts">
	import type { PageData } from './$types';
	import { goto } from '$app/navigation';
	import { getSessionByCode } from '$lib/data';
	import Monogram from '$lib/components/Monogram.svelte';
	import BotanicalSprig from '$lib/components/BotanicalSprig.svelte';
	import { brand } from '$lib/brand';

	let { data }: { data: PageData } = $props();

	let sessionCode = $derived(data.initialCode.toUpperCase());
	let loading = $state(false);
	let errorMsg = $state('');

	async function connect() {
		if (!sessionCode.trim()) return;
		loading = true;
		errorMsg = '';
		try {
			const session = await getSessionByCode(sessionCode.trim());
			await goto(`/screen/${encodeURIComponent(session.session_code)}`);
		} catch {
			errorMsg = 'Session code not found or expired.';
		} finally {
			loading = false;
		}
	}
</script>

<svelte:head>
	<title>Screen — {brand.title}</title>
</svelte:head>

<div
	class="tex-brand-deep relative flex h-[100dvh] flex-col items-center justify-center gap-8 overflow-hidden font-ui text-on-brand"
>
	<BotanicalSprig
		size={180}
		color="var(--brand-soft-2)"
		opacity={0.08}
		class="pointer-events-none absolute -top-6 -right-4"
	/>

	<div class="flex flex-col items-center gap-2 text-center">
		<Monogram size={56} color="var(--accent-soft)" />
		<p class="font-display text-sm tracking-[0.28em] text-on-brand">{brand.title}</p>
		<div class="font-script text-[28px] text-accent-soft">presentation screen</div>
	</div>

	<div class="flex w-full max-w-xs flex-col gap-3 px-6">
		<label for="code-input" class="text-[11px] tracking-[0.18em] text-[var(--on-brand-soft)]">
			SESSION CODE
		</label>
		<input
			id="code-input"
			type="text"
			placeholder="e.g. {brand.sessionCodeExample}"
			bind:value={sessionCode}
			oninput={() => { sessionCode = sessionCode.toUpperCase(); errorMsg = ''; }}
			maxlength="16"
			autocomplete="off"
			autocapitalize="characters"
			onkeydown={(e) => e.key === 'Enter' && connect()}
			class="h-[58px] rounded-[14px] bg-white/10 px-5 font-display text-[22px] font-semibold tracking-[0.18em] text-on-brand outline-none placeholder:font-ui placeholder:text-[16px] placeholder:font-normal placeholder:tracking-normal placeholder:text-[var(--on-brand-soft)] border border-white/15 text-center"
		/>

		{#if errorMsg}
			<p class="text-center font-ui text-[13px]" style="color: var(--accent-soft)">{errorMsg}</p>
		{/if}

		<button
			onclick={connect}
			disabled={loading || !sessionCode.trim()}
			class="mt-1 h-[54px] rounded-[14px] font-ui text-[16px] font-semibold disabled:cursor-not-allowed disabled:opacity-30"
			style="background: var(--accent); color: #3D2F18; box-shadow: 0 10px 24px rgba(168,133,75,0.25)"
		>
			{loading ? 'Connecting…' : 'Show the session'}
		</button>
	</div>
</div>
