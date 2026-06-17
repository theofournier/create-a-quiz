<script lang="ts">
	/* Answer letter token — A/B/C/D or V/F. */
	type Tone = 'brand' | 'accent' | 'brand-soft' | 'outline';
	interface Props {
		letter: string;
		tone?: Tone;
		size?: number;
	}
	let { letter, tone = 'brand', size = 34 }: Props = $props();

	const toneCls: Record<Tone, string> = {
		brand: 'bg-brand text-white',
		accent: 'bg-accent text-[#3D2F18]',
		'brand-soft': 'bg-brand-soft text-[#1f3324]',
		outline: 'bg-transparent text-brand border-[1.5px] border-[rgba(45,74,53,0.3)]'
	};
</script>

<span
	class="font-display grid shrink-0 place-items-center rounded-lg font-semibold {toneCls[tone]}"
	style:width="{size}px"
	style:height="{size}px"
	style:font-size="{size * 0.5}px"
>
	{letter}
</span>
