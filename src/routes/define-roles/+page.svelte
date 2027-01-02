<script lang="ts">
	import DefineRoles from '#lib/components/DefineRoles.svelte';
	type TProps = {
		schemaRoles?: string[];
		selectedRoles?: string[];
		toggleRolePage?: TCallbackFunc;
	};
	let schemaRoles = ['User', 'USER', 'Customer', 'Manager', 'CEO'];
	let selectedRoles = $state(schemaRoles);
	function toggleRolePage() {
		console.log(`toggleRolePage`);
	}
</script>

<div>
	<DefineRoles {schemaRoles} bind:selectedRoles></DefineRoles>
	<p>Selected Reles {schemaRoles}</p>
</div>

<style lang="scss">
	.main {
		width: max-content;
		margin: 4rem auto;
		border: 1px solid gray;
		border-radius: 10px;
	}
</style>
