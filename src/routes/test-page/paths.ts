import * as vscode from 'vscode';

const PATHS = {
	root: [],
	env: ['.env'],
	pending: ['prisma', 'installORMPartTwoPending.txt'],
	schema: ['prisma', 'schema.prisma'],
	notVerified: ['prisma', 'pendingSchemaVerification.txt'],
	components: ['src', 'lib', 'components']
} as const;

type TPathName = keyof typeof PATHS;
type TEnabled = {
	uri: vscode.Uri;
	enabled: boolean;
};

export class Paths {
	private static paths: Record<TPathName>;

	static initialize(root: vscode.Uri): void {
		Paths.paths = Object.fromEntries(
			Object.entries(PATHS).map(([key, parts]) => [key, vscode.Uri.joinPath(root, ...parts)])
		) as Record<TPathName, vscode.Uri>;
	}

	static uri(name: TPathName): vscode.Uri {
		return Paths.paths[name];
	}

	static basename(name: TPathName): string {
		return vscode.workspace.asRelativePath(this.uri(name));
	}
	static name(name: TPathName): string {
		return Paths.uri(name).path.split('/').pop() ?? '';
	}
}
