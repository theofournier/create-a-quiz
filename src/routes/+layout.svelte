<script lang="ts">
	import './layout.css';
	import favicon from '$lib/assets/favicon.svg';
	import { brand } from '$lib/brand';

	let { children } = $props();
</script>

<svelte:head>
	<title>{brand.title}</title>
	<link rel="icon" href={favicon} />
</svelte:head>

<div class="tex-surface-2 min-h-screen font-ui text-ink">
	{@render children()}
</div>
