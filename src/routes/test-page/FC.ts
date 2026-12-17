import { vscode } from '#lib/utils/event-handler.browser.js';
import * as path from 'path';

type TPaths = {
	root: vscode.Uri;
	env: vscode.Uri;
	pending: vscode.Uri;
	schema: vscode.Uri;
	notVerified: vscode.Uri;
	components: vscode.Uri;
};
let paths: TPaths;
const root = await getWorkspaceRootUri();

type FCFile = string | vscode.Uri;
type FCFiles = FCFile | readonly FCFile[];

// dual file/file path
type FCEntry = {
	uri: vscode.Uri;
	fileName: string;
};
paths = {
	root: root,
	env: vscode.Uri.joinPath(root, '.env'),
	pending: vscode.Uri.joinPath(root, 'prisma', 'installORMPartTwoPending.txt'),
	schema: vscode.Uri.joinPath(root, 'prisma', 'schema.prisma'),
	notVerified: vscode.Uri.joinPath(root, 'prisma', 'pendingSchemaVerification.txt'),
	components: vscode.Uri.joinPath(root, 'src', 'lib', 'components')
} as TPaths;

export class FC {
	private static _enabled = false;
	// basename as a key and value as file dual type
	private static _files = new Map<string, FCEntry>();

	static get enabled(): boolean {
		return FC._enabled;
	}

	static set enabled(value: boolean) {
		FC._enabled = value;
	}

	// -------- file representations --------
	static get uris(): ReadonlySet<vscode.Uri> {
		// return uris
		return new Set([...FC._files.values()].map((f) => f.uri));
	}

	static get fileNames(): ReadonlySet<string> {
		// return filenames
		return new Set([...FC._files.values()].map((f) => f.fileName));
	}

	// -------- register files --------
	static set files(files: FCFiles) {
		const items = Array.isArray(files) ? files : [files];

		for (const file of items) {
			const uri = typeof file === 'string' ? vscode.Uri.joinPath(paths.root, file) : file;

			const entry: FCEntry = {
				uri,
				fileName: path.basename(uri.fsPath)
			};

			// map uses filename as a key and a value is filename dual type
			FC._files.set(uri.toString(), entry);
		}
	}

	// -------- enable and register --------
	// TODO what if FC.files is not empty
	static set enable(files: FCFiles) {
		FC.files(files);
		FC.enabled = true;
	}

	// -------- lookup --------

	static isAllowed(uri: FCFile): boolean {
		if (!FC._enabled) return false;

		return (
			FC._files.has(uri.toString()) ||
			[...FC._files.values()].some((f) => f.fileName === path.basename(uri.fsPath))
		);
	}

	// -------- clear --------

	static clear(): void {
		FC._files.clear();
		FC._enabled = false;
	}
}
