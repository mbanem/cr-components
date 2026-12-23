<script module lang="ts">
	import { RadioGroup } from '#lib/utils/radio-group.svelte.js';
	export { RadioGroup } from '#lib/utils/radio-group.svelte.js';
	// checkbox/radio group expects string for label and for value,
	// but when only one is specified it uses it for both
	export function normalizeOption(item: TCROptionItem): TLabelValueSelected {
		return typeof item === 'string'
			? { label: item, value: item, selected: false }
			: { label: item.label, value: item.value, selected: item.selected ?? false };
	}
</script>

<script lang="ts">
	// type TCROptionItem = string | { label: string; value: string };

	type Props = {
		options: readonly TCROptionItem[];
		rbGroup: RadioGroup<string>;
		class?: string;
		style?: string;
	};

	let {
		options,
		rbGroup = $bindable(new RadioGroup(options.map((item) => normalizeOption(item).value))),
		class: className = '',
		style = ''
	}: Props = $props();

	const normalized = $derived(options.map(normalizeOption));
</script>

<div class="radio-list {className}" {style}>
	{#each normalized as item (item.value)}
		<label>
			<input
				type="radio"
				value={item.value}
				checked={rbGroup.is(item.value)}
				onchange={() => rbGroup.select(item.value)}
			/>
			<span>{item.label}</span>
		</label>
	{/each}
</div>

<style lang="scss">
	.radio-list {
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
		// margin-top: 0.5rem;
		input {
			cursor: pointer;
			// height: 0.8rem !important;
		}
	}
	label {
		display: flex;
		justify-content: flex-start;
		align-items: flex-start;
		gap: 0.3rem;
		height: 1rem;
		cursor: pointer;
	}
</style>
