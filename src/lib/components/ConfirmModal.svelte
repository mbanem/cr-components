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

	export function settle(result: boolean) {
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
</dialog>

<style lang="scss">
	.confirm-dialog {
		border: none;
		padding: 0;
		margin: 6rem auto;
		background: transparent;
		box-shadow: none;
		outline: none;
		max-width: none;
		max-height: none;
		overflow: none;

		/* Optional but often useful */
		color: inherit;
		font: inherit;
	}
</style>
