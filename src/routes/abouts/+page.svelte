<script lang="ts">
	type AboutKey = 'AboutOne' | 'AboutThree' | 'ConfigRequired' | 'ComponentVideos' | 'VideoRows';
	type AboutImports =
		| typeof import('./OrmOneAbout.svelte')
		| typeof import('./OrmThreeAbout.svelte')
		| typeof import('./ConfigRequired.svelte')
		| typeof import('./ComponentVideos.svelte')
		| typeof import('./VideoRows.svelte');
	// Matches your PascalCase filenames: OrmOneAbout.svelte & OrmThreeAbout.svelte
	const aboutPages = {
		AboutOne: () => import('./OrmOneAbout.svelte'),
		AboutThree: () => import('./OrmThreeAbout.svelte'),
		ConfigRequired: () => import('./ConfigRequired.svelte'),
		ComponentVideos: () => import('./ComponentVideos.svelte'),
		VideoRows: () => import('./VideoRows.svelte')
	} as const satisfies Record<AboutKey, () => Promise<AboutImports>>;
	let akey = $state<AboutKey>('AboutOne');
	let currentAboutPromise = $derived(aboutPages[akey]());
</script>

<select bind:value={akey}>
	{#each ['AboutOne', 'AboutThree', 'ConfigRequired', 'ComponentVideos'] as page (page)}
		<option value={page}>
			{`${page} page`}
		</option>
	{/each}
</select>
<div class="main">
	<div class="about-page">
		{#await currentAboutPromise}
			<div>Loading page...</div>
		{:then aboutModule}
			<aboutModule.default />
		{:catch error}
			<div>Error loading info: {error.message || String(error)}</div>
		{/await}
	</div>
</div>

<style lang="scss">
	.main {
		margin: 1rem 0 0 1rem;
	}
	select {
		position: absolute;
		top: 4rem;
		left: 34rem;
		z-index: 9999;
	}
</style>
