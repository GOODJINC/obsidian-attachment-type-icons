import { validIcon, type SavedIcon } from "./library";
import { AttachmentTypeIconsSettings, DEFAULT_SETTINGS, FileTypeRule } from "./settings";

function record(value: unknown): value is Record<string, unknown> {
	return !!value && typeof value === "object" && !Array.isArray(value);
}

export function readSettings(value: unknown) {
	let damaged = value != null && !record(value);
	const data = record(value) ? value : {};
	function field<T>(input: unknown, fallback: T): T {
		if (input === undefined) return fallback;
		if (typeof input === typeof fallback) return input as T;
		damaged = true;
		return fallback;
	}
	function strings(input: unknown, fallback: string[]): string[] {
		if (input === undefined) return [...fallback];
		if (Array.isArray(input) && input.every(item => typeof item === "string")) return [...input];
		damaged = true;
		return [...fallback];
	}
	const position = data.iconPosition ?? DEFAULT_SETTINGS.iconPosition;
	if (position !== "before" && position !== "after") damaged = true;
	if (data.rules !== undefined && !Array.isArray(data.rules)) damaged = true;
	const source = Array.isArray(data.rules) ? data.rules : DEFAULT_SETTINGS.rules;
	const rules: FileTypeRule[] = [];
	for (const item of source) {
		if (!record(item) || typeof item.id !== "string") {
			damaged = true;
			continue;
		}
		const base = DEFAULT_SETTINGS.rules.find(rule => rule.id === item.id);
		// Never broaden a damaged folder restriction to every folder.
		if (item.folders !== undefined && (!Array.isArray(item.folders) ||
			!item.folders.every(folder => typeof folder === "string"))) {
			damaged = true;
			continue;
		}
		rules.push({
			...item, id: item.id,
			name: field(item.name, base?.name ?? ""),
			description: field(item.description, base?.description ?? ""),
			enabled: field(item.enabled, base?.enabled ?? true),
			icon: field(item.icon, base?.icon ?? "📎"),
			extensions: strings(item.extensions, base?.extensions ?? []),
			folders: strings(item.folders, []),
			...(item.custom === undefined ? {} : { custom: field(item.custom, false) })
		});
	}
	const settings: AttachmentTypeIconsSettings = {
		...data, rules,
		iconPosition: position === "after" ? "after" : "before",
		showNoteLinks: field(data.showNoteLinks, DEFAULT_SETTINGS.showNoteLinks),
		noteIcon: field(data.noteIcon, DEFAULT_SETTINGS.noteIcon)
	};
	if (data.iconSize !== undefined && (typeof data.iconSize !== "string" || !["small", "normal", "large"].includes(data.iconSize))) {
		damaged = true;
		delete settings.iconSize;
	}
	if (data.iconGap !== undefined && (typeof data.iconGap !== "string" || !["tight", "normal", "wide"].includes(data.iconGap))) {
		damaged = true;
		delete settings.iconGap;
	}
	if (data.savedIcons !== undefined) {
		settings.savedIcons = {};
		if (!record(data.savedIcons)) damaged = true;
		else for (const [id, raw] of Object.entries(data.savedIcons)) {
			const icon = raw as SavedIcon;
			if (validIcon(id, icon) && Number.isFinite(icon.lastUsed)) settings.savedIcons[id] = icon;
			else damaged = true;
		}
	}
	return { settings, damaged };
}
