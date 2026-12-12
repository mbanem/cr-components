export type Theme = 'light' | 'dark';

const THEME_KEY = 'cr-theme';

export function getInitialTheme(): Theme {
	try {
		const saved = localStorage.getItem(THEME_KEY) as Theme | null;

		if (saved === 'light' || saved === 'dark') {
			return saved;
		}

		return document.body.classList.contains('vscode-dark') ? 'dark' : 'light';
	} catch (err: unknown) {}
	return 'light';
}

export function applyTheme(theme: Theme) {
	try {
		document.documentElement.dataset.crTheme = theme;
		localStorage.setItem(THEME_KEY, theme);
	} catch (err: unknown) {}
}

export function getIcon(theme: Theme) {
	return theme === 'dark' ? '☀️' : '🌙';
}
