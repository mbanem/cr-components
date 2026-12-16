<script lang="ts">
	import { vscode } from '../../lib/utils/event-handler.browser';
	import { onMount, tick } from 'svelte';
	import { SvelteMap } from 'svelte/reactivity';
	import type { PageProps, PageData } from '../$types';
	import ModelsHandler from '#lib/components/ModelsHandler.svelte';
	import { stringToFieldObject } from '#lib/utils/client-helpers.js';

	let hoveredComponent = $state<string | null>(null);
	// let tooltip: Tooltip;
	type Payload = Record<string, SelectedModels | Model | string[] | string>; // { route: string | null } = { route: null };

	const COMPONENTS = [
		'CheckboxGroup.mp4',
		'InputText.mp4',
		'ModelsHandler.mp4',
		'OrmOne.mp4',
		'OrmThree.mp4',
		'PhoneNumber.mp4',
		'RadioGroup.mp4'
	];
	let isActive = $state(false);
	// let { data, params }: PageData | PageProps = $props();
	let { data } = $props();
	let models = $state(
		Object.fromEntries(
			Object.entries(data.models).map(([k, v]) => [
				k,
				{ ...v, permissions: '', routeName: k.toLowerCase() }
			])
		)
	);
	// console.log(JSON.stringify(models, null, 2));
	let isLoading = $state(true);
	// let userRoles = ['USER', 'ADMIN', 'VISITOR', 'MODERTOR'];
	let userRoles = $state(Object.keys(Object.values(data.enums)[0] as TEnum).filter(Boolean));
	// console.log('+page props', userRoles);
	setTimeout(() => {
		isLoading = false;
	}, 1000);
	// type TProps = {
	// 	pageInfo: TCallbackFunc;
	// };
	// let { pageInfo = $bindable() }: TProps = $props();
	function handlePageInfo() {
		isActive = isActive ? false : true;
	}
	// pageInfo = handlePageInfo as TCallbackFunc;
	console.log('[OrmThree] entry point');

	let videoUris = $state<Record<string, string>>({});
	let videoName = $state('');
	let videoDialogEl = $state<HTMLDialogElement | null>(null);

	async function setVideo(name: string) {
		// console.log('[OrmThree] videoUris[videoName]', videoUris[videoName]);
		// console.log('[OrmThree] setVideo', name, videoDialogEl);
		videoName = `/videos/${name}`;
		console.log('OrmThree', videoName);
		// Wait for Svelte 5 to update the DOM reactive markup based on the new videoName
		await tick();
		// Open modal once video name is set
		videoDialogEl?.showModal();
	}
	function closeModal() {
		videoDialogEl?.close();
		videoName = '';
	}
	function handleDialogClick(e: MouseEvent) {
		if (!videoDialogEl) {
			console.log('[OrmThree] handleDialogClick no dialogEL');
			return;
		}

		// Get the inner bounding rectangle of the dialog
		const rect = videoDialogEl.getBoundingClientRect();

		// Check if the click occurred OUTSIDE the dialog's visible boundaries (on the backdrop)
		const isOutside =
			e.clientX < rect.left ||
			e.clientX > rect.right + 50 ||
			e.clientY < rect.top ||
			e.clientY > rect.bottom + 50;

		if (isOutside) {
			closeModal();
		}
	}

	let appName = $state('');
	// const vscode = acquireVsCodeApi()
	// console.log('models', models??'no models')
	let inAction = $state(false);
	// NOTE selectedModels are maintained by CRModelPermissionHandler
	// when any checkbox on a component model list is selected
	// the component keeps this selectedModels in sync
	// it is Record<ModelName,{routeName, permissions?}>(
	let selectedModels = $state<SelectedModels>(new SvelteMap<string, SelectedModel>());
	// // what components users want to include in newnly generated pages
	let crComponents: string[] = $state([]);

	// what authentication/authorization to implement should be optional?
	let appFeatures: string[] = $state([]);

	function getPayload() {
		if (selectedModels.size === 0) {
			return selectedModels;
		}

		let payload: Payload = {};
		if (crComponents.length) {
			payload['crComponents'] = $state.snapshot(crComponents);
		}
		for (const key of ['authorization', 'authentication']) {
			const el = document.querySelector(`input[name=${key}]:checked`) as HTMLInputElement;
			if (el) {
				payload[key] = el.value;
			}
		}
		if (appFeatures.length) {
			payload['features'] = $state.snapshot(appFeatures);
		}

		payload['selectedModels'] = $state.snapshot(selectedModels);

		return payload;
	}

	// Webview sends message to the extension
	function createCRUDSupport(e: MouseEvent) {
		if (buttonNotAllowed) {
			return;
		}
		inAction = true;
		setTimeout(() => {
			inAction = false;
		}, 2000);
		const el = e.target as HTMLDivElement;
		el.style.cursor = 'none';
		let payload = JSON.stringify(getPayload());
		vscode.postMessage({
			command: 'CreateCrudSupport',
			payload: payload
		});
	}
	function closetheApp() {
		vscode.postMessage({
			command: 'close'
		});
	}

	// let buttonNotAllowed = $derived(selectedModels.size === 0) as boolean;
	let buttonNotAllowed = false;
	$effect(() => {
		console.log(selectedModels.size);
		buttonNotAllowed = selectedModels.size === 0;
	});
	onMount(() => {
		try {
			console.log('[OrmThree] postMessage "ready" to extension');
			vscode.postMessage({
				command: 'ready',
				payload: 'wait for sendingModels from extension'
			});

			const handler = (event: MessageEvent) => {
				const msg = event.data;
				//        console.log('[OrmThree] got message', msg.command)
				switch (msg.command) {
					case 'sendingModels':
						const pload = $state.snapshot(JSON.parse(msg.payload));
						console.log('[OrmThree] getting models', pload.models);
						models = pload.models;
						userRoles = Object.keys(Object.values(pload.enums)[0] as TEnum).filter(Boolean);
						appName = pload.appName;
						videoUris = pload.videoUris;
						console.log('[OrmThree] videoUris', pload.videoUris);
						break;

					case 'crudSuportDone':
						//            console.log('[OrmThree] crudSuportDone')
						const crudButton = document.getElementById('createBtnId') as HTMLDivElement;
						inAction = false;
						crudButton.style.cursor = 'pointer';
						break;
					default:
						console.log('[App] not handled', msg.command, msg);
				}
				isLoading = false;
			};
			window.addEventListener('message', handler);
			console.log('[OrmThree] mounted event listener for "message"');

			return () => {
				window.removeEventListener('message', handler);
			};
		} catch (err: unknown) {
			console.log('[OrmThree] onMount try/catch', err);
		}
	});
	// let perm: SvelteMap<string, string> = $derived.by(() => {
	// 	const perm = new SvelteMap<string, string>();
	// 	for (const [k, v] of Object.entries(models)) {
	// 		perm.set(k, v.permissions);
	// 	}
	// 	return perm;
	// });
	function renderPermissions() {
		type Key = string;
		const selected = Object.entries(models).reduce(
			(acc, [key, model]) => {
				if (model.permissions?.length > 0) {
					acc[key as Key] = { routeName: key.toLowerCase(), permissions: model.permissions };
				}
				return acc;
			},
			{} as Record<Key, { routeName: string; permissions: string }>
		);
		console.log(JSON.stringify(selected));
	}

	// const permissions = Object.fromEntries(
	// 	Object.entries(models)
	// 		.filter(([key, model]) => model.permissions.length > 0)
	// 		.map(([key, model]) => [key, model.permissions])
	// );
