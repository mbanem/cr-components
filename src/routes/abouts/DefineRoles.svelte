<script lang="ts">
	// import { tick } from 'svelte';

	type TCallbackFunc = () => void; // Placeholder if not imported

	type RoleItem = {
		id: number;
		name: string;
		checked: boolean;
	};

	type TProps = {
		schemaRoles?: string[];
		selectedRoles?: string[];
		toggleRolePage?: TCallbackFunc;
	};
	['User', 'USER', 'Customer', 'Manager', 'CEO'];

	// 1. Set defaults directly in $props. Do not overwrite props later.
	let {
		schemaRoles = $bindable(['ADMIN']),
		selectedRoles = $bindable([]),
		toggleRolePage
	}: TProps = $props();

	let roleContainerEl: HTMLDivElement;
	let initialization = $state(true);
	let rowAdded = $state(false);
	const moreRoles = $state<string[]>(['User', 'ADMIN', 'MODERATOR', 'VISITOR']);

	// 2. Derived list of all unique roles (case-insensitive)
	const roles = $derived.by(() => {
		const schemas = new Set(schemaRoles.map((role) => role.toLowerCase()));
		const newRoles = moreRoles.filter((role) => !schemas.has(role.toLowerCase()));

		return [...schemas, ...newRoles].map((item) => capitalize(item));
	});
	let nextId = 1;

	// 3. roleItems is the single source of truth for the UI state
	let roleItems = $state<RoleItem[]>([]);

	function setFocusOnNewRole() {
		const els = roleContainerEl.querySelectorAll<HTMLInputElement>('input[type="text"]');
		const el = els[els.length - 1]; // or Array.from(els).at(-1)
		if (!el) return;
		// el.focus();
		el.select();
	}
	// 4. Sync new roles from `roles` into `roleItems` without losing existing UI state (like `checked` or edited names)
	$effect(() => {
		const existingNames = new Set(roleItems.map((r) => r.name.toLowerCase()));
		for (const roleName of roles) {
			if (!existingNames.has(roleName.toLowerCase()) && (rowAdded || initialization)) {
				const lastId = nextId++;
				roleItems.push({
					id: lastId,
					name: roleName,
					checked: selectedRoles.some((sr) => sr.toLowerCase() === roleName.toLowerCase())
				});
				rowAdded = false;
			}
		}
		initialization = false;
	});

	// 5. Automatically sync `roleItems` checked state back to the bindable `selectedRoles` prop
	$effect(() => {
		selectedRoles = roleItems.filter((r) => r.checked).map((r) => r.name);
	});

	export function capitalize(str: string): string {
		return str.toLowerCase().replace(/(^|\s)\p{L}/gu, (char) => char.toUpperCase());
	}

	export function toggleUpperLower(str: string): string {
		return str === str.toUpperCase() ? capitalize(str) : str.toUpperCase();
	}

	function toggleCase(e: MouseEvent) {
		const el = e.target as HTMLInputElement;
		const value = el.value.trim();
		if (!value) return;
		if (value === 'new role') {
			el.select();
			return;
		}
		el.value = toggleUpperLower(el.value);
	}

	// 6. Check for duplicates against the live UI state, excluding the item currently being edited
	function isDuplicate(roleName: string, excludeId?: number): boolean {
		const lower = roleName.toLowerCase();
		for (const role of roleItems) {
			if (role.id !== excludeId && role.name.toLowerCase() === lower) {
				return true;
			}
		}
		return false;
	}

	function handleBlur(e: FocusEvent, item: RoleItem) {
		const el = e.currentTarget as HTMLInputElement;
		const newName = el.value.trim(); // Use .value, not .innerText

		if (!newName) {
			// Optional: handle empty names (e.g., revert or delete)
			return;
		}

		if (isDuplicate(newName, item.id)) {
			// Revert to the last valid name and refocus
			el.value = item.name;
			// el.focus();
			// el.select();
			return;
		}

		item.name = capitalize(newName);
	}

	// 7. Simply push to moreRoles. The $effect will automatically detect the new role and add it to roleItems.
	function addRole() {
		rowAdded = true;
		const newRoleName = 'new role';
		if (!isDuplicate(newRoleName)) {
			moreRoles.push(newRoleName);
			setTimeout(() => {
				setFocusOnNewRole();
			}, 200);
		}
	}
	function onFocus(e: FocusEvent) {
		const el = e.target as HTMLInputElement;
		if (el.value === 'new role') {
			el.select();
		}
	}
</script>

<div class="wrapper">
	<div class="roles" bind:this={roleContainerEl}>
		{#each roleItems as item (item.id)}
			<div class="row">
				<input type="checkbox" bind:checked={item.checked} disabled={!item.name.trim()} />
				<input
					id="item.id"
					type="text"
					value={item.name}
					onclick={toggleCase}
					onblur={(e) => handleBlur(e, item)}
					onfocus={onFocus}
				/>
			</div>
		{/each}
	</div>

	<div class="role-info">
		<p>
			Select what roles to include in the application. The names could turn all uppercase or
			capitalized by clicking on them. <br />The schema.prisma roles are selected by default.
		</p>
		<button class="add-role-button" onclick={addRole}>add role</button>
	</div>
</div>

<style lang="scss">
	.wrapper {
		position: relative;
		margin: 9rem auto;
		display: grid;
		grid-template-columns: 12.5rem 14rem;
		border: 1px solid gray;
		border-radius: 6px;
		width: fit-content;
		font-size: 16px;
		padding: 0.5rem;
		gap: 0.5rem;
		color: var(--candidate-color);
		background-color: var(--candidate-bg-color);
		&::before {
			position: absolute;
			top: -7rem;
			left: 0; //-2.5rem;
			text-align: justify;
			width: 100%; //calc(100% + 3rem);
			// border: 1px solid lightgray;
			border-radius: 8px;
			padding: 0.5rem 0;

			content: 'The page received Application Roles from schema.prisma and expanded it with several others. You should define the roles you want to assign to users of this application to establish better access control to its resources.';
		}
	}
	.roles {
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
		.row {
			display: flex;
			align-items: center;
			gap: 0.35rem;
			height: 1.4rem;

			input[type='text'] {
				display: inline-block;
				width: 10.5rem;
				min-height: 1.25rem;
				padding: 0.1rem 0.5rem;
				line-height: 1.1rem;
				font-size: 15px;
				color: navy;
				border: 1px solid lightgray;
				border-radius: 4px;
				white-space: nowrap;
				overflow: hidden;
			}
		}
	}
	.role-info {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
		padding: 0.25rem 0.5rem;
		font-size: 16px;
		color: var(--candidate-color);
		line-height: 1.3rem;
		text-align: justify;

		p {
			margin: 0;
			padding: 0 0.43rem;
		}

		button {
			align-self: flex-end;
			margin-top: auto;
			white-space: nowrap;
			cursor: pointer;
		}
	}
	.page-info {
		margin: 0 auto;
	}
</style>
