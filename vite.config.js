import path from 'node:path';
import adapter from '@sveltejs/adapter-auto';
import { sveltekit } from '@sveltejs/kit/vite';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		sveltekit({
			adapter: adapter(),
			compilerOptions: {
				runes: true
			},
			preprocess: vitePreprocess({
				script: true,
				style: true
			})
		})
	],
	css: {
		preprocessorOptions: {
			scss: {
				loadPaths: [path.resolve('src/styles')],
				additionalData: `@use "index.scss" as *;`
			}
		}
	}
});
