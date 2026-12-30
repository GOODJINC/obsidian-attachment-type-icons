import { renderIcon } from "./library";
import type { AttachmentTypeIconsSettings, FileTypeRule } from "./settings";

export function placeIcon(link: HTMLElement, text: string, settings: AttachmentTypeIconsSettings): void {
	const position = settings.iconPosition;
	const cls = `attachment-type-icons-icon is-${position} ati-size-${settings.iconSize ?? "normal"} ati-gap-${settings.iconGap ?? "normal"}`;
	const icon = link.createSpan({ cls, text });
	renderIcon(icon, text, settings.savedIcons?.[text]);
	if (position === "after") link.append(icon);
	else link.prepend(icon);
}

function pathKey(path: string): string {
	return path.replace(/\\/g, "/").replace(/^\/+|\/+$/g, "").toLowerCase();
}

export function overlaps(a: FileTypeRule, b: FileTypeRule): boolean {
	if (!a.folders.length || !b.folders.length) return true;
	return a.folders.some(left => b.folders.some(right => {
		const x = pathKey(left) + "/";
		const y = pathKey(right) + "/";
		return x.startsWith(y) || y.startsWith(x);
	}));
}

export function priorityHints(rules: FileTypeRule[], rule: FileTypeRule, name: (rule: FileTypeRule) => string): string[] {
	if (!rule.enabled) return [];
	const hints = [];
	const extensions = new Set(rule.extensions.map(ext => ext.toLowerCase()));
	for (const other of rules) {
		if (!other.enabled || other === rule) continue;
		const common = other.extensions.filter(ext => extensions.has(ext.toLowerCase()));
		if (!common.length || !overlaps(rule, other)) continue;
		const folderWins = Boolean(other.folders.length) !== Boolean(rule.folders.length);
		const winner = folderWins ? (other.folders.length ? other : rule)
			: (rules.indexOf(other) < rules.indexOf(rule) ? other : rule);
		if (winner === other) hints.push(`${common.join(", ")} → ${name(other)}`);
	}
	return hints;
}
