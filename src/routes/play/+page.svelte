<script lang="ts">
	import type { PageData } from './$types';
	import { goto } from '$app/navigation';
	import { getSessionByCode, createPlayer } from '$lib/data';
	import { readLastPlayer, writeLastPlayer, type LastPlayer } from '$lib/utils/play';
	import BotanicalSprig from '$lib/components/BotanicalSprig.svelte';
	import Monogram from '$lib/components/Monogram.svelte';
	import ResumeBanner from '$lib/components/play-join/ResumeBanner.svelte';
	import { brand } from '$lib/brand';

	let { data }: { data: PageData } = $props();

	let sessionCode = $derived(data.initialCode.toUpperCase());
	let nickname = $state('');
	let loading = $state(false);
	let errorMsg = $state('');

	let lastPlayer = $state<LastPlayer | null>(null);
	$effect(() => {
		lastPlayer = readLastPlayer();
	});

	async function join() {
		if (!sessionCode.trim() || !nickname.trim()) return;
		loading = true;
		errorMsg = '';
		try {
			const session = await getSessionByCode(sessionCode.trim());
			const player = await createPlayer(session.id, nickname.trim() || 'Anonymous');
			writeLastPlayer({
				playerId: player.id,
				sessionCode: session.session_code,
				nickname: nickname.trim()
			});
			await goto(`/play/${encodeURIComponent(session.session_code)}?player=${player.id}`);
		} catch {
			errorMsg = 'Session code not found or expired.';
		} finally {
			loading = false;
		}
	}
</script>

<svelte:head>
	<title>Join — {brand.title}</title>
</svelte:head>

<div class="tex-surface-2 relative flex h-[100dvh] flex-col overflow-hidden">
	<BotanicalSprig
		size={130}
		color="var(--brand-soft)"
		opacity={0.12}
		class="pointer-events-none absolute -right-3 -top-2"
	/>

	<div class="relative z-10 flex flex-1 flex-col items-center justify-center px-7 text-center">
		<Monogram size={66} color="var(--brand)" />
		<div
			class="mt-3 font-display text-[13px] font-medium tracking-[0.26em] text-brand"
			style="padding-left:0.26em"
		>
			{brand.title}
		</div>
		<div class="mb-5 mt-0.5 font-script text-[30px] text-brand-soft">play with us</div>

		{#if lastPlayer}
			<ResumeBanner
				{lastPlayer}
				onresume={() =>
					goto(
						`/play/${encodeURIComponent(lastPlayer!.sessionCode)}?player=${lastPlayer!.playerId}`
					)}
			/>
		{/if}

		<div class="w-full text-left">
			<label for="code-input" class="font-ui text-[11px] tracking-[0.14em] text-ink-faint"
				>SESSION CODE</label
			>
			<div
				class="mt-1.5 flex h-[58px] items-center rounded-[14px] border-[1.5px] border-[var(--line)] bg-white px-[18px]"
			>
				<input
					id="code-input"
					type="text"
					placeholder="e.g. {brand.sessionCodeExample}"
					bind:value={sessionCode}
					oninput={() => {
						sessionCode = sessionCode.toUpperCase();
						errorMsg = '';
					}}
					maxlength="16"
					autocomplete="off"
					autocapitalize="characters"
					class="w-full bg-transparent font-display text-[22px] font-semibold tracking-[0.18em] text-brand outline-none placeholder:font-ui placeholder:text-[16px] placeholder:font-normal placeholder:tracking-normal placeholder:text-ink-faint"
				/>
			</div>

			<label
				for="nickname-input"
				class="mt-4 block font-ui text-[11px] tracking-[0.14em] text-ink-faint">YOUR NICKNAME</label
			>
			<div
				class="mt-1.5 flex h-[58px] items-center rounded-[14px] border-[1.5px] border-[var(--line)] bg-white px-[18px]"
			>
				<input
					id="nickname-input"
					type="text"
					placeholder="Your first name…"
					bind:value={nickname}
					maxlength="24"
					onkeydown={(e) => {
						if (e.key === 'Enter') join();
					}}
					class="w-full bg-transparent font-serif text-[22px] text-ink outline-none placeholder:text-ink-faint"
				/>
				<span class="ml-0.5 inline-block h-6 w-0.5 bg-accent"></span>
			</div>

			{#if errorMsg}
				<p class="mt-3 font-ui text-[13px]" style="color: var(--clay)">{errorMsg}</p>
			{/if}
		</div>
	</div>

	<div class="relative z-10 px-7 pb-7">
		<button
			onclick={join}
			disabled={loading || !sessionCode.trim() || !nickname.trim()}
			class="h-[60px] w-full rounded-[16px] bg-brand font-ui text-[18px] font-semibold text-white shadow-[0_10px_24px_rgba(45,74,53,0.25)] active:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
		>
			{loading ? 'Connecting…' : 'Join the party'}
		</button>
	</div>
</div>
