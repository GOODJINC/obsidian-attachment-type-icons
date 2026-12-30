import { renderIcon, type SavedIcon } from "./library";
import { chooseIcon } from "./icons";
import { placeIcon, priorityHints } from "./display";
import { type SettingDefinitionItem, Modal, AbstractInputSuggest, App, getLanguage, PluginSettingTab, Setting, TextComponent } from "obsidian";
import type AttachmentTypeIconsPlugin from "./main";

const STRINGS = {
	en: {
		display: "Display", description: "Description (optional)", find: "Find icon", enable: "Show note icons",
		size: "Icon size", gap: "Icon spacing", normal: "Default", small: "Small", large: "Large",
		tight: "Narrow", wide: "Wide", preview: "Preview", sample: "Project notes",
		reset: "Restore defaults", cancel: "Cancel", add: "Add folder", remove: "Remove folder",
		resetInfo: "Restore this type’s name, description, icon, extensions and enabled state, and clear its folder restrictions. Other types and list order stay unchanged.",
		deleteInfo: "Only this rule will be deleted. Your files will stay in place.",
		priority: "When both rules match, these take priority", off: "Off",
		folderHelp: "Select a suggestion or enter one path and press Add folder. Commas are part of the folder name.",
		iconPosition: "Icon position",
		iconPositionDesc: "Choose where icons appear and adjust their size and spacing.",
		before: "Before link text",
		after: "After link text",
		fileTypes: "File types",
		priorityHelp: "Folder-specific types take priority over types that match every folder. Within each group, the first matching type in this list is used.",
		unnamedType: "Unnamed file type",
		moveUp: "Move up",
		moveDown: "Move down",
		deleteType: "Delete file type",
		name: "Name",
		icon: "Icon",
		extensions: "Extensions",
		folders: "Folders (optional)",
		folderPlaceholder: "Any folder — type to browse vault folders",
		addType: "Add file type",
		addTypeDesc: "Create a custom type with its own name, icon, extensions, and optional folders.",
		newType: "New file type",
		customType: "Custom file type",
		noteLinks: "Note links",
		noteLinksDesc: "Optionally show an icon for links to Markdown notes."
	},
	ko: {
		display: "표시", description: "설명 (선택 사항)", find: "아이콘 찾기", enable: "노트 아이콘 표시",
		size: "아이콘 크기", gap: "아이콘 간격", normal: "기본", small: "작게", large: "크게",
		tight: "좁게", wide: "넓게", preview: "미리보기", sample: "프로젝트 노트",
		reset: "기본값 복원", cancel: "취소", add: "폴더 추가", remove: "폴더 제거",
		resetInfo: "이 유형의 이름, 설명, 아이콘, 확장자, 활성 상태를 처음 상태로 되돌리고 폴더 제한을 해제합니다. 다른 유형과 목록 순서는 유지됩니다.",
		deleteInfo: "이 유형의 설정만 삭제됩니다. 실제 첨부파일은 그대로 유지됩니다.",
		priority: "조건이 겹칠 때 먼저 적용되는 유형", off: "꺼짐",
		folderHelp: "추천 폴더를 선택하거나 경로를 하나씩 입력한 뒤 ‘폴더 추가’를 누르세요. 쉼표도 폴더 이름에 포함됩니다.",
		iconPosition: "아이콘 위치",
		iconPositionDesc: "첨부파일 링크에 표시할 아이콘의 위치, 크기, 간격을 조절합니다.",
		before: "링크 텍스트 앞",
		after: "링크 텍스트 뒤",
		fileTypes: "파일 유형",
		priorityHelp: "폴더가 지정된 유형은 모든 폴더에 적용되는 유형보다 우선합니다. 각 그룹에서는 이 목록에서 먼저 일치하는 유형이 적용됩니다.",
		unnamedType: "이름 없는 파일 유형",
		moveUp: "위로 이동",
		moveDown: "아래로 이동",
		deleteType: "파일 유형 삭제",
		name: "이름",
		icon: "아이콘",
		extensions: "확장자",
		folders: "폴더(선택 사항)",
		folderPlaceholder: "모든 폴더 — 입력하여 보관함 폴더 찾기",
		addType: "파일 유형 추가",
		addTypeDesc: "이름, 아이콘, 확장자와 선택적 폴더 조건을 가진 사용자 유형을 만듭니다.",
		newType: "새 파일 유형",
		customType: "사용자 파일 유형",
		noteLinks: "노트 링크",
		noteLinksDesc: "Markdown 노트 링크에도 선택적으로 아이콘을 표시합니다."
	}
} as const;

