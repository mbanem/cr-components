<script lang="ts">
	import { resolve } from '$app/paths';
	import favicon from '#lib/assets/favicon.svg';
	import { applyTheme, getIcon, getInitialTheme, type Theme } from '#utils/toggle-theme';
	let { children } = $props();
	import '#styles/themes.scss';
	let theme = $state<Theme>('light');
	function toggleTheme() {
		theme = theme === 'dark' ? 'light' : 'dark';
		applyTheme(theme);
	}
	theme = getInitialTheme();
	applyTheme(theme);
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>
<nav>
	<a href={resolve('/crinput-text')}>InputText</a>
	<a href={resolve('/phone-number')}>Phone Number</a>
	<a href={resolve('/crradio-group')}>RadioGroup</a>
	<a href={resolve('/crcheckbox-group')}>CheckboxGroup</a>
	<a href={resolve('/crcontext-menu')}>ContextMenu</a>
	<a href={resolve('/styling-child')}>Styling Child</a>
	<a href={resolve('/t-css-vars-from-markup')}>Markup css var</a>
	<a href={resolve('/test-page')}>Test Page</a>
	<a href={resolve('/test-orm-one')}>Test OrmOne</a>
	<a href={resolve('/orm-one')}>Orm One</a>
	<a href={resolve('/orm-three')}>Orm Three</a>
	<a href={resolve('/define-roles')}>Define Roles</a>
	<a href={resolve('/components-cb')}>Components CB</a>
	<a href={resolve('/config-required')}>Config</a>
	<a href={resolve('/abouts')}>Abouts</a>
	<!-- <a href={resolve('/tooltip')}>Reactive Tooltip</a> -->
	<!-- <a href={resolve('/tooltip-grok')}>Reactive Grok Tooltip</a> -->
	<a href={resolve('/models-handler')}>Models Handler</a>
	<button class="icon-btn" onclick={toggleTheme} aria-label="Toggle theme">
		<span class="icon">{getIcon(theme)}</span>
	</button>
</nav>
<hr />
{@render children()}

<style lamg="scss">
	a {
		display: inline-block;
		padding: 0 1px;
		text-decoration: none;
		color: navy;
		&:hover {
			color: gray;
		}
	}
	a {
		border: 1px solid gray;
		border-radius: 4px;
		margin-right: 5px;
		padding: 0 5px;
	}
</style>
