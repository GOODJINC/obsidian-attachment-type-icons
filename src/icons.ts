import type Plugin from "./main";
import { keyword, renderIcon, searchOnline, sources, type SavedIcon } from "./library";
import { Modal, TextComponent } from "obsidian";

const groups = [
	["사진 이미지 그림 카메라", "Photos & images", "jpg jpeg png gif webp svg heic avif bmp tiff camera picture", "🖼️ 📸 📷 🌄 🎨 🌅 🏞️"],
	["문서 계약서 보고서 종이", "Documents", "pdf doc docx hwp hwpx txt rtf odt paper report", "📄 📃 📑 📜 🗒️ 📋 🧾"],
	["책 전자책 독서", "Books", "epub mobi azw3 pdf ebook reading", "📚 📖 📕 📘 📗 📙 🔖"],
	["표 통계 엑셀 스프레드시트", "Spreadsheets", "xlsx xls csv ods tsv excel chart data", "📊 📈 📉 🧮"],
	["음악 오디오 소리 녹음", "Audio & music", "mp3 m4a wav ogg flac aac sound voice", "🔊 🎧 🎵 🎶 🎙️ 🎤 🎸"],
	["영상 비디오 영화", "Video & movies", "mp4 mov webm mkv avi film cinema", "🎬 🎥 📽️ 🎞️ 📺"],
	["압축 백업 보관", "Archives", "zip 7z rar tar gz backup package", "📦 🗜️ 🗃️ 💾 💿"],
	["노트 메모 필기", "Notes", "md markdown writing memo", "📝 📓 📔 ✏️ 🖊️ 💡"],
	["파일 폴더 첨부 링크", "Files & folders", "attachment link folder", "📎 🖇️ 📁 📂 🗂️ 🔗"],
	["개발 코드 컴퓨터", "Code & software", "js ts css html json py java programming computer", "💻 🖥️ ⌨️ ⚙️ 🛠️"],
	["연구 과학 실험 논문", "Science & research", "lab study paper", "🔬 🧪 🧬 🔭 🎓"],
	["업무 발표 회의 일정", "Work & slides", "ppt pptx odp presentation calendar meeting", "💼 📆 🗓️ 📅 📌 🗣️"],
	["중요 별 즐겨찾기 체크 표시", "Stars & symbols", "favorite important check flag", "⭐ 🌟 ❤️ ✅ 🔴 🟢 🔵 🚩 🔒"]
];

