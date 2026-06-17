<script lang="ts">
	let {
		answerDisplayText,
		answeredCount,
		totalPlayers
	}: { answerDisplayText: string; answeredCount: number; totalPlayers: number } = $props();
</script>

<div class="tex-brand-deep flex h-full flex-col overflow-hidden text-on-brand">
	<div class="relative z-10 flex flex-1 flex-col items-center justify-center px-8 text-center">
		<div
			class="mb-6 grid h-24 w-24 place-items-center rounded-full shadow-[0_12px_30px_rgba(168,133,75,0.35)]"
			style="background: linear-gradient(160deg,#D9BE8B,#C9A96E)"
		>
			<span class="text-[46px] text-white">✓</span>
		</div>

		<div class="font-script text-[34px] text-accent-soft">answer sent</div>

		{#if answerDisplayText}
			<div class="mt-1.5 font-serif text-[20px] text-on-brand">
				You chose
				<b class="text-accent-soft">{answerDisplayText}</b>
			</div>
		{/if}

		<div class="mt-6 font-ui text-[14px] text-[var(--on-brand-soft)]">
			Waiting for the other guests…
		</div>
		<div class="mt-3 font-ui text-[30px] font-bold tabular-nums text-on-brand">
			{answeredCount} / {totalPlayers}
		</div>
		<div
			class="mt-2.5 h-[6px] w-[180px] overflow-hidden rounded-full"
			style="background: rgba(255,255,255,0.12)"
		>
			<div
				class="h-full rounded-full bg-accent"
				style="width: {totalPlayers > 0 ? (answeredCount / totalPlayers) * 100 : 0}%"
			></div>
		</div>
	</div>
</div>
