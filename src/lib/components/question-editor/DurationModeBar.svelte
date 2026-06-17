<script lang="ts">
	import type { Question } from '$lib/types';

	let { question = $bindable() }: { question: Question } = $props();
</script>

<div class="mt-auto flex items-center gap-6 border-t pt-[18px]" style="border-color: var(--line)">
	<div>
		<div class="mb-2 font-ui text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-faint">
			Duration
		</div>
		<div class="flex gap-2">
			{#each [10, 20, 30, 60] as d (d)}
				<button
					onclick={() => (question.time_limit = d)}
					class="cursor-pointer rounded-full px-[15px] py-2 font-ui text-[13px] font-semibold"
					style="background: {question.time_limit === d
						? 'var(--brand)'
						: '#fff'}; color: {question.time_limit === d
						? '#fff'
						: 'var(--ink-soft)'}; border: {question.time_limit === d
						? 'none'
						: '1px solid var(--line)'}"
				>
					{d}s
				</button>
			{/each}
		</div>
	</div>
	<div>
		<div class="mb-2 font-ui text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-faint">
			Mode
		</div>
		<div
			class="flex rounded-full border p-[3px]"
			style="background: #fff; border-color: var(--line)"
		>
			<button
				onclick={() => (question.points = 1000)}
				class="cursor-pointer rounded-full px-3.5 py-[7px] font-ui text-[13px] font-semibold"
				style="background: {question.points > 0
					? 'var(--accent)'
					: 'transparent'}; color: {question.points > 0 ? '#3D2F18' : 'var(--ink-faint)'}"
			>
				Scored
			</button>
			<button
				onclick={() => (question.points = 0)}
				class="cursor-pointer rounded-full px-3.5 py-[7px] font-ui text-[13px] font-semibold"
				style="background: {question.points === 0
					? 'var(--brand-soft)'
					: 'transparent'}; color: {question.points === 0 ? '#1f3324' : 'var(--ink-faint)'}"
			>
				Poll
			</button>
		</div>
	</div>
</div>
