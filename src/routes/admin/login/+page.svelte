<script lang="ts">
	import type { ActionData } from './$types';
	import { enhance } from '$app/forms';
	import Monogram from '$lib/components/Monogram.svelte';
	import BotanicalSprig from '$lib/components/BotanicalSprig.svelte';
	import { brand } from '$lib/brand';

	let { form }: { form: ActionData } = $props();

	let submitting = $state(false);
</script>

<svelte:head>
	<title>Admin login — {brand.title}</title>
</svelte:head>

<form
	method="POST"
	action="/admin/login?/login"
	use:enhance={() => {
		submitting = true;
		return async ({ update }) => {
			await update();
			submitting = false;
		};
	}}
	class="tex-brand relative flex h-[100dvh] flex-col items-center justify-center overflow-hidden bg-brand font-ui text-on-brand"
>
	<BotanicalSprig
		size={150}
		color="var(--brand-soft-2)"
		opacity={0.12}
		class="pointer-events-none absolute -top-2 left-8"
	/>
	<BotanicalSprig
		size={130}
		color="var(--brand-soft-2)"
		opacity={0.12}
		class="pointer-events-none absolute -bottom-5 right-10 rotate-[170deg]"
	/>

	<Monogram size={92} color="var(--on-brand)" />
	<div
		class="mt-[18px] font-display text-[17px] font-medium tracking-[0.34em] text-on-brand"
		style="padding-left: 0.34em"
	>
		{brand.title}
	</div>
	<div class="mt-0.5 font-script text-[30px] text-brand-soft-2">private space</div>

	<div class="mt-10 flex w-[300px] flex-col gap-3">
		<!-- Email -->
		<div>
			<label
				for="email"
				class="block font-ui text-[11px] uppercase tracking-[0.18em]"
				style="color: var(--on-brand-soft)"
			>
				Email
			</label>
			<div
				class="mt-2.5 flex h-[54px] items-center gap-2.5 rounded-[14px] px-[18px]"
				style="background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.18)"
			>
				<input
					id="email"
					name="email"
					type="email"
					required
					autocomplete="email"
					class="flex-1 bg-transparent font-ui text-[18px] text-on-brand outline-none placeholder:opacity-40"
					placeholder="you@example.com"
				/>
			</div>
		</div>

		<!-- Password -->
		<div>
			<label
				for="password"
				class="block font-ui text-[11px] uppercase tracking-[0.18em]"
				style="color: var(--on-brand-soft)"
			>
				Password
			</label>
			<div
				class="mt-2.5 flex h-[54px] items-center gap-2.5 rounded-[14px] px-[18px]"
				style="background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.18)"
			>
				<input
					id="password"
					name="password"
					type="password"
					required
					autocomplete="current-password"
					class="flex-1 bg-transparent font-ui text-[18px] text-on-brand outline-none placeholder:opacity-40"
					placeholder="••••••••"
				/>
				<span class="inline-block h-5 w-[9px] rounded-sm bg-accent opacity-90"></span>
			</div>
		</div>

		{#if form?.error}
			<p class="font-ui text-[12px] text-accent-soft">{form.error}</p>
		{/if}

		<button
			type="submit"
			disabled={submitting}
			class="mt-1 h-[54px] w-full cursor-pointer rounded-[14px] border-none bg-accent font-ui text-[16px] font-semibold text-[#3D2F18] shadow-[0_10px_24px_rgba(168,133,75,0.3)] disabled:cursor-not-allowed disabled:opacity-60"
		>
			{submitting ? 'Signing in…' : 'Enter the studio'}
		</button>

		<p class="mt-[6px] text-center font-ui text-[12px]" style="color: var(--on-brand-soft)">
			Access reserved for the newlyweds
		</p>
	</div>
</form>
