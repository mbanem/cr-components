<script lang="ts">
	async function searchPackages(query: string) {
		const params = new URLSearchParams({
			text: query,
			size: '15'
		});

		const response = await fetch(`/npm-search?${params}`);

		if (!response.ok) {
			throw new Error(`Search failed: ${response.status}`);
		}

		const data = await response.json();

		return data;
	}
	async function getClassified() {
		const response = await searchPackages('prisma');
		console.log(response);
	}
</script>

<div class="main">
	<button onclick={getClassified}>log classified packages</button>
</div>

<style lang="scss">
	.main {
		margin: 3rem 0 0 1rem;
		border: 1px solid gray;
		border-radius: 10px;
	}
</style>
