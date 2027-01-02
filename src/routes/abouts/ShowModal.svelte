<script lang="ts">
	import { SvelteMap } from 'svelte/reactivity';
	let selectedModels = new SvelteMap();

	import ConfirmModal from '#lib/components/ConfirmModal.svelte';
	let confirmModal: ConfirmModal;
	async function handleContinue() {
		const hasSelectedModels = Object.keys(selectedModels).length > 0;

		if (!hasSelectedModels) {
			const confirmed = await confirmModal.confirm(noModelsPrompt);
			console.log('confirmModal answered', confirmed);
			if (msgEl) {
				msgEl.innerText = confirmed ? 'confirmed' : 'cancelled';
			}
			return confirmed;
		}
	}

	let msgEl = $state<HTMLParagraphElement | null>(null);
</script>

{#snippet noModelsPrompt()}
	<div class="modal-dialog">
		<p style="color:brown;padding:0;margin:0 0 6px 0;font-size:17px;">
			Without selected models the extension could
		</p>
		<pre>1) install selected components into <x>/lib/components/</x>
2) if theme icon is selected navbar will be created
3) if navbar is selected log-in/out buttons are included
4) install selected type authentication
5) install selected type authorization
6) if 4/5 is selected a fake-user with email/password 
    as a VISITOR will be established if missing</pre>
		<div class="buttons-row">
			<button onclick={() => confirmModal.settle(true)}>OK</button>
			<button onclick={() => confirmModal.settle(false)}> Cancel </button>
		</div>
	</div>
{/snippet}
<ConfirmModal bind:this={confirmModal} />

<!-- Make sure Continue is not disabled when no models are selected -->
<div class="main-button" style="display:flex;justify-content:flex-start;align-items:center;">
	<button type="button" onclick={handleContinue} style="margin-right:2rem;">Continue</button>
	<p bind:this={msgEl}>the result</p>
</div>

<style>
	.modal-dialog {
		color: var(--candidate-color);
		background-color: var(--candidate-bg-color);
		padding: 0.5rem 1rem;
		border: 1px solid gray;
		border-radius: 8px;
		width: max-content;
		padding: 1.3rem 1.3rem 0.7rem 1.3rem;
		height: auto;
		font-weight: 400;
		pre {
			font-size: 16px;
			font-weight: 400;
			font-family: georgia serif;
			padding: 0;
			margin: 0;
		}
		.buttons-row {
			display: flex;
			gap: 0.5rem;
			margin: 0.5rem 0 0 calc(100% - 8.5rem);
			button {
				width: 4rem;
			}
		}
		x {
			color: var(--keyword-color);
		}
	}
	.main-button {
		margin: 20rem calc(50vw - 10rem);
	}
</style>
