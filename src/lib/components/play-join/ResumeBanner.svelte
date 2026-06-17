<script lang="ts">
	import type { LastPlayer } from '$lib/utils/play';

	let { lastPlayer, onresume }: { lastPlayer: LastPlayer; onresume: () => void } = $props();
</script>

<button
	onclick={onresume}
	class="mb-5 w-full rounded-[14px] border-[1.5px] border-(--line) bg-white px-5 py-3.5 text-left shadow-(--shadow-card) active:opacity-85"
>
	<div class="font-ui text-[11px] tracking-widest text-ink-faint">RESUME AS</div>
	<div class="mt-0.5 flex items-center justify-between">
		<div>
			<span class="font-serif text-[20px] text-brand">{lastPlayer.nickname}</span>
			<div class="font-ui text-[11px] tracking-[0.14em] text-ink-faint">
				{lastPlayer.sessionCode}
			</div>
		</div>
		<span class="font-ui text-[20px] text-brand-soft">›</span>
	</div>
</button>
