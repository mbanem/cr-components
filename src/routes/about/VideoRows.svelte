<script lang="ts">
	let comp = 'CRPhoneNnumber';
	let hoveredComponent = $state<string | null>(null);
	let messageId: HTMLDivElement | null = null;
	let crComponents = $state<string[]>([]);
	let ix = 1;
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
	let buttonNotAllowed = false;
	let inAction = false;
	let appFeatures = $state<string[]>([]);
	function createCRUDSupport() {}
	function closetheApp() {}
	function setVideo(comp: string) {
		if (!messageId) {
			return;
		}
		messageId.innerText = +ix + ', ';
	}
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
		<!-- {@render appIncludes()} -->

		<div class="embellishments">
			{#each COMPONENTS as comp (comp)}
				<div class="component-row" class:is-highlighted={hoveredComponent === comp}>
					<div class="checkbox-item">
						<label for={comp}>
							<input id={comp} type="checkbox" value={comp} bind:group={crComponents} />
							{comp} component
						</label>
					</div>

					<button
						type="button"
						class="camera"
						aria-label={`Watch ${comp} component video`}
						title={`Watch ${comp} video`}
						onclick={() => setVideo(comp)}
						onmouseenter={() => (hoveredComponent = comp)}
						onmouseleave={() => (hoveredComponent = null)}
						onfocus={() => (hoveredComponent = comp)}
						onblur={() => (hoveredComponent = null)}
					>
						🎥
					</button>
				</div>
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
		margin: 6rem 0 0 13.5rem;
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
	.component-row {
		color: var(--row-color); /* !important;*/
		background-color: var(--row-bg-color); /* !important;*/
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
			display: inline-block;
			// border: 1px solid blue;
			background-color: var(--card);
			cursor: pointer;
		}
		div {
			display: block;
		}
	}
	.is-highlighted {
		color: var(--candidate-color);
		background-color: var(--candidate-bg-color);
	}
	camera {
		display: flex;
		align-items: center;
		justify-content: center;
		flex: 0 0 28px;
		width: 28px;
		height: 24px;
		margin: 0;
		padding: 0;
		border: none;
		border-radius: 50%;
		background: transparent;
		color: gray;
		font-size: 16px;
		cursor: pointer;

		&:hover,
		&:focus-visible {
			background-color: var(--drag-color); //var(--camera-background-color-focus);
			outline: none;
			transform: scale(1.25);
		}
	}
</style>
