<script module lang="ts">
	import CheckboxList, { CheckboxGroup } from '#lib/components/CheckboxList.svelte';
	export { CheckboxGroup } from '#lib/utils/checkbox-group.svelte.js';
	// checkbox/radio group expects {label:string, value:string } for label
	// and for chackbox value, but when only one string is specified it uses
	// it for both prepared by the normalizeOption
	export function normalizeOption(item: TCROptionItem): { label: string; value: string } {
		return typeof item === 'string' ? { label: item, value: item } : item;
	}
</script>

<script lang="ts">
	import RadioList, { RadioGroup } from '#lib/components/RadioList.svelte';
	// common options type form chackbox and radion groups
	// type TCROptionItem = string | { label: string; value: string };
	// function normalizeOption(item: TCROptionItem): { label: string; value: string } {
	// 	return typeof item === 'string' ? { label: item, value: item } : item;
	// }

	let hoveredComponent = $state<string | null>('');
	// checkbox group options
	const cbOptions = [
		'Gemini',
		{ label: 'Second Option', value: 'two' },
		{ label: 'Third Option', value: 'three' }
	];
	// Single source of truth: parent owns both options' values and initial selection
	let cbGroup = $state(
		new CheckboxGroup(
			cbOptions.map((item) => normalizeOption(item).value),
			['Gemini', 'three']
		)
	);
	console.log('cbGroup', JSON.stringify(cbGroup));
	// radio group options
	const rbOptions = [
		'Hallelujah',
		{ label: 'Mercedes', value: 'B200' },
		{ label: 'VolksWagen', value: 'Tigyan' }
	];

	// all the labels and values for radios and an initial selection
	let rbGroup = $state(
		new RadioGroup(
			rbOptions.map((item) => normalizeOption(item).value),
			'B200'
		)
	);

	function render() {
		// console.log('Selected:', cbGroup.array, cbGroup.selected);
		console.log('Selected:', rbGroup.joinValues(', '), rbGroup.selected);
		console.log('isMercedes selected?', rbGroup.is('B200'));
	}
</script>

<button type="button" onclick={render}>Log selected</button>

<p>Count: {cbGroup.count}</p>
<p>Selected: {cbGroup.join(', ')}</p>

{#snippet row(item)}
	<div
		class="component-row"
		class:is-highlighted={hoveredComponent === item.value}
		style="display:grid;grid-template-columns:18rem 10rem 2rem;align-items:center;"
	>
		<label>
			<input type="checkbox" value={item.value} />
			{item.label}
		</label>
		<p
			onmouseenter={() => (hoveredComponent = item.value)}
			onmouseleave={() => (hoveredComponent = null)}
			style="width:10rem;"
		>
			<span class="camera-icon">📽</span>
		</p>
	</div>
{/snippet}
<div class="cb-wrapper">
	<CheckboxList options={cbOptions} bind:cbGroup></CheckboxList>
</div>
<div class="rb-wrapper">
	<RadioList options={rbOptions} bind:rbGroup class="styled-list" />
</div>

<style lang="scss">
	.cb-wrapper {
		@include container($caption: 'For Lazy Guys');
		margin-top: 1rem;

		padding: 0.5rem 1rem;
		.styled-list {
			font-style: italic;
		}
	}
	.rb-wrapper {
		@include container($caption: 'Radio for Them');
		margin-top: 2rem;
		padding: 0.5rem 1rem;
		.styled-list {
			font-style: italic;
		}
	}
</style>
