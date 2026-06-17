<script lang="ts">
	/* Real QR code generated client-side via the 'qrcode' library (dynamic import).
	   Drop-in replacement for QRPlaceholder when a scannable code is needed. */
	interface Props {
		url: string;
		size?: number;
		fg?: string;
		bg?: string;
	}
	let { url, size = 120, fg = '#243127', bg = '#ffffff' }: Props = $props();

	let svgContent = $state('');

	$effect(() => {
		// Capture reactive values so $effect tracks them
		const _url = url;
		const _fg = fg;
		const _bg = bg;

		import('qrcode').then(({ default: QRCode }) =>
			QRCode.toString(_url, {
				type: 'svg',
				margin: 1,
				color: { dark: _fg, light: _bg }
			})
		).then((svg) => {
			svgContent = svg;
		});
	});
</script>

<div
	class="inline-block overflow-hidden rounded-[10px] shadow-[0_2px_10px_rgba(0,0,0,0.12)]"
	style:width="{size}px"
	style:height="{size}px"
>
	{#if svgContent}
		<!-- svgContent is produced by the qrcode library — no user input, XSS-safe -->
		<div class="h-full w-full [&>svg]:block [&>svg]:h-full [&>svg]:w-full">
			{@html svgContent}
		</div>
	{:else}
		<!-- placeholder while generating -->
		<div class="h-full w-full animate-pulse" style:background-color={bg}></div>
	{/if}
</div>