type Locale = keyof typeof STRINGS;
type TranslationKey = keyof typeof STRINGS.en;

const BUILT_IN_TEXT: Record<string, Record<Locale, { name: string; description: string }>> = {
	images: { en: { name: "Images", description: "Image attachments" }, ko: { name: "이미지", description: "이미지 첨부파일" } },
	documents: { en: { name: "PDF & documents", description: "Documents and text files" }, ko: { name: "PDF 및 문서", description: "문서와 텍스트 파일" } },
	spreadsheets: { en: { name: "Spreadsheets", description: "Spreadsheet and CSV files" }, ko: { name: "스프레드시트", description: "스프레드시트와 CSV 파일" } },
	audio: { en: { name: "Audio", description: "Audio attachments" }, ko: { name: "오디오", description: "오디오 첨부파일" } },
	video: { en: { name: "Video", description: "Video attachments" }, ko: { name: "비디오", description: "비디오 첨부파일" } },
	archives: { en: { name: "Archives", description: "Compressed files" }, ko: { name: "압축 파일", description: "압축된 파일" } }
};

export interface FileTypeRule {
	id: string;
	name: string;
	description: string;
	enabled: boolean;
	icon: string;
	extensions: string[];
	folders: string[];
	custom?: boolean;
}

export type IconPosition = "before" | "after";

export interface AttachmentTypeIconsSettings {
	savedIcons?: Record<string, SavedIcon>;
	rules: FileTypeRule[];
	showNoteLinks: boolean;
	noteIcon: string;
	iconPosition: IconPosition;
	iconSize?: "small" | "normal" | "large";
	iconGap?: "tight" | "normal" | "wide";
}

export const DEFAULT_SETTINGS: AttachmentTypeIconsSettings = {
	rules: [
		{ id: "images", name: "Images", description: "Image attachments", enabled: true, icon: "🖼️", extensions: ["jpg", "jpeg", "png", "gif", "webp", "svg", "heic"], folders: [] },
		{ id: "documents", name: "PDF & documents", description: "Documents and text files", enabled: true, icon: "📄", extensions: ["pdf", "doc", "docx", "hwp", "txt", "rtf"], folders: [] },
		{ id: "spreadsheets", name: "Spreadsheets", description: "Spreadsheet and CSV files", enabled: true, icon: "📊", extensions: ["xlsx", "xls", "csv", "ods"], folders: [] },
		{ id: "audio", name: "Audio", description: "Audio attachments", enabled: true, icon: "🔊", extensions: ["mp3", "m4a", "wav", "ogg", "flac"], folders: [] },
		{ id: "video", name: "Video", description: "Video attachments", enabled: true, icon: "🎬", extensions: ["mp4", "mov", "webm", "mkv"], folders: [] },
		{ id: "archives", name: "Archives", description: "Compressed files", enabled: true, icon: "📦", extensions: ["zip", "7z", "rar", "tar", "gz"], folders: [] }
	],
	showNoteLinks: false,
	noteIcon: "📝",
	iconPosition: "before"
};

export function normalizeExtensions(value: string): string[] {
	return [...new Set(value.split(",").map((extension) => extension.trim().replace(/^\.+/, "").toLowerCase()).filter(Boolean))];
}


class FolderSuggest extends AbstractInputSuggest<string> {
	constructor(app: App, input: HTMLInputElement, private rule: FileTypeRule, private add: (path: string) => void) {
		super(app, input);
		this.limit = 50;
	}

	protected getSuggestions(value: string): string[] {
		const query = value.trim().replace(/\\/g, "/").toLowerCase();
		const selected = new Set(this.rule.folders.map(folder => folder.toLowerCase()));
		return this.app.vault.getAllFolders(false)
			.map(folder => folder.path)
			.filter(path => !selected.has(path.toLowerCase()) && path.toLowerCase().includes(query))
			.sort((a, b) => a.localeCompare(b));
	}

	renderSuggestion(value: string, el: HTMLElement): void {
		el.setText(value);
	}

	selectSuggestion(value: string): void {
		this.close();
		this.add(value);
	}
}

export class AttachmentTypeIconsSettingTab extends PluginSettingTab {
	private locale: Locale = "en";
	private expanded = new Set<string>();
	private preview!: HTMLElement;
	private rows = new Map<FileTypeRule, { title: HTMLElement; hint: HTMLElement }>();

	constructor(app: App, private plugin: AttachmentTypeIconsPlugin) {
		super(app, plugin);
	}

