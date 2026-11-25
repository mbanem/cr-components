<script lang="ts">
	type LogLine = { text: string; id: string };
	type OutputMessages = {
		node_modules: LogLine[];
		devDependencies: LogLine[];
		dependencies: LogLine[];
		prisma: LogLine[];
	};
	let out = $state<OutputMessages>({
		node_modules: [],
		devDependencies: [],
		dependencies: [],
		prisma: []
	});

	{
		function isLogLine(arg: LogLine | LogLine[]): arg is LogLine[] {
			if (Array.isArray(arg)) {
				return true;
			}
			return false;
		}
		if (
			isLogLine([
				{ text: 'Alegro', id: 'Moderato' },
				{ text: 'Amadeus', id: 'Motzart' }
			])
		) {
			console.log('Amadeus is LogLine[]');
		}

		// function handleStreamUpdate(category: keyof OutputMessages, entry: LogLine): void; // single LogLine
		// function handleStreamUpdate(category: keyof OutputMessages, entry: LogLine[]): void; // Array
		function handleStreamUpdate(category: keyof OutputMessages, entry: LogLine | LogLine[]): void {
			// implementation
			if (isLogLine(entry)) {
				out[category].push(...entry);
			} else {
				out[category].push(...[entry]);
			}
		}
		handleStreamUpdate('dependencies', { text: 'bcrypt', id: 'bcryptkey' }); // using LogLine only
		handleStreamUpdate('devDependencies', [
			{ text: 'vite', id: 'viteKey' },
			{ text: 'lint', id: 'lintkey' }
		]);
		handleStreamUpdate('node_modules', [
			{ text: 'pg', id: 'pgkey' },
			{ text: 'prettier', id: 'prettierkey' },
			{ text: 'typescript', id: 'typescriptkey' },
			{ text: 'svelte', id: 'sveltekey' }
		]);
		handleStreamUpdate('prisma', [
			{ text: 'prisma/adapter', id: 'adapterkey' },
			{ text: 'prisma/internals', id: 'internalskey' },
			{ text: 'esbuild', id: 'esbuildkey' },
			{ text: 'postcss', id: 'postcsskey' }
		]);
	}
</script>

<pre style="margin-left:4rem;">
	{out.node_modules}
	{out.devDependencies}
	{JSON.stringify(out, null, 2)}
</pre>
