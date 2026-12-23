<!-- CheckboxList.svelte -->
<script module lang="ts">
	import { CheckboxGroup } from '#lib/utils/checkbox-group.svelte.js';
	export { CheckboxGroup } from '#lib/utils/checkbox-group.svelte.js';
	// checkbox/radio group expects string for label and for value, and optional
	// selected boolean but when only one string is specified it uses it for both
	export function normalizeOption(item: TCROptionItem): TLabelValueSelected {
		return typeof item === 'string'
			? { label: item, value: item, selected: false }
			: { label: item.label, value: item.value, selected: item.selected ?? false };
	}
</script>

<script lang="ts">
	import type { Snippet } from 'svelte';

	let {
		options,
		cbGroup = $bindable(),
		row = $bindable()
	}: {
		options: TCROptionItem[];
		cbGroup?: CheckboxGroup<string>;
		row?: Snippet<[item: TLabelValueSelected, index?: number]>;
	} = $props();
	console.log(`CheckboxList cbGroup`, JSON.stringify(cbGroup, null, 2));
	const normalize = (opt: TCROptionItem): TLabelValueSelected =>
		typeof opt === 'string'
			? { label: opt, value: opt, selected: false }
			: { label: opt.label, value: opt.value, selected: opt.selected ?? false };
	const normalized = options.map((opt) => normalizeOption(opt));
</script>

<!-- if item is a single string it is a value
	while TLabelValueSecected holds label,value and selected
	so value always exist even before normalization
-->
{#each normalized as item (item.value)}
	{#if row}
		{@render row(item)}
	{:else}
		<div class="component-row">
			<label>
				<input
					type="checkbox"
					value={item.value}
					checked={cbGroup?.has(item.value)}
					onchange={(e) => cbGroup?.toggleState(item.value)}
				/>
				{item.label}
			</label>
		</div>
	{/if}
{/each}