	hide(): void {
		void this.plugin.flushSettings();
	}

	private typesBox?: HTMLElement;

	getSettingDefinitions(): SettingDefinitionItem[] {
		this.locale = getLanguage().toLowerCase().startsWith("ko") ? "ko" : "en";
		if (this.plugin.readOnly) return [{
			name: this.t("display"),
			render: setting => { setting.setDesc(this.plugin.recoveryMessage); }
		}];
		const sections: [TranslationKey, TranslationKey, TranslationKey[]][] = [
			["display", "iconPositionDesc", ["iconPosition", "size", "gap", "preview"]],
			["fileTypes", "priorityHelp", ["addType", "extensions", "folders", "find", "icon"]],
			["noteLinks", "noteLinksDesc", ["enable", "icon"]]
		];
		return sections.map(([title, help, aliases], index) => ({
			name: this.t(title),
			aliases: aliases.map(key => this.t(key)),
			render: setting => {
				const host = setting.settingEl;
				host.empty();
				host.classList.add("ati-host");
				host.classList.toggle("ati-spaced", index > 0);
				this.section(host, title, help);
			}
		}));
	}

	// Obsidian before 1.13 calls display instead of rendering definitions.
	display(): void {
		this.containerEl.empty();
		this.locale = getLanguage().toLowerCase().startsWith("ko") ? "ko" : "en";
		if (this.plugin.readOnly) {
			this.containerEl.createEl("p", { text: this.plugin.recoveryMessage });
			return;
		}
		this.section(this.containerEl, "display", "iconPositionDesc");
		this.section(this.containerEl, "fileTypes", "priorityHelp");
		this.section(this.containerEl, "noteLinks", "noteLinksDesc");
	}

	private section(host: HTMLElement, title: TranslationKey, help: TranslationKey): void {
		new Setting(host).setName(this.t(title)).setHeading().setClass("ati-heading");
		const box = host.createDiv({ cls: "ati-box" });
		box.createDiv({ cls: "ati-help", text: this.t(help) });
		if (title === "display") this.displayControls(box);
		else if (title === "fileTypes") this.typeControls(box);
		else this.noteControls(box);
		this.updatePreview();
	}

	private displayControls(display: HTMLElement): void {
		const { settings } = this.plugin;
		this.preview = display.createDiv({ cls: "ati-preview" });
		new Setting(display).setName(this.t("iconPosition"))
			.addDropdown(d => d.addOption("before", this.t("before")).addOption("after", this.t("after"))
				.setValue(settings.iconPosition).onChange(value => {
					settings.iconPosition = value as IconPosition;
					this.changed();
				}));
		new Setting(display).setName(this.t("size"))
			.addDropdown(d => d.addOption("small", this.t("small")).addOption("normal", this.t("normal"))
				.addOption("large", this.t("large")).setValue(settings.iconSize ?? "normal").onChange(value => {
					settings.iconSize = value as AttachmentTypeIconsSettings["iconSize"];
					this.changed();
				}));
		new Setting(display).setName(this.t("gap"))
			.addDropdown(d => d.addOption("tight", this.t("tight")).addOption("normal", this.t("normal"))
				.addOption("wide", this.t("wide")).setValue(settings.iconGap ?? "normal").onChange(value => {
					settings.iconGap = value as AttachmentTypeIconsSettings["iconGap"];
					this.changed();
				}));
	}

