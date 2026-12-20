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
	type TCROptionItem = string | { label: string; value: string };

	type Props = {
		options: readonly TCROptionItem[];
		initial?: readonly string[];
		cbGroup?: CheckboxGroup<string>;
		class?: string;
		style?: string;
		row?: Snippet<[cbGroup: CheckboxGroup<string>, item: TLabelValue, index?: number]>;
	};

	let {
		options,
		initial = [],
		cbGroup = $bindable(
			new CheckboxGroup(
				options.map((item) => normalizeOption(item).value),
				initial
			)
		),
		class: className = '',
		style = '',
		row = undefined
	}: Props = $props();

	const normalized = $derived(options.map(normalizeOption));
</script>

<!-- if items is an arrayof single strings (val) a normalizeOptiion 
  func makes a list as normalized [{label: val, vale:val },...]
-->
{#each normalized as item (item.value)}
	{#if row}
		{@render row(cbGroup, item)}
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
