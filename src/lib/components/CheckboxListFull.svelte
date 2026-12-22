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
	// no success
	// export function chekboxGroupOptions(
	// 	options: TCROptionItem[]
	// ): [options: T[], initialSelected: T[]] {
	// 	const opts = options.map((o) => (typeof o === 'string' ? o : o.value));
	// 	const inits = options.map((o) => (typeof o === 'string' ? '' : (o.selected ?? false)));
	// 	return [opts, inits];
	// }
</script>

<script lang="ts">
	import type { Snippet } from 'svelte';
	// type TCROptionItem = string | { label: string; value: string; selected?: boolean };

	type Props = {
		options: readonly TCROptionItem[];
		cbGroup?: CheckboxGroup<string>;
		class?: string;
		style?: string;
		row?: Snippet<
			[cbGroup: CheckboxGroup<string>, item: TLabelValueSelected, index?: number] | string[]
		>;
	};

	let {
		options,
		cbGroup = $bindable(),
		class: className = '',
		row = $bindable()
	}: Props = $props();

	const normalized = $derived(options.map(normalizeOption));
	// const tupl = chekboxGroupOptions(options);
	// cbGroup = new CheckboxGroup(tupl[0], tupl[1]);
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
