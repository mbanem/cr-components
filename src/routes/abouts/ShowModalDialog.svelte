<script lang="ts">
	const log = console.log;
	import ModalDialog from '#lib/components/ModalDialog.svelte';

	let modal = $state<ReturnType<typeof ModalDialog>>();
	let modalContent = $state('');
	// let selected = $state('');
	// $effect(() => {
	// 	if (selected) {
	// 		modalContent = selected;
	// 		modal?.show();
	// 		setTimeout(() => {
	// 			modalContent = '';
	// 			modal?.hide();
	// 		}, 2000);
	// 	}
	// });
	function notifyWithString() {
		modalContent = 'Prisma schema validation failed.';
		modal?.show(); //('override message');
	}

	function notifyWithSnippet() {
		modalContent = ''; // Clear string so the snippet renders
		modal?.show();
	}
</script>

<button onclick={notifyWithString}>Show String Message</button>
<button onclick={notifyWithSnippet}>Show Custom Snippet</button>

{#snippet customWarning()}
	<strong>Configuration Missing</strong>
	<p>Please update schema.prisma before continuing.</p>
	<p>You can close the app and restart latter on</p>
{/snippet}

<!-- Pass `snip` only when modalContent is empty, or use separate ModalDialog instances -->
<ModalDialog
	bind:this={modal}
	message={modalContent}
	snip={modalContent ? undefined : customWarning}
/>