export function chooseIcon(plugin: Plugin, korean: boolean, extensions: string[], select: (icon: string) => void): void {
	const modal = new Modal(plugin.app);
	modal.titleEl.setText(korean ? "아이콘 찾기" : "Find an icon");
	const tr = (ko: string, en: string) => korean ? ko : en;
	const tabs = modal.contentEl.createDiv({ cls: "ati-tabs" });
	const search = new TextComponent(modal.contentEl).setPlaceholder(korean ? "사진, 음악, PDF 등으로 검색" : "Search photos, music, PDF…");
	search.inputEl.className += " ati-search";
	search.inputEl.setAttribute("aria-label", modal.titleEl.textContent ?? "");
	const panel = modal.contentEl.createDiv({ cls: "ati-online" });
	panel.createDiv({ text: tr("검색을 누르면 검색어와 아이콘 요청이 Iconify로 전송됩니다. 선택한 아이콘만 기기에 저장됩니다.", "Search sends the query and icon requests to Iconify. Only selected icons are saved.") });
	const bar = panel.createDiv({ cls: "ati-tabs" });
	const filter = bar.createEl("select");
	filter.setAttribute("aria-label", tr("컬렉션", "Collection"));
	filter.createEl("option", { text: tr("허용된 컬렉션 전체", "All approved sets") }).value = "";
	for (const source of sources) filter.createEl("option", { text: source.name }).value = source.prefix;
	const submit = bar.createEl("button", { cls: "mod-cta", text: tr("검색", "Search") });
	const results = modal.contentEl.createDiv({ cls: "ati-results" });
	const recommended = new Set(extensions.map(ext => ext.toLowerCase()));
	const draw = (value: string) => {
		results.empty();
		const query = value.trim().toLowerCase().replace(/^\./, "");
		const group = (label: string, icons: string[]) => {
			results.createEl("strong", { text: label });
			const grid = results.createDiv({ cls: "ati-grid" });
			for (const icon of icons) {
				const button = grid.createEl("button", { text: icon });
				button.onclick = () => {
					select(icon);
					modal.close();
				};
			}
		};
		if (!query) {
			const picks = groups.filter(row => row[2].split(" ").some(key => recommended.has(key)))
				.flatMap(row => row[3].split(" ").slice(0, 3));
			if (picks.length) group(korean ? "추천" : "Suggested", picks);
		}
		for (const row of groups) {
			if (row.join(" ").toLowerCase().includes(query)) group(row[korean ? 0 : 1], row[3].split(" "));
		}
		if (!results.childElementCount) results.setText(korean ? "검색 결과가 없습니다. 다른 단어를 입력해 보세요." : "No matches. Try another word.");
		results.scrollTop = 0;
	};
	let mode = 0;
	let generation = 0;
	const settings = plugin.settings;
	const showIcons = (items: [string, SavedIcon][], local: boolean) => {
		results.empty();
		if (!items.length) results.setText(tr("표시할 아이콘이 없습니다.", "No matching icons."));
		for (const source of sources) {
			const matches = items.filter(([id]) => id.startsWith(source.prefix + ":"));
			if (!matches.length) continue;
			results.createEl("strong", { text: source.name + " · " + source.license });
			const grid = results.createDiv({ cls: "ati-grid ati-library" });
			for (const [id, icon] of matches) {
				const cell = grid.createDiv();
				const button = cell.createEl("button", { cls: "ati-pick" });
				button.title = id;
				button.setAttribute("aria-label", id);
				renderIcon(button, id, icon);
				button.onclick = () => {
					const saved = settings.savedIcons ??= {};
					saved[id] = { ...icon, lastUsed: Date.now(), favorite: saved[id]?.favorite ?? false };
					select(id);
					void plugin.saveSettings();
					modal.close();
				};
				if (local) {
					const star = cell.createEl("button", { text: icon.favorite ? "★" : "☆" });
					star.title = tr("즐겨찾기", "Favorite");
					star.onclick = () => {
						icon.favorite = !icon.favorite;
						plugin.scheduleSave(false);
						refresh();
					};
					const remove = cell.createEl("button", { text: "×" });
					remove.disabled = settings.noteIcon === id || settings.rules.some(rule => rule.icon === id) || !!icon.favorite;
					remove.title = remove.disabled ? tr("사용 중이거나 즐겨찾기에 등록됨", "In use or starred") : tr("보관함에서 제거", "Remove from library");
					remove.onclick = () => {
						if (settings.savedIcons && !remove.disabled) delete settings.savedIcons[id];
						plugin.scheduleSave(false);
						refresh();
					};
				}
			}
		}
	};
	const refresh = () => {
		generation++;
		panel.hidden = mode !== 2;
		search.inputEl.hidden = mode === 3;
		submit.disabled = false;
		results.empty();
		results.scrollTop = 0;
		const query = keyword(search.getValue() || "");
		if (mode === 0) draw(search.getValue() || "");
		if (mode === 1) {
			const items = Object.entries(settings.savedIcons ?? {}).filter(([id]) => id.includes(query));
			items.sort((a, b) => Number(!!b[1].favorite) - Number(!!a[1].favorite) || b[1].lastUsed - a[1].lastUsed);
			showIcons(items, true);
		}
		if (mode === 3) {
			results.createEl("p", { text: tr("Iconify 제공 · 아이콘을 단색 또는 컬러 SVG로 표시합니다.", "Via Iconify. Adapted for monochrome or color SVG display.") });
			for (const source of sources) {
				const item = results.createEl("details", { cls: "ati-license-item" });
				const summary = item.createEl("summary");
				summary.createSpan({ text: source.name });
				summary.createSpan({ cls: "ati-license-type", text: source.license });
				summary.createSpan({ cls: "ati-author", text: source.author });
				const link = item.createEl("a", { text: tr("라이선스 원문 보기 ↗", "View original license ↗") });
				link.href = source.url + (source.prefix === "fluent-emoji" ? "/blob/main/LICENSE" : "/blob/master/LICENSE");
				link.target = "_blank";
				link.rel = "noopener noreferrer";
				item.createDiv({ cls: "ati-license", text: source.text });
			}
		}
	};
	submit.onclick = async () => {
		const query = keyword(search.getValue() || "");
		if (mode !== 2 || submit.disabled || !query) return;
		const current = ++generation;
		submit.disabled = true;
		results.setText(tr("검색 중…", "Searching…"));
		try {
			const icons = await searchOnline(query, filter.value || "");
			if (current === generation) showIcons([...icons], false);
		} catch {
			if (current === generation) results.setText(tr("검색할 수 없습니다. 연결을 확인하거나 내 아이콘을 이용하세요.", "Search failed. Check your connection or use saved icons."));
		} finally {
			if (current === generation) submit.disabled = false;
		}
	};
	filter.onchange = refresh;
	search.inputEl.onkeydown = event => {
		if (mode === 2 && event.key === "Enter" && !event.isComposing) {
			event.preventDefault();
			submit.click();
		}
	};
	const buttons = [tr("이모지", "Emoji"), tr("내 아이콘", "Saved"), tr("온라인", "Online"), tr("라이선스", "Licenses")].map((text, index) => {
		const button = tabs.createEl("button", { text });
		button.setAttribute("aria-pressed", String(index === mode));
		button.onclick = () => {
			mode = index;
			buttons.forEach((item, i) => item.setAttribute("aria-pressed", String(i === mode)));
			search.setValue("");
			refresh();
		};
		return button;
	});
	search.onChange(refresh);
	refresh();
	modal.open();
	search.inputEl.focus();
}