</script>

<!-- <svelte:head>
	<title>CRUD Support</title>
</svelte:head> -->
<!-- <p style="margin-left:1rem;">
	models - reactive props {JSON.stringify(models['User'])}
</p> -->
<button onclick={renderPermissions}>permissions</button>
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

		<div class="embellishments">
			{#each COMPONENTS as comp (comp)}
				<div class="component-row" class:is-highlighted={hoveredComponent === comp}>
					<div class="checkbox-item">
						<label for={comp}>
							<input id={comp} type="checkbox" value={comp} bind:group={crComponents} />
							{comp} component
						</label>
					</div>

					<p
						class="camera-icon"
						aria-label={`Watch ${comp} component video`}
						title={`Watch ${comp} video`}
						onclick={() => setVideo(comp)}
						onmouseenter={() => (hoveredComponent = comp)}
						onmouseleave={() => (hoveredComponent = null)}
					>
						📽
					</p>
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
				Continue
			</button>
			<button onclick={closetheApp} class="button-close">close</button>
		</div>
	</div>
{/snippet}

<div id="crudUIBlockId" class="cr-main-grid">
	<div class="application-settings">
		{@render leftColumn()}
	</div>
	<ModelsHandler bind:models bind:selectedModels {isLoading} bind:userRoles {appName}
	></ModelsHandler>
</div>
<dialog
	bind:this={videoDialogEl}
	onclick={handleDialogClick}
	onclose={() => {
		videoName = '';
	}}
>
	{#if videoName}
		<div class="modal-content">
			<button class="close-btn" onclick={closeModal} aria-label="Close modal">✕</button>
			<video autoplay loop muted playsinline src={videoName}>
				<track kind="captions" />
			</video>
		</div>
	{:else if videoName}
		<p>No video found for "{videoName}".</p>
	{/if}
</dialog>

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
		// margin: 6rem 0 0 13.5rem;
		position: absolute;
		top: 38rem;
		left: 14rem;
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

	.notallowed {
		opacity: 0.3;
		cursor: not-allowed !important;
		color: red;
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
		/*  !important is necessary */
		display: grid !important;
		grid-template-columns: 11rem 14rem;
		column-gap: 0.5rem;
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
		object-fit: contain; /* Keeps aspect ratio clean when resized */
	}

	.modal-content video {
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
	.embellishments {
		@include container($caption: 'Include Components');

		position: relative;
		display: flex;
		flex-direction: column;
		width: 97.2%;
		gap: 2px;
		padding: 8px 1rem;
		border: 1px solid gray;
		border-radius: 6px;
		user-select: none;

		.component-row {
			display: flex;
			align-items: center;
			width: 100%;
			height: 22px;
			padding: 1px 5px;
			border-radius: 4px;
			transition: background-color 120ms ease;
			background-color: transparent;
			color: var(--camera-color);
			&.is-highlighted {
				background-color: var(--camera-bg-color-focus);
			}
		}

		.checkbox-item {
			flex: 1;
			min-width: 0;
			margin: 0;
			padding: 0;

			label {
				display: flex;
				align-items: center;
				width: 100%;
				cursor: pointer;
			}
		}

		.camera-icon {
			display: flex;
			align-items: center;
			justify-content: center;
			flex: 0 0 28px;
			margin: 0;
			padding: 0;
			border: none;
			font-size: 26px;
			cursor: pointer;

			&:hover,
			&:focus-visible {
				outline: none;
			}
		}
	}
</style>
