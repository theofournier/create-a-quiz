<script lang="ts">
	import Eyebrow from '$lib/components/Eyebrow.svelte';
	import ScoreBadge from '$lib/components/ScoreBadge.svelte';
	import DistBar from '$lib/components/DistBar.svelte';
	import TypeGlyph from '$lib/components/TypeGlyph.svelte';
	import { TYPE_LABELS } from '$lib/utils/labels';
	import type { Quiz, Session, Question, Player } from '$lib/types';
	import type { ChoiceDistribution } from '$lib/data';

	let {
		distribution,
		answered,
		questions,
		quiz,
		session,
		me,
		leaderboard
	}: {
		distribution: ChoiceDistribution[];
		answered: number;
		questions: Question[];
		quiz: Quiz;
		session: Session;
		me: Player | null;
		leaderboard: Player[];
	} = $props();
</script>

<!-- Distribution bars (real data from the data layer) -->
<section class="tex-brand rounded-lg p-6 shadow-card md:col-span-2">
	<Eyebrow dark accent>Distribution — {answered} answers (Q1, via data layer)</Eyebrow>
	<div class="mt-5 space-y-4">
		{#each distribution as d (d.choice.id)}
			<DistBar
				pct={d.pct}
				label={d.choice.label}
				letter={d.letter}
				correct={d.choice.is_correct}
				sub="{d.votes} votes"
				dark
			/>
		{/each}
	</div>
</section>

<!-- Distribution bars on light -->
<section class="rounded-lg bg-surface p-6 shadow-card md:col-span-2">
	<Eyebrow accent>Distribution — light variant</Eyebrow>
	<div class="mt-5 space-y-4">
		{#each distribution as d (d.choice.id)}
			<DistBar
				pct={d.pct}
				label={d.choice.label}
				letter={d.letter}
				correct={d.choice.is_correct}
				dark={false}
			/>
		{/each}
	</div>
</section>

<!-- Type glyphs (real question types from the data layer) -->
<section class="rounded-lg bg-surface p-6 shadow-card md:col-span-2">
	<Eyebrow>Type glyph — the 8 question types</Eyebrow>
	<div class="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
		{#each questions as q (q.id)}
			<div class="flex items-center gap-3 rounded-md bg-white/60 px-3 py-3">
				<span class="text-brand"><TypeGlyph type={q.type} size={24} /></span>
				<span class="font-ui text-xs font-medium text-ink-soft">{TYPE_LABELS[q.type]}</span>
			</div>
		{/each}
	</div>
</section>

<!-- Data layer smoke test -->
<section class="rounded-lg border border-line bg-white/60 p-6 shadow-card md:col-span-2">
	<Eyebrow accent>Data layer — mock check</Eyebrow>
	<div class="mt-4 grid gap-6 sm:grid-cols-2">
		<div>
			<p class="font-serif text-2xl text-ink">{quiz.title}</p>
			<p class="font-ui mt-1 text-sm text-ink-soft">
				Session code
				<span class="font-semibold tracking-wider text-brand">{session.session_code}</span>
				· PIN <span class="font-semibold tabular-nums">{session.host_pin}</span>
			</p>
			<p class="font-ui mt-1 text-sm text-ink-soft">
				Session status: <span class="font-semibold">{session.status}</span> ·
				{questions.length} questions
			</p>
			{#if me}
				<p class="font-ui mt-3 text-sm text-ink-soft">
					Current player: <span class="font-semibold text-brand">{me.nickname}</span>
					— rang {me.rank}, {me.total_score} pts
				</p>
			{/if}
		</div>
		<div>
			<p class="font-ui mb-2 text-xs font-semibold uppercase tracking-widest text-ink-faint">
				Leaderboard (top 5)
			</p>
			<ol class="space-y-1.5">
				{#each leaderboard as p (p.id)}
					<li class="flex items-center justify-between">
						<span class="font-serif text-lg text-ink">
							<span class="mr-2 inline-block w-5 text-right tabular-nums text-ink-faint"
								>{p.rank}</span
							>{p.nickname}
						</span>
						<ScoreBadge points={p.total_score} size="sm" />
					</li>
				{/each}
			</ol>
		</div>
	</div>
</section>
