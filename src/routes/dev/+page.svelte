<script lang="ts">
	import Monogram from '$lib/components/Monogram.svelte';
	import TokensShowcase from '$lib/components/dev/TokensShowcase.svelte';
	import PrimitivesShowcase from '$lib/components/dev/PrimitivesShowcase.svelte';
	import DataShowcase from '$lib/components/dev/DataShowcase.svelte';
	import { brand } from '$lib/brand';

	import type { PageData } from './$types';
	let { data }: { data: PageData } = $props();
</script>

<svelte:head>
	<title>Dev — {brand.title}</title>
</svelte:head>

<main class="tex-surface-2 min-h-screen px-6 py-14 sm:px-10">
	<header class="mx-auto mb-14 max-w-5xl text-center">
		<div class="flex justify-center">
			<Monogram size={72} color="var(--brand)" />
		</div>
		<p class="font-script mt-4 text-4xl text-brand">the component box</p>
		<h1 class="font-display mt-1 text-5xl font-semibold uppercase tracking-widest text-ink">
			Design system
		</h1>
		<p class="font-serif mt-3 text-xl italic text-ink-soft">
			Primitives recreated in Svelte · validated against the bundle
		</p>
	</header>

	<div class="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
		<TokensShowcase />
		<PrimitivesShowcase />
		<DataShowcase
			distribution={data.distribution}
			answered={data.answered}
			questions={data.questions}
			quiz={data.quiz}
			session={data.session}
			me={data.me ?? null}
			leaderboard={data.leaderboard}
		/>
	</div>
</main>
