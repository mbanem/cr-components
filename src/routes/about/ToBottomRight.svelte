<script lang="ts">
	function createCRUDSupport() {}
	function closetheApp() {}
	function setVideo(comp: string) {
		console.log('camera', comp);
	}
	let buttonNotAllowed = false;
	let inAction = false;
	let appFeatures = $state('');
	let crComponents: string[] = $state([]);
	const COMPONENTS = [
		'CRActivity',
		'CRCheckboxGroup',
		'CRInput',
		'CRPageTitleCombo',
		'CRPhoneNumber',
		'CRRadioGroup',
		'CRSpinner',
		'CRSummaryDetails',
		'CRTooltip'
	];
</script>

{#snippet appIncludes()}
	<label for="Navbar" class="app-labels">
		<input type="checkbox" id="Navbar" value="NavBar" bind:group={appFeatures} />
		Include navbar in app root +layout.svelte
	</label>
	<label for="ThemeIcon" class="app-labels">
		<input type="checkbox" id="ThemeIcon" value="ThemeIcon" bind:group={appFeatures} />
		Include dark/light/system theme icon
	</label>

	<div class="authentication-authorization">
		<div class="authentication">
			{#each ['pasword-based', 'multi-factor MFA', 'certificate-based', 'token-based JWT', 'Exlude'] as auth (auth.slice(0, 4))}
				<label>
					<input
						type="radio"
						name="authentication"
						value={auth}
						checked={auth === 'token-based JWT'}
					/>
					{auth}
				</label>
			{/each}
		</div>
		<div class="authorization">
			{#each ['JSON Web Tokens JWT', 'API Keys', 'Bearer Tokens', 'Digest Authentication', 'Mutual TLS', 'Exclude'] as auth (auth.slice(0, 4))}
				<label>
					<input
						type="radio"
						name="authorization"
						value={auth}
						checked={auth === 'Bearer Tokens'}
					/>
					{auth}
				</label>
			{/each}
		</div>
	</div>
{/snippet}

{#snippet leftColumn()}
	<div class="cr-left-column">
		{@render appIncludes()}
		<div class="embellishments" aria-hidden={true}>
			{#each COMPONENTS as comp (comp)}
				<div class="checkbox-item">
					<label for={comp}>
						<input id={comp} type="checkbox" value={comp} bind:group={crComponents} />
						{comp} component
					</label>
				</div>
				<p
					class="camera"
					onclick={() => setVideo(comp)}
					onkeyup={() => setVideo(comp)}
					aria-hidden={true}
				>
					🎥
				</p>
			{/each}
		</div>
		<div class="buttons-row">
			<button
				id="createBtnId"
				onclick={createCRUDSupport}
				style="font-size: 14px !important;cursor:pointer;margin:0'"
				disabled={buttonNotAllowed}
				class:notallowed={buttonNotAllowed}
				aria-hidden={true}
			>
				<span
					class:spinner={inAction}
					style="position:absolute;top:4px;left:0;display:inline-block;width: 1em;height: 1em;margin-left:4px;"
				></span>
				Create CRUD Support
			</button>
			<button onclick={closetheApp} class="button-close">close</button>
		</div>
	</div>
{/snippet}

<div id="crudUIBlockId" class="cr-main-grid">
	<div class="application-settings">
		{@render leftColumn()}
	</div>
	<!-- <ModelsHandler {models} bind:selectedModels {isLoading} bind:userRoles {appName}></ModelsHandler> -->
</div>

<style lang="scss">
	.spinner {
		/*display: inine-block;
		width: 1em;
		height: 1em;*/
		border: 3px solid #a1c1eb;
		border-top-color: #1b4891;
		border-radius: 50%;
		animation: spin 900ms linear infinite;
	}
	@keyframes spin {
		to {
			transform: rotate(360deg);
		}
	}
	.buttons-row {
		margin: 10rem 0 0 13.5rem;
		#createBtnId {
			display: inline-block;
			outline: none;
			border: 1px solid gray;
			border-radius: 5px;
			font-weight: 400;
			color: var(--candidate-color);
			background-color: var(--candidate-bg-color);
			width: max-content;
			padding: 2px 1rem 2px 1.3rem;
			margin-left: auto;
			cursor: pointer;
		}
		.button-close {
			display: inline-block;
			outline: none;
			border: 1px solid gray;
			border-radius: 5px;
			font-weight: 400;
			color: var(--candidate-color);
			background-color: var(--candidate-bg-color);
			width: max-content;
			padding: 2px 1rem 2px 1rem;
			cursor: pointer;
		}
	}
	.cr-main-grid {
		position: relative;
		display: grid;
		grid-template-columns: 30rem 23rem;
		column-gap: 1rem;
		margin: 0 0 0 1rem;
		width: max-content;
		height: auto;
		align-items: start;
		opacity: 1;
	}
	.application-settings {
		width: 30rem;
		align-items: start;
		height: 100%;
	}
	.cr-left-column {
		@include container($caption: 'Application Settings');
		position: relative;
		border: 1px solid gray;
		border-radius: 8px;
		height: 40.2rem;
		width: 30rem;
		padding: 1rem 0 0 0.7rem;
		background-color: var(--panel-bg-color);

		label {
			display: block;
			color: var(--candidate-color);
			cursor: pointer;
		}
		div {
			display: block;
		}
	}

	.embellishments {
		@include container($caption: 'Include Components');
		background-color: var(--panel-bg-color);

		position: relative;
		display: flex;
		// grid-template-columns: 2em 25rem 7rem;
		// align-items: center;
		width: 97.2%;
		column-gap: 0.5rem;
		row-gap: 0.1rem;
		align-items: center;
		padding: 8px 1rem;
		border: 1px solid gray;
		border-radius: 6px;
		user-select: none;
		.checkbox-item {
			display: inline-block;
			margin: 0;
			padding: 0;
			width: 13rem;
			label {
				width: 25rem;
			}
		}
		p {
			display: inline-block;
			margin: 0 0 0 8rem;
			padding: 0;
			color: gray;
			opacity: 0.8;
		}
	}
	.notallowed {
		opacity: 0.3;
		cursor: not-allowed !important;
	}
	.app-labels {
		color: var(--checkbox-label-color);
		margin: 3px 0 3px 1rem;

		&:last-of-type {
			margin-bottom: 1rem;
		}
	}

	.authentication,
	.authorization {
		@include container(
			$caption: 'Authentication',
			$padding: 0.5rem 1rem,
			$left: 1rem,
			$width: max-content
		);
		label {
			cursor: pointer;
		}
		margin: 0.5rem 0 1rem 0;
	}
	.authorization {
		@include container($caption: 'Authorization', $left: 0.5rem);
		width: 16rem;
	}
	.authentication-authorization {
		display: grid !important;
		grid-template-columns: 11rem 14rem;
		column-gap: 0.5rem;
	}

	.page-info {
		@include page-info();
	}
	dialog {
		border: 1px solid var(--vscode-widget-border, #454545);
		border-radius: 8px;
		background: var(--vscode-editor-background, #1e1e1e);
		padding: 0;
		box-shadow: 0 10px 25px rgba(0, 0, 0, 0.5);

		/* Corner resize enabled */
		resize: both;
		overflow: auto;

		/* Initial size limits */
		width: fit-content;
		height: fit-content;
		min-width: 300px;
		min-height: 200px;
		max-width: 90vw;
		max-height: 90vh;
	}

	dialog::backdrop {
		background: rgba(0, 0, 0, 0.7);
		backdrop-filter: blur(2px);
	}
	video {
		display: block; /* Removes inline bottom gap */
		width: auto;
		height: auto;
		/* Prevents oversized videos from breaking out of the viewport */
		max-width: 90vw;
		max-height: 90vh;
	}
	.modal-content {
		position: relative;
		width: 100%;
		height: 100%;
		display: flex;
		flex-direction: column;
	}

	.modal-content /*video*/ {
		width: 100%;
		height: 100%;
		object-fit: contain; /* Keeps aspect ratio clean when resized */
		display: block;
	}

	.close-btn {
		position: absolute;
		top: 8px;
		right: 8px;
		z-index: 10;
		background: rgba(0, 0, 0, 0.6);
		color: #fff;
		border: none;
		border-radius: 50%;
		width: 28px;
		height: 28px;
		cursor: pointer;
		display: flex;
		align-items: center;
		justify-content: center;
	}
	.camera {
		font-size: 16px;
		background-color: var(--camera-background-color);
		cursor: pointer;
		&:hover {
			background-color: var(--camera-background-color-focus);
			font-size: 26px;
			border-radius: 50%;
		}
	}
</style>
