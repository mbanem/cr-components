<script lang="ts">
	import { SvelteMap } from 'svelte/reactivity';
	import ConfirmModal from '#lib/components/ConfirmModal.svelte';

	let noModelsDialog: ConfirmModal;
	let selectedModels = new SvelteMap();
	async function handleContinue() {
		const hasSelectedModels = Object.keys(selectedModels).length > 0;

		if (!hasSelectedModels) {
			const confirmed = await noModelsDialog.confirm(noModelsPrompt);
			console.log('noModelsDialog answered', confirmed);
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
		<p style="color:brown;padding:0;margin:0 0 6px 0;">
			Without selected models the extension could
		</p>
		<pre>
1) install selected components into /lib/components/
2) if theme icon is selected navbar will be created
3) if navbar is selected log-in/out buttons are included
4) install selected type authentication
5) install selected type authorization
6) if 4/5 is selected a fake-user with email/password 
    as a VISITOR will be established if missing</pre>
		<div>
			<button onclick={() => noModelsDialog.settle(true)}>OK</button>
			<button onclick={() => noModelsDialog.settle(false)} style="text-align:center;">
				Cancel
			</button>
		</div>
	</div>
{/snippet}

<!-- Make sure Continue is not disabled when no models are selected -->
<div class="main-button" style="display:flex;justify-content:flex-start;align-items:center;">
	<button type="button" onclick={handleContinue} style="margin-right:2rem;">Continue</button>
	<p bind:this={msgEl}>the result</p>
</div>
<ConfirmModal bind:this={noModelsDialog} />

<style>
	.modal-dialog {
		color: navy;
		background-color: aliceblue;
		padding: 0.5rem 1rem;
		border: 1px solid gray;
		border-radius: 8px;
		width: max-content;
		height: auto;
		font-weight: 400;
		margin: 3rem auto;
		pre {
			font-size: 15px;
			font-weight: 400;
			font-family: georgia serif;
			padding: 0;
			margin: 0;
		}
		button {
			padding: 0;
			width: 4rem;
			margin-left: 6px;
			height: 1.2rem;
			line-height: 0.8rem;
			font-size: 14px !important;
			opacity: 0.6;
			&:first-child {
				margin: 0.5rem 0 0 11.5rem;
			}
		}
	}
	.main-button {
		margin: 20rem calc(50vw - 10rem);
	}
</style>
