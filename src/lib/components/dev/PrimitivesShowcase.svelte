<script lang="ts">
	import Monogram from '$lib/components/Monogram.svelte';
	import BotanicalSprig from '$lib/components/BotanicalSprig.svelte';
	import CountdownRing from '$lib/components/CountdownRing.svelte';
	import ScoreBadge from '$lib/components/ScoreBadge.svelte';
	import ProgressBar from '$lib/components/ProgressBar.svelte';
	import LetterToken from '$lib/components/LetterToken.svelte';
	import QRPlaceholder from '$lib/components/QRPlaceholder.svelte';
	import Polaroid from '$lib/components/Polaroid.svelte';
	import Confetti from '$lib/components/Confetti.svelte';
	import Eyebrow from '$lib/components/Eyebrow.svelte';
</script>

<!-- Monogram -->
<section class="rounded-lg bg-surface p-6 shadow-card">
	<Eyebrow>Monogram</Eyebrow>
	<div class="mt-5 flex items-end gap-6">
		<Monogram size={40} color="var(--ink)" />
		<Monogram size={56} color="var(--brand)" />
		<Monogram size={72} color="var(--accent-deep)" />
	</div>
	<div class="tex-brand mt-5 flex items-center justify-center rounded-md p-5">
		<Monogram size={64} color="var(--on-brand)" />
	</div>
</section>

<!-- Botanical sprig -->
<section class="relative overflow-hidden rounded-lg bg-surface p-6 shadow-card">
	<Eyebrow>Botanical sprig</Eyebrow>
	<div class="mt-3 flex items-center gap-4">
		<BotanicalSprig size={90} color="var(--brand-soft)" opacity={0.5} />
		<BotanicalSprig size={120} color="var(--brand)" />
		<BotanicalSprig size={150} color="var(--accent)" opacity={0.3} />
	</div>
</section>

<!-- Countdown ring -->
<section class="tex-brand rounded-lg p-6 shadow-card">
	<Eyebrow dark>Countdown ring</Eyebrow>
	<div class="mt-5 flex flex-wrap items-center gap-7">
		<CountdownRing value={14} total={20} />
		<CountdownRing value={4} total={20} urgent />
		<CountdownRing value={28} total={30} size={72} stroke={6} />
	</div>
</section>

<!-- Score badge -->
<section class="rounded-lg bg-surface p-6 shadow-card">
	<Eyebrow>Score badge</Eyebrow>
	<div class="mt-5 flex flex-wrap items-center gap-4">
		<ScoreBadge points={940} size="lg" />
		<ScoreBadge points={1280} />
		<ScoreBadge points={50} size="sm" />
		<ScoreBadge points={620} tone="brand-soft" />
	</div>
</section>

<!-- Progress bar -->
<section class="rounded-lg bg-surface p-6 shadow-card">
	<Eyebrow>Progress bar</Eyebrow>
	<div class="mt-5">
		<ProgressBar current={3} total={12} />
	</div>
	<div class="tex-brand mt-5 rounded-md p-4">
		<ProgressBar current={7} total={12} dark />
	</div>
</section>

<!-- Letter token -->
<section class="rounded-lg bg-surface p-6 shadow-card">
	<Eyebrow>Letter token</Eyebrow>
	<div class="mt-5 flex flex-wrap items-center gap-3">
		<LetterToken letter="A" tone="brand" />
		<LetterToken letter="B" tone="accent" />
		<LetterToken letter="C" tone="brand-soft" />
		<LetterToken letter="D" tone="outline" />
		<LetterToken letter="V" tone="brand" size={44} />
		<LetterToken letter="F" tone="outline" size={44} />
	</div>
</section>

<!-- QR placeholder -->
<section class="rounded-lg bg-surface p-6 shadow-card">
	<Eyebrow>QR placeholder</Eyebrow>
	<div class="mt-5 flex items-center gap-5">
		<QRPlaceholder size={120} />
		<QRPlaceholder size={84} fg="var(--brand)" />
	</div>
</section>

<!-- Polaroid -->
<section class="rounded-lg bg-surface p-6 shadow-card">
	<Eyebrow>Polaroid</Eyebrow>
	<div class="mt-6 flex items-center justify-center gap-8 pb-4">
		<Polaroid w={130} h={130} caption="first trip" label="Porto · 2019" />
		<Polaroid w={110} h={140} rotate={4} caption="the proposal" />
	</div>
</section>

<!-- Confetti -->
<section class="relative overflow-hidden rounded-lg bg-surface p-6 shadow-card">
	<Eyebrow>Confetti</Eyebrow>
	<div class="relative mt-4 h-40 overflow-hidden rounded-md bg-surface-2">
		<Confetti count={32} />
	</div>
</section>

<!-- Eyebrow -->
<section class="rounded-lg bg-surface p-6 shadow-card">
	<Eyebrow>Eyebrow</Eyebrow>
	<div class="mt-5 space-y-3">
		<Eyebrow>Default label</Eyebrow>
		<Eyebrow accent>Gold label</Eyebrow>
		<div class="tex-brand rounded-md p-3">
			<Eyebrow dark>Label on dark background</Eyebrow>
		</div>
	</div>
</section>
