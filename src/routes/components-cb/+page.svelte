<script lang="ts">
	import { vscode } from '../../lib/utils/event-handler.browser.js';
	import { onMount, tick } from 'svelte';
	import { SvelteMap } from 'svelte/reactivity';
	import CheckboxList, {
		CheckboxGroup,
		normalizeOption
	} from '#lib/components/CheckboxRowList.svelte';
	let hoveredComponent = $state<string | null>(null);

	function setVideo(name: string) {
		console.log(`setVideo called`);
	}
	const componentsOptions = [
		{ label: 'CheckboxGroup', value: 'CheckboxGroup.mp4' },
		{ label: 'InputText', value: 'InputText.mp4' },
		{ label: 'ModelsHandler', value: 'ModelsHandler.mp4', selected: true },
		{ label: 'OrmOne', value: 'OrmOne.mp4' },
		{ label: 'OrmThree', value: 'OrmThree.mp4' },
		{ label: 'PhoneNumber', value: 'PhoneNumber.mp4', selected: true },
		{ label: 'RadioGroup', value: 'RadioGroup.mp4', selected: true }
	];
	// let componentsGroup = $state<CheckboxGroup>();
	// Single source of truth: parent owns both options' values and initial selection
	let cbGroup = $state(
		// TODOncomponentsGroup
		new CheckboxGroup(
			componentsOptions.map((item) => normalizeOption(item).value),
			['PhoneNumber.mp4', 'ModelsHandler.mp4', 'RadioGroup.mp4']
		)
	);
</script>

<p>selected {cbGroup.joinSelected(', ')} # {cbGroup.countSelected}</p>
{#snippet row(cbGroup: CheckboxGroup, item: TLabelValueSelected)}
	<!-- {console.log('raw called item item', item)} -->
	<div class="component-row" class:is-highlighted={hoveredComponent === item.value}>
		<div class="checkbox-item">
			<label for={item.label}>
				<input
					id={item.label}
					type="checkbox"
					value={item.value}
					checked={cbGroup.has(item.value) || item.selected}
					onchange={(e) => cbGroup.setState(item.value, e.currentTarget.checked)}
				/>
				{item.label}
			</label>
		</div>

		<button
			type="button"
			class="camera-icon"
			onclick={() => setVideo(item.value)}
			onmouseenter={() => (hoveredComponent = item.value)}
			onmouseleave={() => (hoveredComponent = null)}
			aria-label={`Watch ${item.label} component video`}
			title={`Watch ${item.label} video`}
		>
			📽
		</button>
	</div>
{/snippet}
<div class="embellishments">
	<CheckboxList options={componentsOptions} bind:cbGroup {row}></CheckboxList>
</div>

<style lang="scss">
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
	.two-columns {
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
		width: 22rem; // TODO
		margin: 4rem 14rem; // TODO
		gap: 2px;
		padding: 8px 1rem;
		border: 1px solid gray;
		border-radius: 6px;
		user-select: none;

		.component-row {
			display: flex;
			// align-items: center;
			width: 100%;
			height: 22px;
			padding: 1px 5px;
			border-radius: 4px;
			transition: background-color 120ms ease;
			// background-color: transparent;
			// color: var(--camera-color);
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
			color: inherit;
			background: transparent;
			border: none;
			font-size: 23px;
			cursor: pointer;

			&:hover,
			&:focus-visible {
				outline: none;
			}
		}
	}
</style>
