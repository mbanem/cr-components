<script lang="ts">
	let {
		showConfirmation = $bindable(false),
		message,
		confirmation = $bindable('Cancel')
	}: { showConfirmation: boolean; message?: string; confirmation: string } = $props();
	function handleAnswer(e: MouseEvent) {
		showConfirmation = false;
		// onAnswer((e.target as HTMLButtonElement).innerText);
	}
</script>

{#if showConfirmation}
	<div class="modal">
		<p style="color:brown;padding:0;margin:0 0 6px 0;">
			Without selected models the extension could
		</p>
		<pre>
1) install selected components into /lib/components/
2) if theme icon is selected navbar will be created
3) if navbar is selected log-in/out buttons are included
4) install selected type authentication
5) install selected type authorization
6) if 4/5 is selected a fake-user with email/password 
    as a VISITOR will be established</pre>
		<div onclick={handleAnswer} tabindex="0" onkeydown={() => {}} role="dialog">
			<button>OK</button>
			<button style="text-align:center;">Cancel</button>
		</div>
	</div>
{/if}

<style lang="scss">
	.modal {
		color: navy;
		background-color: aliceblue;
		padding: 0.5rem 1rem;
		border: 1px solid gray;
		border-radius: 8px;
		width: max-content;
		font-weight: 400;
		margin: 3rem auto;
		pre {
			font-size: 15px;
			font-weight: 400;
			font-family: georgia serif;
			padding: 0;
			margin: 0;
		}
		button {
			padding: 0;
			width: 4rem;
			margin-left: 6px;
			height: 1.2rem;
			line-height: 0.8rem;
			font-size: 14px !important;
			opacity: 0.6;
			&:first-child {
				margin-left: 12rem;
			}
		}
	}
</style>
