<script lang="ts">
	import type { Player } from '$lib/types';

	let { players, playerId }: { players: Player[]; playerId: string | undefined } = $props();
</script>

<div class="tex-brand-deep flex h-full flex-col overflow-hidden text-on-brand">
	<div class="relative z-10 min-h-0 flex-1 overflow-y-auto px-4 py-3">
		{#each players as p, i (p.id)}
			{@const isMe = p.id === playerId}
			{@const podium = (p.rank ?? 0) <= 3}
			<div
				class="mb-2 flex items-center gap-3 rounded-[14px] px-4 py-3"
				style={isMe
					? 'background: rgba(168,133,75,0.22); border: 1px solid rgba(168,133,75,0.45)'
					: 'background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.08)'}
			>
				<span
					class="w-8 shrink-0 text-center font-display text-[20px] font-bold"
					style={podium ? 'color: var(--accent-soft)' : 'color: rgba(255,255,255,0.4)'}
				>
					{p.rank ?? i + 1}
				</span>
				<span class="flex-1 font-serif text-[18px] leading-tight" class:text-accent-soft={isMe}>
					{p.nickname}
					{#if isMe}<span class="ml-1 font-ui text-[11px] opacity-70">(you)</span>{/if}
				</span>
				<span class="shrink-0 font-ui text-[16px] font-semibold tabular-nums text-on-brand">
					{p.total_score.toLocaleString('en-US')}
				</span>
			</div>
		{/each}
	</div>
</div>
