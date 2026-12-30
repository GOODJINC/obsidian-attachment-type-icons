import { placeIcon } from "./display";
import { MarkdownView, Notice, Plugin, getLanguage } from "obsidian";
import { AttachmentTypeIconsSettingTab, AttachmentTypeIconsSettings, DEFAULT_SETTINGS, FileTypeRule } from "./settings";
import { readSettings } from "./readSettings";

const ICON_CLASS = "attachment-type-icons-icon";

export default class AttachmentTypeIconsPlugin extends Plugin {
	settings: AttachmentTypeIconsSettings = DEFAULT_SETTINGS;
	private byExtension = new Map<string, FileTypeRule[]>();
	private timer?: number;
	private dirty = false;
	private needsRefresh = false;
	private pending = Promise.resolve();
	private stopped = false;
	readOnly = false;

	async onload(): Promise<void> {
		let data: unknown;
		try {
			data = await this.loadData();
		} catch {
			this.readOnly = true;
		}
		if (this.stopped) return;
		const result = readSettings(data);
		this.settings = result.settings;
		this.readOnly ||= result.damaged;
		if (this.readOnly) new Notice(this.recoveryMessage, 10000);
		this.indexRules();
		this.addSettingTab(new AttachmentTypeIconsSettingTab(this.app, this));
		this.registerMarkdownPostProcessor((element, context) => this.addIcons(element, context.sourcePath));
		this.app.workspace.onLayoutReady(() => {
			if (!this.stopped) this.refreshVisibleIcons();
		});
	}

	get recoveryMessage(): string {
		return getLanguage().startsWith("ko")
			? "Attachment Type Icons 설정을 일부 읽지 못해 저장을 중지했습니다. data.json을 백업하고 복구한 뒤 플러그인을 다시 켜세요."
			: "Attachment Type Icons could not read all settings. Saving is disabled. Back up and repair data.json, then reload the plugin.";
	}

	scheduleSave(refresh = true): void {
		if (this.readOnly || this.stopped) return;
		this.dirty = true;
		this.needsRefresh ||= refresh;
		window.clearTimeout(this.timer);
		this.timer = window.setTimeout(() => void this.flushSettings(), 350);
	}

	saveSettings(): Promise<void> {
		this.scheduleSave();
		return this.flushSettings();
	}

	flushSettings(): Promise<void> {
		window.clearTimeout(this.timer);
		if (!this.dirty) return this.pending;
		this.dirty = false;
		const snapshot = JSON.parse(JSON.stringify(this.settings));
		this.pending = this.pending.then(() => this.saveData(snapshot)).catch(() => {
			new Notice(getLanguage().startsWith("ko") ? "아이콘 설정 저장에 실패했습니다." : "Could not save icon settings.");
		});
		if (this.needsRefresh && !this.stopped) {
			this.indexRules();
			this.refreshVisibleIcons();
		}
		this.needsRefresh = false;
		return this.pending;
	}

	onunload(): void {
		this.stopped = true;
		void this.flushSettings();
		const documents = new Set<Document>([document]);
		this.forEachView(view => documents.add(view.contentEl.ownerDocument));
		for (const doc of documents) this.removeIcons(doc);
	}

	private forEachView(callback: (view: MarkdownView) => void): void {
		for (const leaf of this.app.workspace.getLeavesOfType("markdown")) {
			if (leaf.view instanceof MarkdownView) callback(leaf.view);
		}
	}

	private removeIcons(element: ParentNode): void {
		element.querySelectorAll(`.${ICON_CLASS}`).forEach(icon => icon.remove());
	}

	private refreshVisibleIcons(): void {
		this.forEachView(view => {
			this.removeIcons(view.contentEl);
			this.addIcons(view.contentEl, view.file?.path ?? "");
		});
	}

	private indexRules(): void {
		this.byExtension.clear();
		for (const rule of this.settings.rules) {
			if (!rule.enabled) continue;
			for (const extension of rule.extensions) {
				const key = extension.toLowerCase();
				const matches = this.byExtension.get(key) ?? [];
				matches.push(rule);
				this.byExtension.set(key, matches);
			}
		}
	}

	private addIcons(element: HTMLElement, sourcePath: string): void {
		for (const link of Array.from(element.querySelectorAll<HTMLAnchorElement>("a.internal-link:not(.internal-embed)"))) {
			if (link.closest(".internal-embed")) continue;
			if (link.querySelector(`.${ICON_CLASS}`)) continue;
			const target = link.dataset.href;
			if (!target) continue;

			const icon = this.iconForTarget(target, sourcePath);
			if (!icon) continue;

			placeIcon(link, icon, this.settings);
		}
	}

	private iconForTarget(target: string, sourcePath: string): string | null {
		const normalizedTarget = target.split("#", 1)[0].split("?", 1)[0];
		const resolvedFile = this.app.metadataCache.getFirstLinkpathDest(normalizedTarget, sourcePath);
		const extension = resolvedFile?.extension.toLowerCase() ?? normalizedTarget.match(/\.([^.\\/]+)$/)?.[1]?.toLowerCase();
		if (!extension || extension === "md") return this.settings.showNoteLinks ? this.settings.noteIcon : null;

		const rule = this.matchRule(extension, resolvedFile?.path ?? normalizedTarget);
		return rule?.icon || null;
	}

	private matchRule(extension: string, targetPath: string): FileTypeRule | undefined {
		const candidates = this.byExtension.get(extension) ?? [];
		return candidates.find((rule) => rule.folders.length > 0 && this.matchesFolder(targetPath, rule.folders))
			?? candidates.find((rule) => rule.folders.length === 0);
	}

	private matchesFolder(targetPath: string, folders: string[]): boolean {
		const normalizedPath = targetPath.replace(/\\/g, "/").replace(/^\/+/, "").toLowerCase();
		return folders.some((folder) => {
			const normalizedFolder = folder.replace(/\\/g, "/").replace(/^\/+|\/+$/g, "").toLowerCase();
			return normalizedFolder.length > 0 && normalizedPath.startsWith(`${normalizedFolder}/`);
		});
	}

}
