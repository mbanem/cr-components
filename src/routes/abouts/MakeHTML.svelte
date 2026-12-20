<script lang="ts">
	const log = console.log;
	let hoveredComponent = $state<string | null>('');
	let cbGroup = { has: 'CRModelsHandler.mp4' };
	// let cbGroup = $state('CRModelsHandler.mp4')
	const item = { label: 'ModelsHandler', value: 'CRModelsHandler.mp4' };
	const rawHtml = `<div class="component-row" 
	class:is-highlighted={hoveredComponent === %V%}
	style='display:grid;grid-template-columns: 18rem 10renm 2rem;align-items: center;'
	>
			<label>
				<input
					type="checkbox"
					value=%V%
					checked={cbGroup.has === %V%}
				></input>
				%L%
			</label>
			<p
					onmouseenter={() => (hoveredComponent = %V%)}
					onmouseleave={() => (hoveredComponent = null)}
					style='width:10rem;'
				>
				<span class="camera-icon">📽</span>
			</p> 
		</div>
	`;
	function getRow() {
		return rawHtml
			.replace(/%L%/g, `${item.label}`)
			.replace(/%V%/g, `'${item.value}'`)
			.replace(/%%L%/g, '${item.label}')
			.replace(/%%V%/g, '${item.value}')
			.replace(/%O%/g, '${`')
			.replace(/%C%/g, '`}') as string;
	}
	log(getRow());
	function setVideo(videoName: string) {
		log(videoName);
	}
</script>

<!-- {@html "<label><input type='checkbox' value='22'/>Include components</label>"} -->
<!-- <label><input type='checkbox' onclick={getRow}>Include Components</label> -->
<p style="margin-top:4rem;"></p>
<div
	class="component-row"
	class:is-highlighted={hoveredComponent === 'CRModelsHandler.mp4'}
	style="display:grid;grid-template-columns: 18rem 2rem;align-items: center;"
>
	<label>
		<input
			type="checkbox"
			value="CRModelsHandler.mp4"
			checked={cbGroup.has === 'CRModelsHandler.mp4'}
		/>
		ModelsHandler
	</label>
	<p
		class="camera-icon"
		onmouseenter={() => (hoveredComponent = 'CRModelsHandler.mp4')}
		onmouseleave={() => (hoveredComponent = null)}
	>
		📽
	</p>
</div>
<p style="margin-top:3rem;"></p>

{@html getRow()}

<!-- <div class="component-row" class:is-highlighted={hoveredComponent === 'CRModelsHandler.mp4'}>
			<label>
				<input
					type="checkbox"
					value='CRModelsHandler.mp4'
					checked={cbGroup.has === 'CRModelsHandler.mp4'}
				/>
				CRModelsHandler
			</label>
			<p
					class="camera-icon"
					onclick={() => setVideo('CRModelsHandler.mp4')}
					onmouseenter={() => (hoveredComponent = 'CRModelsHandler.mp4')}
					onmouseleave={() => (hoveredComponent = null)}
				>
				📽
			</p> 
		</div> -->
<style lang="scss">
	:global(.component-row) {
		display: grid;
		grid-template-columns: 18rem 2rem;
		align-items: center;
		width: max-content;
		padding: 0;
		margin: 0;
		height: 1rem;
		font-size: 16px;
		background-color: cornsilk;
		:global(label) {
			padding: 0;
			:global(input) {
				height: 1rem;
				padding: 0;
			}
		}
		p {
			display: inline-block;
			font-size: 16px;
		}
	}
	:global(.is-highlighted) {
		background-color: skyblue;
	}
	:global(.camera-icon) {
		display: inline-flex;
		align-items: flex-start;
		justify-content: center;
		flex: 0 0 28px;
		margin: 0;
		padding: 0;
		border: none;
		font-size: 26px;
		line-height: 1rem;
		cursor: pointer;

		&:hover,
		&:focus-visible {
			outline: none;
		}
	}
</style>
