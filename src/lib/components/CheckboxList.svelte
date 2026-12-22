<!-- CheckboxList.svelte -->
<script module lang="ts">
	import { CheckboxGroup } from '#lib/utils/checkbox-group.svelte.js';
	export { CheckboxGroup } from '#lib/utils/checkbox-group.svelte.js';
	// checkbox/radio group expects string for label and for value,
	// but when only one is specified it uses it for both
	export function normalizeOption(item: TCROptionItem): {
		label: string;
		value: string;
		selected: boolean;
	} {
		return typeof item === 'string'
			? { label: item, value: item, selected: false }
			: { label: item.label, value: item.value, selected: item.selected ? item.selected : false };
	}
</script>

<script lang="ts">
	import type { Snippet } from 'svelte';

	let {
		options,
		cbGroup = $bindable(),
		row
	}: {
		options: TCROptionItem[];
		cbGroup: CheckboxGroup;
		row?: Snippet<[cbGroup: CheckboxGroup<string>, modelName: string]>;
	} = $props();

	console.log(`got options`, JSON.stringify(options, null, 2));
	console.log(`got row`, JSON.stringify(row, null, 2));
	const normalized = $derived(options.map(normalizeOption));
	cbGroup = new CheckboxGroup(options.map((opt) => (typeof opt === 'string' ? opt : opt.value)));
</script>

<!-- if itrm is a single string it is a value
	while TLabelValueSelected holed labe and value so
	value always exist before normalization
-->
{#each normalized as item (item.value)}
	{#if row}
		{@render row(cbGroup, item.value)}
	{:else}
		<div class="component-row">
			<label>
				<input
					type="checkbox"
					value={item.value}
					checked={cbGroup.has(item.value)}
					onchange={(e) => cbGroup.setChecked(item.value, e.currentTarget.checked)}
				/>
				{item.label}
			</label>
		</div>
	{/if}
{/each}
