export interface NpmSearchPackage {
	name: string;
	version: string;
	description?: string;
	keywords?: string[];
	links: {
		npm: string;
		repository?: string;
	};
}

interface NpmSearchResponse {
	objects: Array<{
		package: NpmSearchPackage;
		score: {
			final: number;
			detail: {
				quality: number;
				popularity: number;
				maintenance: number;
			};
		};
	}>;
}

// export async function searchNpmPackages(query: string, size = 15): Promise<NpmSearchPackage[]> {
// 	const url = new URL('https://npmjs.org');
// 	url.searchParams.set('text', query);
// 	url.searchParams.set('size', String(size));
// 	// Boost popularity so well-maintained, standard packages appear first
// 	url.searchParams.set('popularity', '1.0');
// 	url.searchParams.set('quality', '0.8');

// 	const response = await fetch(url.toString(), {
// 		headers: { Accept: 'application/json' }
// 	});

// 	if (!response.ok) {
// 		throw new Error(`npm registry search failed: ${response.status}`);
// 	}

// 	const data = (await response.json()) as NpmSearchResponse;
// 	return data.objects.map((obj) => obj.package);
// }

export async function searchNpmPackages(query: string, size = 15): Promise<NpmSearchPackage[]> {
	const url = new URL('https://registry.npmjs.org/-/v1/search');

	url.searchParams.set('text', query);
	url.searchParams.set('size', String(size));

	// Boost popularity and quality
	url.searchParams.set('popularity', '1.0');
	url.searchParams.set('quality', '0.8');

	const response = await fetch(url, {
		headers: {
			Accept: 'application/json'
		}
	});

	if (!response.ok) {
		throw new Error(`npm registry search failed: ${response.status}`);
	}

	const data = (await response.json()) as NpmSearchResponse;

	return data.objects.map((obj) => obj.package);
}
export interface ClassifiedGroup {
	id: string;
	title: string;
	packages: Array<{
		name: string;
		version: string;
		description: string;
		keywords: string[];
		selected: boolean;
	}>;
}

const CATEGORY_QUERIES: Array<{
	id: string;
	title: string;
	query: string;
	defaultSelected: string[];
}> = [
	{
		id: 'prisma',
		title: 'Prisma ORM & PostgreSQL',
		query: 'keywords:prisma postgresql adapter',
		defaultSelected: ['@prisma/client', 'prisma', '@prisma/adapter-pg', 'pg']
	},
	{
		id: 'auth',
		title: 'Authentication & Security',
		query: 'keywords:jwt authentication password hash',
		defaultSelected: ['jose', 'argon2']
	},
	{
		id: 'validation',
		title: 'Schema Validation & Forms',
		query: 'keywords:validation schema typescript zod sveltekit',
		defaultSelected: ['zod', 'sveltekit-superforms']
	},
	{
		id: 'svelte-ui',
		title: 'Svelte UI & Utilities',
		query: 'keywords:svelte icons ui components',
		defaultSelected: ['lucide-svelte']
	}
];

export async function fetchClassifiedNpmGroups(): Promise<ClassifiedGroup[]> {
	const seen = new Set<string>();

	const results = await Promise.all(
		CATEGORY_QUERIES.map(async (cat) => {
			const rawPackages = await searchNpmPackages(cat.query, 12);

			const packages = rawPackages
				.filter((pkg) => {
					if (seen.has(pkg.name)) return false;
					seen.add(pkg.name);
					return true;
				})
				.map((pkg) => ({
					name: pkg.name,
					version: pkg.version,
					description: pkg.description ?? 'No description provided',
					keywords: pkg.keywords ?? [],
					selected: cat.defaultSelected.includes(pkg.name)
				}));

			return {
				id: cat.id,
				title: cat.title,
				packages
			};
		})
	);

	return results;
}

export async function getClasifiedPackages() {
	const packages = await fetchClassifiedNpmGroups();
	return packages;
}

export function classifySinglePackage(pkg: NpmSearchPackage): string {
	const text =
		`${pkg.name} ${(pkg.keywords ?? []).join(' ')} ${pkg.description ?? ''}`.toLowerCase();

	if (text.includes('prisma') || text.includes('postgres') || text.includes('sql')) {
		return 'prisma';
	}
	if (
		text.includes('jwt') ||
		text.includes('auth') ||
		text.includes('oauth') ||
		text.includes('argon') ||
		text.includes('bcrypt')
	) {
		return 'auth';
	}
	if (
		text.includes('zod') ||
		text.includes('valibot') ||
		text.includes('validat') ||
		text.includes('form')
	) {
		return 'validation';
	}
	if (text.includes('svelte') || text.includes('ui') || text.includes('icon')) {
		return 'svelte-ui';
	}
	return 'other';
}
