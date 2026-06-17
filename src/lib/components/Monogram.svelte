<script lang="ts">
	/* Monogram — renders brand.monogram (2-letter mark) as tintable text, so a new
	   deployer needs no image asset. To use a logo image instead, set brand.logoMask
	   and swap the .monogram rule in layout.css for a CSS mask. */
	import { brand } from '$lib/brand';

	interface Props {
		size?: number;
		color?: string;
		class?: string;
	}
	let { size = 64, color = 'currentColor', class: klass = '' }: Props = $props();
</script>

<span class="monogram {klass}" style:font-size="{size}px" style:color aria-hidden="true"
	>{brand.monogram}</span
>
