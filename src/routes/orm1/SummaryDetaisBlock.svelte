<script lang="ts">
	let { title, lines }: { title: string; lines: LogLine[] } = $props();
</script>

<details open>
	<summary>{title} <span class="atsign">({lines.length})</span></summary>

	<!-- Destructuring the tuple directly in the each block is very clean! -->
	{#each lines as [line, key] (key)}
		<div class="log-line" data-key={key}>{line}</div>
	{/each}
</details>

<style>
	.log-line {
		font-family: var(--vscode-editor-font-family);
		font-size: 0.9em;
		white-space: pre-wrap; /* Ensures long lines wrap nicely in VS Code */
	}
	.atsign {
		/* Renamed from count to avoid CSS conflicts */
		color: var(--vscode-descriptionForeground);
		font-size: 0.8em;
	}
</style>
