import { requestUrl } from "obsidian";
import mit from "./tabler.txt";
import apache from "./material.txt";

import fluent from "./fluent.txt";

const emoji = "fluent-emoji";
export const sources = [
	{ prefix: "tabler", name: "Tabler Icons", author: "Paweł Kuna", license: "MIT", text: mit, url: "https://github.com/tabler/tabler-icons" },
	{ prefix: "material-symbols", name: "Material Symbols", author: "Google", license: "Apache-2.0", text: apache, url: "https://github.com/google/material-design-icons" },
	{ prefix: emoji, name: "Fluent Emoji", author: "Microsoft Corporation", license: "MIT", text: fluent, url: "https://github.com/microsoft/fluentui-emoji" }
];

export interface SavedIcon {
	body: string;
	license: string;
	lastUsed: number;
	favorite?: boolean;
}

const namespace = "http://www.w3.org/2000/svg";
const shapes = new Set(["g", "path", "circle", "ellipse", "rect", "line", "polyline", "polygon"]);
const numeric = new Set("cx cy r rx ry x y x1 y1 x2 y2 width height opacity fill-opacity stroke-width stroke-opacity stroke-miterlimit".split(" "));

function allowed(name: string, value: string): boolean {
	if (numeric.has(name)) return /^[0-9.+-]+$/.test(value);
	if (name === "d" || name === "points") return /^[MmZzLlHhVvCcSsQqTtAa0-9eE., +-]+$/.test(value);
	if (name === "fill" || name === "stroke") return /^(currentColor|none)$/.test(value);
	return ["stroke-linecap", "stroke-linejoin", "fill-rule", "clip-rule"].includes(name)
		&& /^(round|square|butt|miter|bevel|evenodd|nonzero)$/.test(value);
}

// Only construct local SVG geometry. Never insert downloaded markup into the page.
function geometry(body: string): SVGSVGElement | null {
	if (typeof body !== "string" || !body || body.length > 32000 || /[&!?]|<(?!\/?(?:g|path|circle|ellipse|rect|line|polyline|polygon)\b)/.test(body)) return null;
	const doc = new DOMParser().parseFromString(`<svg xmlns="${namespace}">${body}</svg>`, "image/svg+xml");
	const root = doc.documentElement;
	if (root.localName !== "svg" || !root.childElementCount || root.textContent?.trim()) return null;
	for (const el of Array.from(root.querySelectorAll("*"))) {
		if (!shapes.has(el.localName)) return null;
		for (const attr of Array.from(el.attributes)) {
			if (!allowed(attr.name, attr.value)) return null;
		}
	}
	root.setAttribute("viewBox", "0 0 24 24");
	root.setAttribute("aria-hidden", "true");
	root.setAttribute("class", "ati-vector");
	return root as unknown as SVGSVGElement;
}

