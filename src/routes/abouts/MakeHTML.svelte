<script lang="ts">
	import ConfirmModal from '#lib/components/ConfirmModal.svelte';
	let selectedModels = $state<string[]>([]);
	let noModelsDialog: ConfirmModal;
	async function handleContinue() {
		const hasSelectedModels = Object.keys(selectedModels).length > 0;

		if (!hasSelectedModels) {
			const confirmed = await noModelsDialog.confirm(noModelsPrompt);
			if (!confirmed) {
				console.log('cancel processing');
				return;
			}
		}
	}
	// Proceed to your extension / generation process...
	console.log('continue processing');
</script>

{#snippet noModelsPrompt()}
	<p class="warn-title">Without selected models the extension could</p>
	<pre class="warn-list">
1) install selected components into /lib/components/
2) if theme icon is selected navbar will be created
3) if navbar is selected log-in/out buttons are included
4) install selected type authentication
5) install selected type authorization
6) if 4/5 is selected a fake-user with email/password as 
		a VISITOR will be established
	</pre>
{/snippet}

<!-- Make sure Continue is not disabled when no models are selected -->
<button type="button" onclick={handleContinue}>Continue</button>

<ConfirmModal bind:this={noModelsDialog} />

<style lang="scss">
	.warn-title {
		margin: 0 0 0.6rem 0;
		color: var(--keyword-color);
		font-size: 1.05rem;
	}

	.warn-list {
		margin: 0;
		padding-left: 1.2rem;
		color: var(--candidate-color);
		background-color: var(--candidate-bg-color);
		line-height: 1.45;
	}
	pre {
		margin: 0;
		padding: 0;
	}
</style>
