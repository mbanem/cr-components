<script lang="ts">
	import CheckboxList, {
		CheckboxGroup,
		normalizeOption
	} from '#lib/components/CheckboxList.svelte';
	import RadioList, { RadioGroup } from '#lib/components/RadioList.svelte';

	// common options type form chackbox and radion groups
	type TCROptionItem = string | { label: string; value: string };
	// function normalizeOption(item: TCROptionItem): { label: string; value: string } {
	// 	return typeof item === 'string' ? { label: item, value: item } : item;
	// }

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
	}
</script>

<button type="button" onclick={render}>Log selected</button>

<p>Count: {cbGroup.count}</p>
<p>Selected: {cbGroup.join(', ')}</p>

<div class="cb-wrapper">
	<CheckboxList options={cbOptions} bind:cbGroup class="styled-list" />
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
