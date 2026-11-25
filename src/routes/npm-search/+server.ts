import { json } from '@sveltejs/kit';
import type { RequestHandler } from '../test-orm-one/$types';

export const GET: RequestHandler = async ({ url, fetch }) => {
	const registryUrl = new URL('https://registry.npmjs.org/-/v1/search');

	for (const key of ['text', 'size', 'popularity', 'quality']) {
		const value = url.searchParams.get(key);
		if (value) registryUrl.searchParams.set(key, value);
	}

	const response = await fetch(registryUrl);

	if (!response.ok) {
		return json({ error: `npm registry returned ${response.status}` }, { status: response.status });
	}

	return json(await response.json());
};