	private typeControls(types: HTMLElement): void {
		this.typesBox = types;
		this.rows.clear();
		const { settings } = this.plugin;
		settings.rules.forEach((rule, index) => this.renderRule(types, rule, index));
		new Setting(types).setName(this.t("addType")).setDesc(this.t("addTypeDesc"))
			.addButton(button => button.setButtonText(this.t("addType")).setCta().onClick(() => {
				const id = `custom-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
				settings.rules.push({ id, name: this.t("newType"), description: this.t("customType"),
					enabled: true, icon: "📎", extensions: [], folders: [], custom: true });
				this.expanded.add(id);
				this.rebuild();
			}));
	}

	private noteControls(notes: HTMLElement): void {
		const { settings } = this.plugin;
		new Setting(notes).setName(this.t("enable"))
			.addToggle(toggle => toggle.setValue(settings.showNoteLinks).onChange(value => {
				settings.showNoteLinks = value;
				this.changed();
			}));
		let noteInput: TextComponent;
		const setNote = (value: string) => {
			settings.noteIcon = value.trim();
			this.changed();
		};
		new Setting(notes).setName(this.t("icon"))
			.addText(text => {
				noteInput = text.setPlaceholder("📝").setValue(settings.noteIcon).onChange(setNote);
			})
			.addButton(button => button.setButtonText(this.t("find")).onClick(() =>
				chooseIcon(this.plugin, this.locale === "ko", ["md"], icon => {
					noteInput.setValue(icon);
					setNote(icon);
				})));
		this.updatePreview();
	}

	private changed(refresh = true): void {
		this.updatePreview();
		this.plugin.scheduleSave(refresh);
	}

	private rebuild(): void {
		void this.plugin.saveSettings();
		if (!this.typesBox) return;
		this.typesBox.empty();
		this.typesBox.createDiv({ cls: "ati-help", text: this.t("priorityHelp") });
		this.typeControls(this.typesBox);
		this.updatePreview();
	}

	private updatePreview(): void {
		const settings = this.plugin.settings;

		const name = (rule: FileTypeRule) => this.localizedRuleName(rule) || this.t("unnamedType");
		for (const [rule, { title, hint }] of this.rows) {
			title.empty();
			const symbol = title.createSpan({ cls: "ati-symbol", text: rule.icon || "·" });
			renderIcon(symbol, rule.icon, settings.savedIcons?.[rule.icon]);
			const label = title.createSpan({ cls: "ati-label" });
			label.createSpan({ text: name(rule) });
			const info = [rule.enabled ? "" : this.t("off"), rule.extensions.join(", ")].filter(Boolean).join(" · ");
			label.createSpan({ cls: "ati-meta", text: info });
			const hints = priorityHints(settings.rules, rule, name);
			hint.setText(hints.length ? this.t("priority") + " · " + hints.join(" / ") : "");
		}
		if (!this.preview) return;
		this.preview.empty();
		this.preview.createEl("strong", { text: this.t("preview") });
		for (const rule of settings.rules) {
			if (rule.enabled && rule.extensions.length) {
				const example = this.preview.createSpan({ text: name(rule) });
				if (rule.icon) placeIcon(example, rule.icon, settings);
			}
		}
		if (settings.showNoteLinks) {
			const sample = this.preview.createSpan({ text: this.t("sample") });
			if (settings.noteIcon) placeIcon(sample, settings.noteIcon, settings);
		}
	}

	private renderRule(parent: HTMLElement, rule: FileTypeRule, index: number): void {
		const row = parent.createDiv({ cls: "ati-rule" });
		const head = row.createDiv({ cls: "ati-head" });
		const title = head.createEl("button", { cls: "ati-title" });
		const details = row.createDiv({ cls: "ati-body" });
		const expand = (open: boolean) => {
			details.hidden = !open;
			row.setAttribute("data-expanded", String(open));
			title.setAttribute("aria-expanded", String(open));
			if (open) this.expanded.add(rule.id);
			else this.expanded.delete(rule.id);
		};
		expand(this.expanded.has(rule.id));
		title.onclick = () => expand(details.hidden);
		const hint = details.createDiv({ cls: "ati-hint" });
		this.rows.set(rule, { title, hint });
		const rules = this.plugin.settings.rules;
		const controls = new Setting(head)
			.addToggle(toggle => toggle.setValue(rule.enabled).onChange(value => {
				rule.enabled = value;
				this.changed();
			}));
		for (const offset of [-1, 1]) {
			const target = index + offset;
			controls.addExtraButton(button => button.setIcon(offset < 0 ? "arrow-up" : "arrow-down")
				.setTooltip(this.t(offset < 0 ? "moveUp" : "moveDown")).setDisabled(!rules[target])
				.onClick(() => {
					if (!rules[target]) return;
					[rules[index], rules[target]] = [rules[target], rules[index]];
					this.rebuild();
				}));
		}
		const base = DEFAULT_SETTINGS.rules.find(item => item.id === rule.id);
		const fields = details.createDiv({ cls: "attachment-type-icons-rule-fields" });
		const field = (key: "name" | "icon" | "extensions" | "description", value: string, placeholder: string) => {
			const wrap = fields.createDiv({ cls: "attachment-type-icons-field is-" + key });
			wrap.createEl("label", { text: this.t(key) });
			const entry = wrap.createDiv({ cls: "ati-input" });
			const input = new TextComponent(entry).setPlaceholder(placeholder).setValue(value).onChange(next => {
				if (key === "extensions") rule.extensions = normalizeExtensions(next);
				else rule[key] = next.trim();
				this.changed(key !== "name" && key !== "description");
			});
			input.inputEl.setAttribute("aria-label", this.t(key));
			if (key === "icon") {
				entry.createEl("button", { text: this.t("find") }).onclick = () =>
					chooseIcon(this.plugin, this.locale === "ko", rule.extensions, icon => {
						input.setValue(icon);
						rule.icon = icon;
						this.changed();
					});
			}
		};
		field("name", this.localizedRuleName(rule), "Ebooks");
		field("icon", rule.icon, "📚");
		field("extensions", rule.extensions.join(", "), "epub, mobi, pdf");
		field("description", this.localizedRuleDescription(rule), "");
		this.addFolderField(fields, rule);
		if (rule.custom || base) {
			const footer = details.createDiv({ cls: "ati-footer" });
			const action = footer.createEl("button", {
				cls: rule.custom ? "ati-delete" : "ati-reset",
				text: this.t(rule.custom ? "deleteType" : "reset")
			});
			action.onclick = () => this.confirmRule(rule, base);
		}
	}

	private confirmRule(rule: FileTypeRule, base?: FileTypeRule): void {
		const modal = new Modal(this.app);
		const action = this.t(rule.custom ? "deleteType" : "reset");
		modal.titleEl.setText(action + " · " + (this.localizedRuleName(rule) || this.t("unnamedType")));
		modal.contentEl.createEl("p", { text: this.t(rule.custom ? "deleteInfo" : "resetInfo") });
		modal.contentEl.createEl("p", { text: [rule.extensions.join(", "), ...rule.folders].join(" · ") });
		new Setting(modal.contentEl)
			.addButton(b => b.setButtonText(this.t("cancel")).onClick(() => modal.close()))
			.addButton(b => {
				b.setButtonText(action);
				if (typeof b.setDestructive === "function") b.setDestructive();
				else b.setClass("mod-warning");
				b.onClick(() => {
					modal.close();
					const rules = this.plugin.settings.rules;
					const index = rules.indexOf(rule);
					if (index < 0) return;
					if (rule.custom) {
						rules.splice(index, 1);
						this.expanded.delete(rule.id);
					} else if (base) {
						rules[index] = { ...rule, ...base, extensions: [...base.extensions], folders: [] };
					}
					this.rebuild();
				});
			});
		modal.open();
	}

	private addFolderField(fields: HTMLElement, rule: FileTypeRule): void {
		const field = fields.createDiv({ cls: "attachment-type-icons-field is-folders" });
		field.createEl("label", { text: this.t("folders") });
		const chips = field.createDiv({ cls: "ati-chips" });
		const draw = () => {
			chips.empty();
			rule.folders.forEach((path, index) => {
				const chip = chips.createEl("button", { text: path + " ×" });
				chip.setAttribute("aria-label", this.t("remove") + " " + path);
				chip.onclick = () => {
					rule.folders.splice(index, 1);
					draw();
					this.changed();
				};
			});
		};
		draw();
		const entry = field.createDiv({ cls: "ati-entry" });
		const input = new TextComponent(entry).setPlaceholder(this.t("folderPlaceholder"));
		input.inputEl.setAttribute("aria-label", this.t("folders"));
		const add = (value: string) => {
			const path = value.trim().replace(/\\/g, "/").replace(/^\/+|\/+$/g, "");
			if (!path) return;
			input.setValue("");
			if (rule.folders.some(item => item.toLowerCase() === path.toLowerCase())) return;
			rule.folders.push(path);
			draw();
			this.changed();
		};
		new FolderSuggest(this.app, input.inputEl, rule, add);
		entry.createEl("button", { text: this.t("add") }).onclick = () => add(input.getValue());
		field.createEl("small", { text: this.t("folderHelp") });
	}

	private localizedRuleName(rule: FileTypeRule): string {
		const builtIn = BUILT_IN_TEXT[rule.id];
		if (builtIn && (rule.name === builtIn.en.name || rule.name === builtIn.ko.name)) return builtIn[this.locale].name;
		if (rule.custom && (rule.name === STRINGS.en.newType || rule.name === STRINGS.ko.newType)) return this.t("newType");
		return rule.name;
	}

	private localizedRuleDescription(rule: FileTypeRule): string {
		const builtIn = BUILT_IN_TEXT[rule.id];
		if (builtIn && [builtIn.en.description, builtIn.ko.description].includes(rule.description)) return builtIn[this.locale].description;
		if (rule.custom && (rule.description === STRINGS.ko.customType || rule.description === STRINGS.en.customType)) return this.t("customType");
		return rule.description;
	}

	private t(key: TranslationKey): string {
		return STRINGS[this.locale][key];
	}
}
