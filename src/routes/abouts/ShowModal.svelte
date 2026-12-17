<script lang="ts">
	import ConfirmModal from '#lib/components/ConfirmModal.svelte';
	import { SvelteMap } from 'svelte/reactivity';

	let noModelsDialog: ConfirmModal;
	let selectedModels = new SvelteMap();
	async function handleContinue() {
		const hasSelectedModels = Object.keys(selectedModels).length > 0;

		if (!hasSelectedModels) {
			const confirmed = await noModelsDialog.confirm(noModelsPrompt);
			if (!confirmed) return;
		}
		async function runGenerationProcess() {
			console.log('running...');
			await new Promise((resolve) => setTimeout(resolve, 800));
		}
		// Proceed to your extension / generation process...
		await runGenerationProcess();
	}
</script>

{#snippet noModelsPrompt()}
	<p class="warn-title">Without selected models the extension could</p>
	<ol class="warn-list">
		<li>install selected components into /lib/components/</li>
		<li>if theme icon is selected navbar will be created</li>
		<li>if navbar is selected log-in/out buttons are included</li>
		<li>install selected type authentication</li>
		<li>install selected type authorization</li>
		<li>if 4/5 is selected a fake-user with email/password</li>
		<li>as a VISITOR will be established</li>
	</ol>
{/snippet}

<!-- Make sure Continue is not disabled when no models are selected -->
<button type="button" onclick={handleContinue}>Continue</button>

<ConfirmModal bind:this={noModelsDialog} />

<style lang="scss">
	.warn-title {
		margin: 0 0 0.6rem 0;
		color: #b22222;
		font-size: 1.05rem;
	}

	.warn-list {
		margin: 0;
		padding-left: 1.2rem;
		color: #162d6b;
		line-height: 1.45;
	}
	button {
		margin: 26rem 46vw;
	}
</style>
