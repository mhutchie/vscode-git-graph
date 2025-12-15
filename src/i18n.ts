import * as l10n from '@vscode/l10n';

/**
 * Localize a string using VSCode's l10n system
 * @param _key Message key (for future use with translation bundles)
 * @param message Default message (English) with {0}, {1}, etc. placeholders
 * @param args Optional arguments to replace placeholders in the message
 */
export function localize(_key: string, message: string, ...args: Array<string | number | boolean>): string {
	if (args.length === 0) {
		return l10n.t(message);
	}
	return l10n.t(message, ...args);
}
