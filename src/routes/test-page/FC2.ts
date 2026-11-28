type FCFile = string | vscode.Uri;
type FCFiles = FCFile | readonly FCFile[];

type FCEntry = {
	uri: vscode.Uri;
	fileName: string;
};

export class FC {
	private static _enabled = false;
	private static _files = new Map<string, FCEntry>();

	static get enabled(): boolean {
		return FC._enabled;
	}

	static set enabled(value: boolean) {
		FC._enabled = value;
	}

	// -------- file representations --------
	static get uris(): ReadonlySet<vscode.Uri> {
		return new Set([...FC._files.values()].map((f) => f.uri));
	}

	static get fileNames(): ReadonlySet<string> {
		return new Set([...FC._files.values()].map((f) => f.fileName));
	}

	// -------- register files --------
	static files(files: FCFiles): void {
		const items = Array.isArray(files) ? files : [files];

		for (const file of items) {
			const uri = typeof file === 'string' ? vscode.Uri.joinPath(paths.root, file) : file;

			const entry: FCEntry = {
				uri,
				fileName: path.basename(uri.fsPath)
			};

			FC._files.set(uri.toString(), entry);
		}
	}

	// -------- enable and register --------
	static enableFiles(enabled: boolean, files: FCFiles): void {
		FC.files(files);
		FC.enabled = enabled;
	}

	// -------- lookup --------
	static isAllowed(uri: vscode.Uri): boolean {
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
