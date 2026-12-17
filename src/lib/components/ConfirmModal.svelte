<!-- ConfirmModal.svelte -->
<script lang="ts">
	import type { Snippet } from 'svelte';

	let dialogEl = $state<HTMLDialogElement>();
	let textMessage = $state('');
	let contentSnippet = $state<Snippet | null>(null);
	let resolvePromise: ((value: boolean) => void) | null = null;

	export function confirm(messageOrSnippet: string | Snippet): Promise<boolean> {
		if (typeof messageOrSnippet === 'string') {
			textMessage = messageOrSnippet;
			contentSnippet = null;
		} else {
			textMessage = '';
			contentSnippet = messageOrSnippet;
		}

		dialogEl?.showModal();

		return new Promise<boolean>((resolve) => {
			resolvePromise = resolve;
		});
	}

	function settle(result: boolean) {
		resolvePromise?.(result);
		resolvePromise = null;
		contentSnippet = null;
		dialogEl?.close();
	}

	function handleCancel(e: Event) {
		e.preventDefault();
		settle(false);
	}

	function handleBackdropClick(e: MouseEvent) {
		if (e.target === dialogEl) {
			settle(false);
		}
	}
</script>

<dialog
	bind:this={dialogEl}
	oncancel={handleCancel}
	onclick={handleBackdropClick}
	class="confirm-dialog"
>
	{#if contentSnippet}
		{@render contentSnippet()}
	{:else}
		<p>{textMessage}</p>
	{/if}

	<div class="actions">
		<button type="button" onclick={() => settle(true)}>OK</button>
		<button type="button" onclick={() => settle(false)}>Cancel</button>
	</div>
</dialog>

<style lang="scss">
	.confirm-dialog {
		max-width: 34rem;
		padding: 1rem 1.25rem;
		border: 1px solid #999;
		border-radius: 6px;
		background: #f7f7f7;
		color: #1b367d;

		&::backdrop {
			background: rgba(0, 0, 0, 0.45);
		}
	}

	.actions {
		display: flex;
		justify-content: flex-end;
		gap: 0.75rem;
		margin-top: 1rem;

		button {
			min-width: 5.5rem;
			padding: 0.3rem 0.9rem;
			cursor: pointer;
		}
	}
</style>
