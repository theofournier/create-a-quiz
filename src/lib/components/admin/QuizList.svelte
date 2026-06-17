<script lang="ts">
	import { STATUS_CHIP, quizStatusStrip } from '$lib/utils/admin';
	import { formatDate } from '$lib/utils/format';
	import type { Quiz } from '$lib/types';

	let { quizzes, onselect }: { quizzes: Quiz[]; onselect: (id: string) => void } = $props();
</script>

<div class="flex-1 overflow-y-auto px-[34px] py-6">
	{#if quizzes.length === 0}
		<div class="flex h-full flex-col items-center justify-center text-center">
			<div class="mb-2 font-serif text-[22px] font-semibold text-ink-faint">No quizzes</div>
			<p class="font-ui text-[14px] text-ink-faint">Create your first quiz to get started.</p>
		</div>
	{:else}
		<div class="flex flex-col gap-3">
			{#each quizzes as quiz (quiz.id)}
				{@const chip = STATUS_CHIP[quiz.status]}
				<button
					onclick={() => onselect(quiz.id)}
					class="flex w-full cursor-pointer items-center gap-4 rounded-[14px] border bg-white px-5 py-4 text-left shadow-[var(--shadow-card)] transition-shadow hover:shadow-[0_4px_20px_rgba(45,74,53,0.12)]"
					style="border-color: var(--line-soft)"
				>
					<!-- Status indicator -->
					<div
						class="h-[44px] w-[5px] shrink-0 rounded-full"
						style="background: {quizStatusStrip(quiz.status)}"
					></div>

					<!-- Content -->
					<div class="min-w-0 flex-1">
						<div class="font-serif text-[20px] font-semibold text-ink">{quiz.title}</div>
						<div class="mt-0.5 font-ui text-[12px] text-ink-faint">
							Created on {formatDate(quiz.created_at)}
						</div>
					</div>

					<!-- Status chip -->
					<span
						class="shrink-0 rounded-full px-[11px] py-[3px] font-ui text-[11px] font-semibold tracking-[0.04em]"
						style="background: {chip.bg}; color: {chip.fg}"
					>
						{chip.label}
					</span>

					<span class="shrink-0 font-ui text-[18px] text-ink-faint">→</span>
				</button>
			{/each}
		</div>
	{/if}
</div>
