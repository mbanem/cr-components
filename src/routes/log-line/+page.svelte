<script lang="ts">
	type LogLine = [text: string, id: string];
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
		function isLogLine(arg: LogLine | LogLine[]): arg is LogLine {
			return arg.length === 2 && typeof arg[0] === 'string' && typeof arg[1] === 'string';
		}
		// function handleStreamUpdate(category: keyof OutputMessages, entry: LogLine): void; // single LogLine
		// function handleStreamUpdate(category: keyof OutputMessages, entry: LogLine[]): void; // Array
		function handleStreamUpdate(category: keyof OutputMessages, entry: LogLine | LogLine[]): void {
			// implementation
			if (isLogLine(entry)) {
				out[category].push(entry);
			} else {
				out[category].push(...entry);
			}
		}
		handleStreamUpdate('dependencies', ['bcrypt', 'bcryptkey']); // using LogLine only
		handleStreamUpdate('devDependencies', [
			['vite', 'viteKey'],
			['lint', 'lintkey']
		]);
		handleStreamUpdate('node_modules', [
			['pg', 'pgkey'],
			['prettier', 'prettierkey'],
			['typescript', 'typescriptkey'],
			['svelte', 'sveltekey']
		]);
		handleStreamUpdate('prisma', [
			['prisma/adapter', 'adapterkey'],
			['prisma/internals', 'internalskey'],
			['esbuild', 'esbuildkey'],
			['postcss', 'postcsskey']
		]);
	}
</script>

<pre style="margin-left:4rem;">
	{out.node_modules}
	{out.devDependencies}
	{JSON.stringify(out, null, 2)}
</pre>
