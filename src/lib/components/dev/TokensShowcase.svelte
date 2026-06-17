<script lang="ts">
	import Eyebrow from '$lib/components/Eyebrow.svelte';
	import { PALETTE_TOKENS } from '$lib/utils/dev';
	import { brand } from '$lib/brand';
</script>

<!-- Palette -->
<section class="rounded-lg bg-surface p-6 shadow-card md:col-span-2">
	<Eyebrow accent>Palette — Tailwind tokens</Eyebrow>
	<div class="mt-5 grid grid-cols-3 gap-3 sm:grid-cols-5 md:grid-cols-9">
		{#each PALETTE_TOKENS as { name, hex, cls } (name)}
			<div class="flex flex-col items-center gap-1">
				<div class="{cls} h-12 w-full rounded-md shadow-card"></div>
				<span class="font-ui text-center text-[10px] text-ink-soft">{name}</span>
				<span class="font-ui text-center text-[9px] text-ink-faint">{hex}</span>
			</div>
		{/each}
	</div>
</section>

<!-- Textures -->
<section class="rounded-lg bg-surface p-6 shadow-card">
	<Eyebrow>Textures</Eyebrow>
	<div class="mt-4 grid grid-cols-2 gap-3">
		<div class="tex-surface flex h-16 items-center justify-center rounded-md shadow-card">
			<span class="font-ui text-xs text-ink-soft">.tex-surface</span>
		</div>
		<div class="tex-surface-2 flex h-16 items-center justify-center rounded-md shadow-card">
			<span class="font-ui text-xs text-ink-soft">.tex-surface-2</span>
		</div>
		<div class="tex-brand flex h-16 items-center justify-center rounded-md shadow-card">
			<span class="font-ui text-xs text-on-brand">.tex-brand</span>
		</div>
		<div class="tex-brand-deep flex h-16 items-center justify-center rounded-md shadow-card">
			<span class="font-ui text-xs text-on-brand">.tex-brand-deep</span>
		</div>
	</div>
</section>

<!-- Typographie -->
<section class="rounded-lg bg-surface p-6 shadow-card">
	<Eyebrow>Typography</Eyebrow>
	<div class="mt-4 space-y-3">
		<div class="rounded-md bg-surface-2 px-4 py-3">
			<span class="font-ui text-[10px] text-ink-faint">Display — Cormorant</span>
			<p class="font-display text-2xl font-semibold uppercase tracking-widest text-ink">
				{brand.title}
			</p>
		</div>
		<div class="rounded-md bg-surface-2 px-4 py-3">
			<span class="font-ui text-[10px] text-ink-faint">Serif — Cormorant Garamond</span>
			<p class="font-serif text-xl italic text-ink">“Happiness is found in sharing.”</p>
		</div>
		<div class="rounded-md bg-surface-2 px-4 py-3">
			<span class="font-ui text-[10px] text-ink-faint">Script — Great Vibes</span>
			<p class="font-script text-3xl text-brand">play with us</p>
		</div>
		<div class="rounded-md bg-surface-2 px-4 py-3">
			<span class="font-ui text-[10px] text-ink-faint">UI — DM Sans</span>
			<p class="font-ui text-xl font-semibold tabular-nums text-ink">1,234 pts · 00:17</p>
		</div>
	</div>
</section>

<!-- Animations -->
<section class="rounded-lg bg-surface p-6 shadow-card md:col-span-2">
	<Eyebrow>Animations</Eyebrow>
	<div class="mt-4 flex flex-wrap gap-4">
		<div
			class="rounded-md bg-surface-2 px-5 py-3 shadow-card"
			style="animation: fade-up 0.6s ease both;"
		>
			<span class="font-ui text-sm text-ink">fade-up</span>
		</div>
		<div
			class="rounded-md bg-brand px-5 py-3 shadow-pop"
			style="animation: fade 0.8s ease both 0.2s;"
		>
			<span class="font-ui text-sm text-on-brand">fade</span>
		</div>
		<div
			class="rounded-md bg-accent px-5 py-3"
			style="animation: pulse-ring 2s ease-in-out infinite;"
		>
			<span class="font-ui text-sm font-semibold text-ink">pulse-ring</span>
		</div>
	</div>
</section>
