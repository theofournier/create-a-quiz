<script lang="ts">
	import BotanicalSprig from '$lib/components/BotanicalSprig.svelte';
	import Monogram from '$lib/components/Monogram.svelte';

	let { nickname, totalPlayers }: { nickname: string; totalPlayers: number } = $props();
</script>

<div class="tex-brand-deep relative flex h-full flex-col overflow-hidden text-on-brand">
	<BotanicalSprig
		size={130}
		color="var(--brand-soft-2)"
		opacity={0.1}
		class="absolute -top-3 -right-4 pointer-events-none"
	/>

	<div class="relative z-10 flex flex-1 flex-col items-center justify-center px-8 text-center">
		<div
			class="mb-6 grid h-[74px] w-[74px] place-items-center rounded-full border-2 border-accent"
			style="animation: pulse-ring 2.4s ease-in-out infinite"
		>
			<Monogram size={40} color="var(--accent-soft)" />
		</div>

		<div class="font-script text-[32px] text-accent-soft">
			Welcome {nickname || 'Camille'}!
		</div>
		<div class="mt-2 font-serif text-[21px] leading-snug text-on-brand">
			The quiz starts in a moment… make yourself comfortable.
		</div>

		<div
			class="mt-7 inline-flex items-center gap-2.5 rounded-full px-[18px] py-[9px]"
			style="background: rgba(255,255,255,0.07)"
		>
			<span class="flex">
				{#each [0, 1, 2] as i (i)}
					<span
						class="h-6 w-6 rounded-full bg-brand-soft border-2 border-brand-deep"
						style="margin-left: {i ? '-8px' : '0'}"
					></span>
				{/each}
			</span>
			<span class="font-ui text-[15px] font-semibold text-on-brand"
				>{totalPlayers} guests ready</span
			>
		</div>
	</div>
</div>
