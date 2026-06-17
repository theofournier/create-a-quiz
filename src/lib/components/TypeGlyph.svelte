<script lang="ts">
	import type { QuestionType } from '$lib/types';

	/* Type-of-question icon — minimal line glyphs. Accepts the canonical
	   QuestionType (multiple_choice, true_false, estimation, …). */
	interface Props {
		type: QuestionType;
		size?: number;
		color?: string;
	}
	let { type, size = 22, color = 'currentColor' }: Props = $props();
</script>

<svg
	width={size}
	height={size}
	viewBox="0 0 24 24"
	fill="none"
	stroke={color}
	stroke-width="1.5"
	stroke-linecap="round"
	stroke-linejoin="round"
	aria-hidden="true"
>
	{#if type === 'multiple_choice'}
		<circle cx="6" cy="7" r="2" />
		<circle cx="6" cy="17" r="2" />
		<path d="M11 7h8M11 17h8" />
	{:else if type === 'true_false'}
		<path d="M4 12l3 3 5-6" />
		<path d="M15 9l5 5M20 9l-5 5" />
	{:else if type === 'estimation'}
		<path d="M3 17h18" />
		<circle cx="14" cy="17" r="2.4" />
		<path d="M5 17V8M9 17v-4M19 17v-7" />
	{:else if type === 'who_said_it'}
		<path d="M7 18a4 4 0 018 0" />
		<circle cx="11" cy="8" r="3" />
		<path d="M18 14c1.2.6 2 1.8 2 3" />
	{:else if type === 'mystery_photo'}
		<rect x="3" y="6" width="18" height="13" rx="2" />
		<circle cx="12" cy="12.5" r="3" />
		<path d="M8 6l1.5-2h5L16 6" />
	{:else if type === 'great_debate'}
		<path d="M4 5h7v8H6l-2 2V5z" />
		<path d="M13 9h7v6l-2-2h-5V9z" />
	{:else if type === 'audience'}
		<circle cx="7" cy="9" r="2" />
		<circle cx="17" cy="9" r="2" />
		<circle cx="12" cy="7" r="2.2" />
		<path d="M3 19c0-2.2 1.8-4 4-4M21 19c0-2.2-1.8-4-4-4M8.5 19c0-2.5 1.6-4.5 3.5-4.5s3.5 2 3.5 4.5" />
	{:else if type === 'prediction'}
		<path d="M12 3v2M12 19v2M3 12h2M19 12h2" />
		<circle cx="12" cy="12" r="4" />
		<path d="M12 12l2.5-2.5" />
	{/if}
</svg>
