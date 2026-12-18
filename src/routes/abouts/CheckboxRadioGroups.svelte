<script lang="ts">
	import { CheckboxGroup } from '#lib/utils/checkbox-group.svelte.js';
	import CheckboxList from '#lib/components/CheckboxList.svelte';
	type OptionItem = string | { label: string; value: string };
	const options = [
		'Gemini',
		{ label: 'Second Option', value: 'two' },
		{ label: 'Third Option', value: 'three' }
	];
	function normalizeOption(item: OptionItem): { label: string; value: string } {
		return typeof item === 'string' ? { label: item, value: item } : item;
	}
	// Single source of truth: parent owns both options' values and initial selection
	let group = $state(
		new CheckboxGroup(
			options.map((item) => normalizeOption(item).value),
			['Gemini', 'three']
		)
	);

	function render() {
		console.log('Selected:', group.array);
	}
</script>

<button type="button" onclick={render}>Log selected</button>

<p>Count: {group.count}</p>
<p>Selected: {group.join(', ')}</p>

<div class="cb-wrapper">
	<CheckboxList {options} {group} class="styled-list" />
</div>

<style lang="scss">
	.cb-wrapper {
		@include container($caption: 'For Lazy Guys');
		margin-top: 1rem;

		.styled-list {
			font-style: italic;
		}
	}
</style>
