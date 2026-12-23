<!-- CheckboxList.svelte -->
<script module lang="ts">
	import { CheckboxGroup } from '#lib/utils/checkbox-group.svelte.js';
	export { CheckboxGroup } from '#lib/utils/checkbox-group.svelte.js';
	// checkbox/radio group expects string for label and for value,
	// but when only one is specified it uses it for both
	export function normalizeOption(item: TCROptionItem): TLabelValueSecected {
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
		cbGroup = $bindable(),
		row
	}: {
		options: TCROptionItem[];
		cbGroup?: CheckboxGroup<string>;
		row?: Snippet<[item: TLabelValueSecected, index?: number]>;
	} = $props();

	const normalize = (opt: TCROptionItem): TLabelValueSecected =>
		typeof opt === 'string'
			? { label: opt, value: opt, selected: false }
			: { label: opt.label, value: opt.value, selected: opt.selected ?? false };
	const normalized = options.map((opt) => normalizeOption(opt));
</script>

<!-- if itrm is a single string it is a value
	while TLabelValueSecected holed labe and value so
	value always exist before normalization
-->
{#each normalized as opt (opt.value)}
	<!--make {label:string, value:string}-->
	{@const item = normalize(opt)}
	{#if row}
		{@render row(item)}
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
