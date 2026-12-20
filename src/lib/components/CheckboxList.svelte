<!-- CheckboxList.svelte -->
<script module lang="ts">
	import { CheckboxGroup } from '#lib/utils/checkbox-group.svelte.js';
	export { CheckboxGroup } from '#lib/utils/checkbox-group.svelte.js';
	// checkbox/radio group expects string for label and for value,
	// but when only one is specified it uses it for both
	export function normalizeOption(item: TCROptionItem): { label: string; value: string } {
		return typeof item === 'string' ? { label: item, value: item } : item;
	}
</script>

<script lang="ts">
	import type { Snippet } from 'svelte';

	let {
		options,
		row
	}: {
		options: TCROptionItem[];
		row?: Snippet<[item: TLabelValue, index: number]>;
	} = $props();

	const normalize = (opt: TCROptionItem): TLabelValue =>
		typeof opt === 'string' ? { label: opt, value: opt } : opt;
</script>

<!-- if itrm is a single string it is a value
	while TLabelValue holed labe and value so
	value always exist before normalization
-->
{#each options as raw (normalize(raw).value)}
	<!--make {label:string, value:string}-->
	{@const item = normalize(raw)}
	{#if row}
		{@render row(item, i)}
	{:else}
		<div class="component-row">
			<label>
				<input type="checkbox" value={item.value} />
				{item.label}
			</label>
		</div>
	{/if}
{/each}
