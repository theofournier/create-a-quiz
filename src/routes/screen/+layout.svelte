<script lang="ts">
	import { createSessionState } from '$lib/state/session.svelte';

	let { children } = $props();

	createSessionState();
</script>

{@render children()}
