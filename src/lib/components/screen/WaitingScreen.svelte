<script lang="ts">
	import QRCode from '$lib/components/QRCode.svelte';
	import ScreenChrome from './ScreenChrome.svelte';
	import Watermarks from './Watermarks.svelte';

	let {
		sessionCode,
		playUrl,
		visiblePlayerCount,
		nicknames
	}: {
		sessionCode: string;
		playUrl: string;
		visiblePlayerCount: number;
		nicknames: string[];
	} = $props();
</script>

<div class="tex-brand absolute inset-0 flex flex-col text-on-brand">
	<Watermarks tone="brand" />

	<ScreenChrome {sessionCode} tone="brand" />

	<!-- Main content -->
	<div class="z-10 flex flex-1 items-center gap-10 px-10">
		<div class="flex-1">
			<div class="font-script text-[46px] leading-[0.9] text-accent-soft">join the</div>
			<div class="font-display mt-1 text-[72px] font-semibold leading-[0.95] tracking-[0.02em]">
				GRAND QUIZ
			</div>
			<div class="mt-[26px] font-ui text-[13px] tracking-[0.18em] text-(--on-brand-soft)">
				SESSION CODE
			</div>
			<div
				class="font-display text-[58px] font-bold leading-[1.1] tracking-[0.16em] text-on-brand"
			>
				{sessionCode}
			</div>
			<div
				class="mt-3.5 inline-flex items-center gap-2.5 rounded-full px-4 py-2"
				style:background="rgba(255,255,255,0.08)"
			>
				<span class="h-2.5 w-2.5 rounded-full" style:background="#7FB86B"></span>
				<span class="font-ui text-base font-semibold text-on-brand">
					{visiblePlayerCount} guests connected
				</span>
			</div>
		</div>
		<div class="flex flex-col items-center gap-3.5">
			<QRCode url={playUrl} size={150} fg="#1C2F21" bg="#F5F2EB" />
			<span class="font-ui text-[13px] text-(--on-brand-soft)">Scan to play</span>
		</div>
	</div>

	<!-- Nicknames ticker -->
	<div class="z-10 flex flex-wrap gap-2.5 overflow-hidden px-10 pb-7" style:max-height="84px">
		{#each nicknames.slice(0, visiblePlayerCount) as name, i (i)}
			<span
				class="font-serif rounded-full px-4 py-1.5 text-lg text-on-brand"
				style:background="rgba(255,255,255,0.07)"
				style:opacity={1 - i * 0.04}
				style:animation="fade-up 0.4s ease both">{name}</span
			>
		{/each}
	</div>
</div>
