<script lang="ts">
	import { goto } from '$app/navigation';
	import { page } from '$app/state';
	import { onMount } from 'svelte';

	onMount(() => {
		goto(`/admin/quiz/${page.params.id}/questions`, { replaceState: true });
	});
</script>
