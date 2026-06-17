<script lang="ts">
	let { pin, ondismiss }: { pin: string; ondismiss: () => void } = $props();
</script>

<div
	class="flex items-center justify-between border-b px-[34px] py-4"
	style="background: rgba(201,169,110,0.12); border-color: rgba(201,169,110,0.3)"
>
	<div class="font-ui text-[13px] text-ink-soft">
		Session created — host PIN:
		<span class="ml-2 font-ui text-[22px] font-bold tabular-nums tracking-[0.2em] text-accent-deep"
			>{pin}</span
		>
	</div>
	<button onclick={ondismiss} class="cursor-pointer font-ui text-[18px] text-ink-faint">✕</button>
</div>
