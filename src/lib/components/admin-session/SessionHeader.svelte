<script lang="ts">
	let {
		quizId,
		sessionCode,
		playUrl,
		hostUrl,
		screenUrl,
		deletingSession,
		ondelete
	}: {
		quizId: string;
		sessionCode: string;
		playUrl: string;
		hostUrl: string;
		screenUrl: string;
		deletingSession: boolean;
		ondelete: () => void;
	} = $props();
</script>

<div
	class="flex items-center justify-between border-b px-[34px] py-5"
	style="border-color: var(--line)"
>
	<div class="flex items-center gap-3 font-ui text-[13px]">
		<a href="/admin/quiz/{quizId}/sessions" class="cursor-pointer font-semibold text-brand">
			← Sessions
		</a>
		<span class="text-ink-faint">/</span>
		<span class="font-semibold text-ink">{sessionCode}</span>
	</div>
	<div class="flex items-center gap-2">
		<a
			href={playUrl}
			target="_blank"
			rel="noopener noreferrer"
			class="cursor-pointer rounded-full border px-4 py-2 font-ui text-[13px] font-semibold text-brand transition-colors hover:bg-brand-tint"
			style="border-color: rgba(45,74,53,0.25)"
			title="Open the player page"
		>
			🎮 Player ↗
		</a>
		<a
			href={hostUrl}
			target="_blank"
			rel="noopener noreferrer"
			class="cursor-pointer rounded-full border px-4 py-2 font-ui text-[13px] font-semibold text-brand transition-colors hover:bg-brand-tint"
			style="border-color: rgba(45,74,53,0.25)"
			title="Open the host page"
		>
			🎙 Host ↗
		</a>
		<a
			href={screenUrl}
			target="_blank"
			rel="noopener noreferrer"
			class="cursor-pointer rounded-full border px-4 py-2 font-ui text-[13px] font-semibold text-brand transition-colors hover:bg-brand-tint"
			style="border-color: rgba(45,74,53,0.25)"
			title="Open the projection screen"
		>
			📺 Screen ↗
		</a>
		<button
			onclick={ondelete}
			disabled={deletingSession}
			class="cursor-pointer rounded-full border px-4 py-2 font-ui text-[13px] font-semibold text-false transition-colors hover:bg-red-50 disabled:opacity-40"
			style="border-color: rgba(220,38,38,0.3)"
		>
			{deletingSession ? '…' : 'Delete the session'}
		</button>
	</div>
</div>
