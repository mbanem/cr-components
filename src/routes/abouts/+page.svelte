<script lang="ts">
	type AboutKey =
		| 'AboutOne'
		| 'AboutThree'
		| 'App'
		| 'ConfigRequired'
		| 'ComponentVideos'
		| 'ShowModal'
		| 'ShowModalDialog'
		| 'MakeHTML'
		| 'DefineRoles'
		| 'CheckboxRadio';
	type AboutImports =
		| typeof import('./ComponentVideos.svelte')
		| typeof import('./OrmOneAbout.svelte')
		| typeof import('./App.svelte')
		| typeof import('./OrmThreeAbout.svelte')
		| typeof import('./ConfigRequired.svelte')
		| typeof import('./CheckboxRadioGroups.svelte')
		| typeof import('./MakeHTML.svelte')
		| typeof import('./ShowModal.svelte')
		| typeof import('./DefineRoles.svelte')
		| typeof import('./ShowModalDialog.svelte');
	// Matches your PascalCase filenames: OrmOneAbout.svelte & OrmThreeAbout.svelte
	const aboutPages = {
		ComponentVideos: () => import('./ComponentVideos.svelte'),
		AboutOne: () => import('./OrmOneAbout.svelte'),
		App: () => import('./App.svelte'),
		AboutThree: () => import('./OrmThreeAbout.svelte'),
		ShowModal: () => import('./ShowModal.svelte'),
		ShowModalDialog: () => import('./ShowModalDialog.svelte'),
		CheckboxRadio: () => import('./CheckboxRadioGroups.svelte'),
		ConfigRequired: () => import('./ConfigRequired.svelte'),
		DefineRoles: () => import('./DefineRoles.svelte'),
		MakeHTML: () => import('./MakeHTML.svelte')
	} as const satisfies Record<AboutKey, () => Promise<AboutImports>>;
	let akey = $state<AboutKey>('ShowModalDialog');
	let currentAboutPromise = $derived(aboutPages[akey]());
</script>

<select bind:value={akey} style="margin-top:-3rem;">
	{#each ['ComponentVideos', 'AboutOne', 'AboutThree', 'App', 'ConfigRequired', 'ShowModal', 'ShowModalDialog', 'CheckboxRadio', 'MakeHTML', 'DefineRoles'] as page (page)}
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
