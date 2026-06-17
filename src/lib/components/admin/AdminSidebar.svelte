<script lang="ts">
	import Monogram from '$lib/components/Monogram.svelte';
	import { brand } from '$lib/brand';
</script>

<aside class="flex w-[230px] shrink-0 flex-col bg-brand px-[22px] py-[26px] text-on-brand">
	<div class="flex items-center gap-2.5">
		<Monogram size={38} color="var(--on-brand)" />
		<div class="font-display text-[13px] leading-[1.2] tracking-[0.18em]">
			{brand.title}
		</div>
	</div>

	<nav class="mt-[34px] flex flex-col gap-1">
		<div
			class="cursor-pointer rounded-[10px] px-[14px] py-[11px] font-ui text-[14px]"
			style="font-weight: 600; background: rgba(255,255,255,0.10); color: var(--on-brand)"
		>
			Quizzes
		</div>
	</nav>

	<form action="/admin/login?/logout" method="POST" class="mt-auto">
		<button
			type="submit"
			class="w-full cursor-pointer rounded-[10px] px-3.5 py-2.5 text-left font-ui text-[13px] font-medium transition-colors"
			style="background: rgba(255,255,255,0.05); color: var(--on-brand-soft)"
		>
			↩ Log out
		</button>
	</form>
</aside>
