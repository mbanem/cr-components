<script lang="ts">
	import { CheckboxGroup } from '#lib/utils/checkbox-group.svelte.js';

	type OptionItem = string | { label: string; value: string };

	type Props = {
		options: readonly OptionItem[];
		initial?: readonly string[];
		group?: CheckboxGroup<string>;
		class?: string;
		style?: string;
	};

	function normalizeOption(item: OptionItem): { label: string; value: string } {
		return typeof item === 'string' ? { label: item, value: item } : item;
	}

	let {
		options,
		initial = [],
		group = $bindable(
			new CheckboxGroup(
				options.map((item) => normalizeOption(item).value),
				initial
			)
		),
		class: className = '',
		style = ''
	}: Props = $props();

	const normalized = $derived(options.map(normalizeOption));
</script>

<div class="checkbox-list {className}" {style}>
	{#each normalized as item (item.value)}
		<label>
			<input
				type="checkbox"
				value={item.value}
				checked={group.has(item.value)}
				onchange={(e) => group.setChecked(item.value, e.currentTarget.checked)}
			/>
			<span>{item.label}</span>
		</label>
	{/each}
</div>

<style lang="scss">
	.checkbox-list {
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
	}

	label {
		display: flex;
		align-items: center;
		gap: 0.4rem;
	}
</style>
