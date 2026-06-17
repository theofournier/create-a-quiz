<script lang="ts">
	/* Score badge — accent gradient pill with tabular numerals. */
	interface Props {
		points: number | string;
		size?: 'sm' | 'md' | 'lg';
		tone?: 'accent' | 'brand-soft';
	}
	let { points, size = 'md', tone = 'accent' }: Props = $props();

	const padCls = { sm: 'px-2.5 py-0.75', md: 'px-3.5 py-1.25', lg: 'px-4.5 py-2' };
	const textCls = { sm: 'text-[13px]', md: 'text-[18px]', lg: 'text-[26px]' };
	const fs = { sm: 13, md: 18, lg: 26 };

	let toneCls = $derived(
		tone === 'accent'
			? 'bg-[linear-gradient(160deg,#D9BE8B,#C9A96E)] text-[#3D2F18]'
			: 'bg-brand-soft text-[#1f3324]'
	);
</script>

<span
	class="font-ui inline-flex items-baseline gap-1.25 rounded-full font-semibold tabular-nums shadow-[0_2px_8px_rgba(168,133,75,0.3)] {padCls[
		size
	]} {textCls[size]} {toneCls}"
>
	{points}<span class="font-semibold opacity-80" style:font-size="{fs[size] * 0.5}px">pts</span>
</span>
