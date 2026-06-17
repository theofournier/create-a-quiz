<script lang="ts">
	import Monogram from '$lib/components/Monogram.svelte';
	import BotanicalSprig from '$lib/components/BotanicalSprig.svelte';
	import NavCard from '$lib/components/home/NavCard.svelte';
	import { brand } from '$lib/brand';
</script>

<main class="tex-surface relative min-h-screen overflow-hidden">
	<!-- Decorative botanical sprigs -->
	<div
		class="pointer-events-none absolute left-0 top-0 -translate-x-10 -translate-y-6 -rotate-12 sm:-translate-x-4"
		aria-hidden="true"
	>
		<BotanicalSprig size={160} color="var(--brand-soft)" opacity={0.18} />
	</div>
	<div
		class="pointer-events-none absolute right-0 top-0 translate-x-10 -translate-y-4 rotate-12 sm:translate-x-4"
		aria-hidden="true"
	>
		<BotanicalSprig size={130} color="var(--brand-soft)" opacity={0.15} />
	</div>

	<!-- Hero -->
	<header class="relative flex flex-col items-center px-6 pb-8 pt-16 text-center sm:pt-20">
		<div style="animation: fade-up 0.6s ease both;">
			<Monogram size={72} color="var(--brand)" />
		</div>
		<p
			class="font-script mt-3 text-5xl text-brand"
			style="line-height:1.35; animation: fade-up 0.6s ease both 0.1s;"
		>
			play with us
		</p>
		<h1
			class="font-display mt-1 text-5xl font-semibold uppercase tracking-widest text-ink sm:text-6xl"
			style="animation: fade-up 0.6s ease both 0.2s;"
		>
			{brand.title}
		</h1>
		<p
			class="font-serif mt-3 text-lg italic text-ink-soft"
			style="animation: fade 0.8s ease both 0.3s;"
		>
			Interactive quiz · June 14, 2025
		</p>

		<!-- Accent ornamental divider -->
		<div class="mt-8 flex items-center gap-3" aria-hidden="true">
			<div class="h-px w-16 bg-accent/40"></div>
			<div class="h-1.5 w-1.5 rounded-full bg-accent/60"></div>
			<div class="h-px w-16 bg-accent/40"></div>
		</div>
	</header>

	<!-- Navigation cards -->
	<nav
		class="mx-auto max-w-md px-5 pb-16 sm:max-w-xl"
		aria-label="Quick access"
		style="animation: fade-up 0.6s ease both 0.4s;"
	>
		<div class="grid gap-4 sm:grid-cols-2">
			<NavCard
				href="/play"
				title="Play"
				subtitle="Join the quiz · mobile interface"
				variant="primary"
			>
				{#snippet icon()}
					<span
						class="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/10"
					>
						<svg viewBox="0 0 24 24" aria-hidden="true" class="h-6 w-6" fill="var(--accent)">
							<path d="M8 5v14l11-7z" />
						</svg>
					</span>
				{/snippet}
			</NavCard>

			<NavCard href="/screen" title="Big screen" subtitle="Projected view · read only">
				{#snippet icon()}
					<span
						class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-tint"
					>
						<svg
							viewBox="0 0 24 24"
							aria-hidden="true"
							class="h-5 w-5"
							fill="none"
							stroke="var(--brand)"
							stroke-width="2"
							stroke-linecap="round"
							stroke-linejoin="round"
						>
							<rect x="2" y="3" width="20" height="14" rx="2" />
							<path d="M8 21h8M12 17v4" />
						</svg>
					</span>
				{/snippet}
			</NavCard>

			<NavCard href="/host" title="Host" subtitle="Run the session">
				{#snippet icon()}
					<span
						class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
						style="background: color-mix(in srgb, var(--accent) 14%, transparent);"
					>
						<svg
							viewBox="0 0 24 24"
							aria-hidden="true"
							class="h-5 w-5"
							fill="none"
							stroke="var(--accent-deep)"
							stroke-width="2"
							stroke-linecap="round"
							stroke-linejoin="round"
						>
							<path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
							<path d="M19 10v2a7 7 0 0 1-14 0v-2" />
							<line x1="12" y1="19" x2="12" y2="23" />
							<line x1="8" y1="23" x2="16" y2="23" />
						</svg>
					</span>
				{/snippet}
			</NavCard>
		</div>

		<!-- Secondary links -->
		<div class="mt-8 flex items-center justify-center gap-8">
			<a
				href="/admin"
				class="font-ui text-sm text-ink-soft underline-offset-4 hover:text-ink hover:underline"
			>
				Administration
			</a>
			<div class="h-3 w-px bg-line" aria-hidden="true"></div>
			<a
				href="/dev"
				class="font-ui text-sm text-ink-faint underline-offset-4 hover:text-ink-soft hover:underline"
			>
				Design system
			</a>
		</div>
	</nav>
</main>