// Keep gradient/filter IDs isolated per image, including repeated uses in a note.
const colors = new WeakMap<SavedIcon, string>();
const effects = new Set(("defs linearGradient radialGradient stop clipPath mask filter feBlend feColorMatrix feComposite feFlood feGaussianBlur feOffset feMerge feMergeNode feDropShadow feMorphology").split(" "));
function colorImage(icon: SavedIcon): boolean {
	if (colors.has(icon)) return true;
	const body = icon.body;
	if (typeof body !== "string" || !body || body.length > 150000 || /[&!?]|<\/?(?:svg|script|image|style|foreignObject)\b/i.test(body)) return false;
	const xml = `<svg xmlns="${namespace}" width="32" height="32" viewBox="0 0 32 32">${body}</svg>`;
	const root = new DOMParser().parseFromString(xml, "image/svg+xml").documentElement;
	if (root.localName !== "svg" || !root.childElementCount || root.textContent?.trim()) return false;
	for (const el of Array.from(root.querySelectorAll("*"))) {
		if (!shapes.has(el.localName) && !effects.has(el.localName)) return false;
		for (const { name, value } of Array.from(el.attributes)) {
			if (/^(on|style|href|xmlns)|:/i.test(name) || !/^(?:url\(#[\w.-]+\)|[\w #.,%+-]*|(?:(?:matrix|translate|rotate|scale|skewX|skewY)\([0-9.eE,+ -]+\)\s*)+)$/.test(value)) return false;
		}
	}
	colors.set(icon, "data:image/svg+xml;charset=utf-8," + encodeURIComponent(xml));
	return true;
}

const templates = new WeakMap<SavedIcon, SVGSVGElement>();
export function validIcon(id: string, icon: SavedIcon): boolean {
	const source = sources.find(item => id.startsWith(item.prefix + ":"));
	if (!source || !/^[a-z-]+:[a-z0-9-]+$/.test(id) || !icon || icon.license !== source.license) return false;
	if (source.prefix === emoji) return colorImage(icon);
	if (templates.has(icon)) return true;
	const svg = geometry(icon.body);
	if (!svg) return false;
	templates.set(icon, svg);
	return true;
}

export function renderIcon(el: HTMLElement, id: string, icon?: SavedIcon): void {
	if (icon && validIcon(id, icon)) {
		el.empty();
		const uri = colors.get(icon);
		if (uri) {
			const img = el.createEl("img", { cls: "ati-vector ati-emoji" });
			img.alt = "";
			img.src = uri;
			return;
		}
		el.appendChild(el.ownerDocument.importNode(templates.get(icon)!, true));
	}
}

const words: Record<string, string> = {
	웃음: "smile", 하트: "heart", 얼굴: "face", 고양이: "cat", 강아지: "dog", 사진: "photo", 이미지: "image", 그림: "image", 문서: "document", 계약서: "contract", 엑셀: "table",
	표: "table", 영상: "video", 동영상: "video", 영화: "movie", 음악: "music", 오디오: "audio", 녹음: "mic",
	압축: "zip", 전자책: "book", 책: "book", 연구: "science", 폴더: "folder", 파일: "file", 노트: "note",
	메모: "note", 영수증: "receipt", 도면: "architecture", 중요: "star", 별: "star", 카메라: "camera",
	개발: "code", 코드: "code", 일정: "calendar", 첨부: "attachment", 링크: "link", 발표: "slideshow"
};
export function keyword(value: string): string {
	const key = value.trim().toLowerCase().replace(/^\./, "");
	return Object.hasOwn(words, key) ? words[key] : key;
}

function record(value: unknown): Record<string, unknown> {
	return value !== null && typeof value === "object" && !Array.isArray(value)
		? value as Record<string, unknown> : {};
}

function listOfStrings(value: unknown): string[] {
	return Array.isArray(value) ? value.filter((entry): entry is string => typeof entry === "string") : [];
}

function licenseOf(value: unknown): unknown {
	return record(record(value).license).spdx;
}

async function get(path: string): Promise<Record<string, unknown>> {
	const response = await requestUrl({ url: "https://api.iconify.design/" + path, throw: false });
	if (response.status !== 200) throw new Error("Iconify unavailable");
	return record(response.json);
}

let emojiNames: string[] | undefined;
async function findEmoji(query: string, limit: number): Promise<Map<string, SavedIcon>> {
	const found = new Map<string, SavedIcon>();
	// Iconify excludes this collection from /search. Cache only its name index in memory.
	if (!emojiNames) {
		const list = await get("collection?prefix=fluent-emoji&info=true");
		if (list.prefix !== emoji || licenseOf(list.info) !== "MIT" || !Array.isArray(list.uncategorized)) return found;
		emojiNames = listOfStrings(list.uncategorized).filter(name => /^[a-z0-9-]{1,100}$/.test(name));
	}
	const key = query.replace(/\s+/g, "-");
	const aliases = new Map([["photo","camera"], ["image","picture"], ["document","page"], ["smile","smiling"]]);
	const names = emojiNames.filter(name => name.includes(key) || name.includes(aliases.get(key) ?? key))
		.sort((a,b) => a.length - b.length).slice(0, limit);
	if (!names.length) return found;
	const set = await get(`${emoji}.json?icons=${names.join(",")}`);
	if (set.prefix !== emoji) return found;
	for (const name of names) {
		const item = record(record(set.icons)[name]);
		if (typeof item.body !== "string" || (item.width ?? set.width) !== 32 || (item.height ?? set.height) !== 32) continue;
		const id = emoji + ":" + name;
		const icon = { body: item.body, license: "MIT", lastUsed: 0 };
		if (validIcon(id, icon)) found.set(id, icon);
	}
	return found;
}

export async function searchOnline(query: string, filter: string): Promise<Map<string, SavedIcon>> {
	if (!query) return new Map();
	if (filter === emoji) return findEmoji(query, 48);
	if (filter) return searchMono(query, filter);
	// Iconify can fill a combined search with just one collection.
	const results = await Promise.allSettled(sources.map(source =>
		source.prefix === emoji ? findEmoji(query, 16) : searchMono(query, source.prefix)
	));
	const groups = results.flatMap(result => result.status === "fulfilled" ? [[...result.value]] : []);
	if (!groups.length) throw new Error("Iconify unavailable");
	const found = new Map<string, SavedIcon>();
	for (let index = 0; index < 48 && found.size < 48; index++) {
		for (const group of groups) {
			const entry = group[index];
			if (entry) found.set(entry[0], entry[1]);
			if (found.size === 48) break;
		}
	}
	return found;
}

async function searchMono(query: string, prefix: string): Promise<Map<string, SavedIcon>> {
	const source = sources.find(item => item.prefix !== emoji && item.prefix === prefix);
	const found = new Map<string, SavedIcon>();
	if (!source || !query) return found;
	const data = await get(`search?query=${encodeURIComponent(query)}&prefixes=${prefix}&limit=48`);
	if (!Array.isArray(data.icons)) throw new Error("Invalid search response");
	const names: string[] = [];
	for (const id of listOfStrings(data.icons).slice(0, 48)) {
		if (typeof id === "string" && id.startsWith(prefix + ":") && /^[a-z-]+:[a-z0-9-]{1,100}$/.test(id)) {
			names.push(id.split(":")[1]);
		}
	}
	if (!names.length || licenseOf(record(data.collections)[prefix]) !== source.license) return found;
	const set = await get(`${prefix}.json?icons=${names.join(",")}`);
	if (set.prefix !== prefix) return found;
	for (const name of names) {
		const item = record(record(set.icons)[name]);
		if (typeof item.body !== "string" || (item.width ?? set.width) !== 24 || (item.height ?? set.height) !== 24) continue;
		const id = prefix + ":" + name;
		const icon = { body: item.body, license: source.license, lastUsed: 0 };
		if (validIcon(id, icon)) found.set(id, icon);
	}
	return found;
}
