<script lang="ts">
	import TypeGlyph from '$lib/components/TypeGlyph.svelte';
	import { TYPE_LABELS } from '$lib/utils/play';
	import type { QuestionType } from '$lib/types';

	let { type, timer, timeLimit }: { type: QuestionType; timer: number; timeLimit: number } =
		$props();
</script>

<div class="px-5 pt-2.5">
	<div class="mb-2.5 flex items-center justify-between">
		<span class="flex items-center gap-1.5 font-ui text-[11px] tracking-[0.1em] text-ink-faint">
			<TypeGlyph {type} size={14} color="var(--brand-soft)" />
			{TYPE_LABELS[type].toUpperCase()}
		</span>
		<span
			class="flex items-center gap-1.5 font-ui text-[15px] font-bold tabular-nums"
			style="color: {timer <= 5 ? '#B06A55' : 'var(--brand)'}"
		>
			<span
				class="h-1.5 w-1.5 rounded-full"
				style="background: {timer <= 5 ? '#B06A55' : 'var(--accent)'}"
			></span>
			{timer}s
		</span>
	</div>
	<div class="h-[5px] overflow-hidden rounded-full" style="background: rgba(45,74,53,0.1)">
		<div
			class="h-full rounded-full transition-all"
			style="width: {(timer / timeLimit) *
				100}%; background: linear-gradient(90deg,var(--accent),var(--accent-soft))"
		></div>
	</div>
</div>
