const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

class MarkdownView {}
const notices = [];
const obsidian = {
  Plugin: class {}, PluginSettingTab: class {}, AbstractInputSuggest: class {},
  MarkdownView, getLanguage: () => "en",
  Notice: class { constructor(message) { notices.push(message); } }
};
const document = { querySelectorAll: () => [] };
const bundle = { exports: {} };
vm.runInNewContext(fs.readFileSync("main.js", "utf8"), {
  structuredClone, activeDocument: document, DOMParser: require("linkedom").DOMParser, document, module: bundle, require: () => obsidian, window: { setTimeout, clearTimeout }, console
});
async function setup(data) {
  const plugin = new bundle.exports.default();
  const writes = [];
  const view = new MarkdownView();
  view.contentEl = { querySelectorAll: () => [] };
  plugin.app = {
    workspace: { getLeavesOfType: () => [{ view }], onLayoutReady: cb => cb() },
    metadataCache: { getFirstLinkpathDest: target =>
      target === "short" ? { path: "Books/a.pdf", extension: "pdf" } : null }
  };
  plugin.loadData = async () => data instanceof Error ? Promise.reject(data) : structuredClone(data);
  plugin.saveData = async value => writes.push(structuredClone(value));
  plugin.addSettingTab = tab => plugin.tab = tab;
  plugin.registerMarkdownPostProcessor = cb => plugin.render = cb;
  await plugin.onload();
  return { plugin, writes, view };
}
const rule = (id, icon, folders = [], enabled = true) => ({
  id, icon, folders, enabled, extensions: ["PDF"], name: id, description: "", custom: true
});
test("folder priority, order, disabled rules, resolved paths and aliases", async () => {
  const data = { rules: [rule("general","G"), rule("off","X",["Books"],false),
    rule("first","A",["/Books/"]), rule("second","B",["Books/Sub"])],
    showNoteLinks: true, noteIcon: "N", iconPosition: "after" };
  const { plugin, writes } = await setup(data);
  for (const [target, expected] of Object.entries({
    "books/Sub/a.PDF#page=3":"A", "Books2/a.pdf?x":"G", short:"A",
    "a.md":"N", note:"N", "a.xyz":null
  })) assert.equal(plugin.iconForTarget(target, ""), expected);
  assert.deepEqual(structuredClone(plugin.settings), data);
  assert.equal(writes.length, 0);
});
test("default types and hidden notes", async () => {
  const { plugin } = await setup(null);
  for (const [ext, icon] of Object.entries({ JPG:"🖼️",pdf:"📄",csv:"📊",wav:"🔊",mov:"🎬",zip:"📦",md:null }))
    assert.equal(plugin.iconForTarget("a."+ext,""),icon);
});
test("rapid typing saves once, names skip redraw, closing flushes immediately", async () => {
  const { plugin, writes } = await setup(null);
  let redraws = 0;
  plugin.refreshVisibleIcons = () => redraws++;
  for (const name of ["A","AB","ABC"]) {
    plugin.settings.rules[0].name = name;
    plugin.scheduleSave(false);
  }
  assert.equal(writes.length, 0);
  await new Promise(resolve => setTimeout(resolve, 420));
  assert.equal(writes.length, 1);
  assert.equal(writes[0].rules[0].name, "ABC");
  assert.equal(redraws, 0);
  plugin.settings.rules[0].extensions = ["new"];
  plugin.scheduleSave();
  plugin.scheduleSave(false);
  plugin.tab.hide();
  await Promise.resolve();
  await plugin.flushSettings();
  assert.equal(writes.length, 2);
  assert.equal(redraws, 1);
  assert.equal(plugin.iconForTarget("a.new",""), "🖼️");
  assert.equal(plugin.iconForTarget("a.jpg",""), null);
});
test("damaged settings retain valid rules without overwriting original", async () => {
  for (const data of [{ rules: {} }, { rules: [null, rule("ok","Y")] },
    { rules: [rule("bad","X",[1]),rule("ok","Y")] }, {rules: [rule("ok","Y")],noteIcon:3}]) {
    const { plugin, writes } = await setup(data);
    assert.equal(plugin.readOnly, true);
    assert.equal(plugin.iconForTarget("a.pdf",""), Array.isArray(data.rules) ? "Y" : "📄");
    await plugin.saveSettings();
    assert.equal(writes.length, 0);
  }
});
test("older settings get missing defaults, disabled and empty lists survive", async () => {
  const { plugin } = await setup({rules:[{id:"images",enabled:false},{id:"documents",extensions:[]}]});
  assert.equal(plugin.readOnly,false);
  assert.equal(plugin.iconForTarget("a.jpg",""),null);
  assert.equal(plugin.iconForTarget("a.pdf",""),null);
  assert.equal(plugin.settings.iconPosition,"before");
});
test("alias, embed exclusion, duplicate prevention, position and unload", async () => {
  for (const iconPosition of ["before","after"]) {
    const { plugin, view, writes } = await setup({iconPosition});
    const children = ["사진"];
    const link = {
      dataset: { href:"a.jpg" }, closest: () => null,
      querySelector: () => children.find(x => x.text),
      createSpan: ({text}) => {
        const span = {text, remove: () => children.splice(children.indexOf(span),1)};
        children.push(span);
        return span;
      },
      append: el => { el.remove(); children.push(el); },
      prepend: el => { el.remove(); children.unshift(el); }
    };
    view.contentEl.ownerDocument = view.contentEl;
    view.contentEl.querySelectorAll = selector => selector.startsWith("a.")
      ? [link, {closest: () => true}] : children.filter(x => x.text);
    for (let i=0; i<2; i++) plugin.render(view.contentEl,{sourcePath:"a.md"});
    assert.equal(children.map(x => x.text || x).join(""),iconPosition === "before" ? "🖼️사진":"사진🖼️");
    plugin.scheduleSave();
    plugin.onunload();
    await plugin.flushSettings();
    assert.deepEqual(children,["사진"]);
    assert.equal(writes.length,1);
  }
});
test("queued saves preserve order and snapshots", async () => {
  const {plugin} = await setup(null);
  const values = [];
  let release;
  plugin.saveData = async data => {
    if (!values.length) await new Promise(resolve => release = resolve);
    values.push(data.noteIcon);
  };
  const first = plugin.saveSettings();
  await Promise.resolve();
  plugin.settings.noteIcon = "N";
  const second = plugin.saveSettings();
  release();
  await Promise.all([first,second]);
  assert.deepEqual(values,["📝","N"]);
});
test("unreadable settings start safely and block writes", async () => {
  const {plugin,writes} = await setup(new Error("invalid JSON"));
  assert.equal(plugin.readOnly,true);
  assert.equal(plugin.iconForTarget("a.jpg",""),"🖼️");
  await plugin.saveSettings();
  assert.equal(writes.length,0);
});
// Exercise the production settings tab against a DOM with Obsidian's controls stubbed.
const { parseHTML } = require("linkedom");
const { document: ui, HTMLElement } = parseHTML("<html><body></body></html>");
Object.assign(HTMLElement.prototype, {
  empty() { this.replaceChildren(); },
  setText(text) { this.textContent = text; },
  createEl(tag, options = {}) {
    const el = ui.createElement(tag);
    el.textContent = options.text || "";
    el.className = options.cls || "";
    this.append(el);
    return el;
  },
  createDiv(options) { return this.createEl("div", options); },
  createSpan(options) { return this.createEl("span", options); }
});
class Control {
  constructor(parent, tag = "input") { this.inputEl = parent.createEl(tag); }
  setValue(value) { this.inputEl.value = value; return this; }
  getValue() { return this.inputEl.value; }
  setPlaceholder(value) { this.inputEl.placeholder = value; return this; }
  onChange(fn) { this.inputEl.oninput = () => fn(this.getValue()); return this; }
  setButtonText(text) { this.inputEl.textContent = text; return this; }
  setTooltip(title) { this.inputEl.title = title; return this; }
  setIcon(icon) { this.inputEl.className = icon; return this; }
  setDisabled(value) { this.inputEl.disabled = value; return this; }
  onClick(fn) { this.inputEl.onclick = fn; return this; }
  setClass(cls) { this.inputEl.classList.add(cls); return this; }
  setCta() { return this; }
  addOption() { return this; }
}
class Setting {
  constructor(parent) { this.settingEl = this.el = parent.createDiv({cls:"setting-item"}); }
  setClass(cls) { this.el.classList.add(cls); return this; }
  setName(text) { this.el.createSpan({text}); return this; }
  setDesc() { return this; }
  setHeading() { return this; }
  addButton(fn) { fn(new Control(this.el,"button")); return this; }
  addExtraButton(fn) { return this.addButton(fn); }
  addText(fn) { fn(new Control(this.el)); return this; }
  addToggle(fn) {
    const toggle = new Control(this.el);
    toggle.getValue = () => toggle.inputEl.value === "true";
    fn(toggle);
    return this;
  }
  addDropdown(fn) { return this.addText(fn); }
}
Object.assign(obsidian, { Setting, TextComponent: Control, Modal: class {
  titleEl = ui.createElement("h1");
  contentEl = ui.createElement("dialog");
  open() { ui.body.append(this.contentEl); }
  close() { this.contentEl.remove(); }
}});
async function show(data) {
  const result = await setup(data);
  const tab = result.plugin.tab;
  tab.app = result.plugin.app;
  ui.body.empty();
  tab.containerEl = ui.body.createDiv();
  tab.display();
  return result;
}
function enter(el, value) {
  el.value = value;
  el.oninput();
}
const find = selector => ui.querySelector(selector);
test("settings UI previews position, size, spacing and icon, persists preferences", async () => {
  const {plugin,writes} = await show(null);
  const inputs = ui.querySelectorAll("input");
  enter(inputs[0],"after");
  enter(inputs[1],"large");
  enter(inputs[2],"wide");
  enter(find(".is-icon input"),"★");
  const icon = find(".ati-preview .attachment-type-icons-icon");
  assert.equal(icon.parentNode.textContent,"Images★");
  assert.ok(icon.matches(".is-after.ati-size-large.ati-gap-wide"));
  await plugin.flushSettings();
  const reload = await show(writes[0]);
  assert.equal(reload.plugin.iconForTarget("photo.jpg",""),"★");
  assert.ok(find(".ati-preview .is-after.ati-size-large.ati-gap-wide"));
});
test("folder chips keep commas, prevent duplicate paths and allow individual removal", async () => {
  const { plugin,writes } = await show({rules:[rule("books","B",["Old"]),rule("default","G")]});
  const input = find(".ati-entry input");
  for (const path of ["/Photos, Videos/","photos, videos"]) {
    input.value = path;
    find(".ati-entry button").click();
  }
  find(".ati-chips button").click();
  await plugin.flushSettings();
  assert.deepEqual(writes[0].rules[0].folders, ["Photos, Videos"]);
  assert.equal(plugin.iconForTarget("Photos, Videos/a.pdf",""),"B");
  assert.equal(plugin.iconForTarget("Old/a.pdf",""),"G");
});
test("priority hints follow overlap, active state and ordering", async () => {
  const {plugin} = await show({rules:[rule("general","G"),rule("books","B",["Books"]),
    rule("other","X",["Books2"]),rule("nested","S",["Books/Sub"]),rule("off","Z",[],false)]});
  const hints = () => Array.from(ui.querySelectorAll(".ati-hint"),el => el.textContent);
  assert.match(hints()[0],/books/);
  assert.equal(hints()[2],"");
  assert.match(hints()[3],/books/);
  assert.equal(hints()[4],"");
  enter(ui.querySelectorAll(".is-extensions input")[1],"epub");
  assert.equal(hints()[3],"");
  await plugin.flushSettings();
});
test("reset and delete require confirmation and preserve neighboring settings", async () => {
  const custom = rule("custom","B",["Books"]);
  const {plugin,writes} = await show({rules:[custom,{id:"images",name:"Mine",enabled:false,icon:"!",folders:["Test"]}]});
  find(".ati-reset").click();
  find("dialog button").click();
  assert.equal(plugin.settings.rules[1].icon,"!");
  find(".ati-reset").click();
  find("dialog button:last-child").click();
  assert.equal(plugin.settings.rules[1].icon,"🖼️");
  assert.equal(plugin.settings.rules[1].enabled,true);
  assert.equal(plugin.settings.rules[1].folders.length,0);
  assert.deepEqual(structuredClone(plugin.settings.rules[0]),custom);
  find(".ati-delete").click();
  find("dialog button").click();
  assert.equal(plugin.settings.rules.length,2);
  find(".ati-delete").click();
  find("dialog button:last-child").click();
  await plugin.flushSettings();
  assert.equal(writes.at(-1).rules.length,1);
  assert.equal(writes.at(-1).rules[0].id,"images");
});
test("expanded rows follow reordering and older settings round trip without changes", async () => {
  const data = {rules:[rule("a","A"),rule("b","B")],noteIcon:"N",showNoteLinks:true,iconPosition:"before"};
  const {plugin,writes} = await show(data);
  await plugin.saveSettings();
  assert.deepEqual(writes[0],data);
  const details = find(".ati-title");
  details.click();
  assert.equal(find(".ati-body").hidden,false);
  find(".arrow-down").click();
  assert.equal(ui.querySelectorAll(".ati-body")[1].hidden,false);
  await plugin.flushSettings();
  assert.equal(plugin.iconForTarget("a.pdf",""),"B");
});
test("sections start with help, collapsed controls are independent, descriptions persist", async () => {
  const {plugin,writes} = await show(null);
  assert.equal(ui.querySelectorAll(".ati-heading + .ati-box > .ati-help:first-child").length,3);
  assert.ok(find(".ati-body").hidden);
  assert.ok(find(".ati-body .ati-reset"));
  assert.ok(find(".ati-head .arrow-down"));
  enter(find(".ati-head input"),false);
  assert.ok(find(".ati-body").hidden);
  assert.equal(plugin.settings.rules[0].enabled,false);
  find(".ati-title").click();
  enter(find(".is-description input"),"공사 현장 사진");
  await plugin.flushSettings();
  await show(writes[0]);
  assert.equal(find(".is-description input").value,"공사 현장 사진");
});
test("offline suggestions, Korean and extension search, selection and persistence", async () => {
  const {plugin,writes} = await show(null);
  find(".ati-title").click();
  find(".is-icon button").click();
  assert.equal(find(".ati-results strong").textContent,"Suggested");
  enter(find(".ati-search"),".PDF");
  assert.equal(find(".ati-grid button").textContent,"📄");
  enter(find(".ati-search"),"음악");
  find(".ati-grid button").click();
  assert.equal(find(".is-icon input").value,"🔊");
  assert.equal(find(".ati-preview .attachment-type-icons-icon").textContent,"🔊");
  await plugin.flushSettings();
  assert.equal(writes[0].rules[0].icon,"🔊");
});

function openLibrary(index) {
  find(".ati-title").click();
  find(".is-icon button").click();
  ui.querySelectorAll("dialog .ati-tabs:first-child button")[index].click();
}
async function runSearch(word) {
  enter(find(".ati-search"),word);
  await find(".ati-online button").onclick();
}
test("explicit search, strict license and prefix filtering, offline restart and reuse", async () => {
  const calls = [];
  obsidian.requestUrl = async ({url}) => {
    calls.push(url);
    if (url.includes("/search?")) return {status:200,json:{
      icons:["tabler:photo","tabler:unsafe","unknown:picture","material-symbols:photo"],
      collections:{tabler:{license:{spdx:"MIT"}},unknown:{license:{spdx:"MIT"}},"material-symbols":{license:{spdx:"CC-BY-4.0"}}}
    }};
    return {status:200,json:{prefix:"tabler",width:24,height:24,icons:{
      photo:{body:'<path fill="currentColor" d="M2 2h20v20H2z"/>'},
      unsafe:{body:'<path onclick="alert(1)" d="M0 0"/>'}
    }}};
  };
  const {plugin,writes} = await show(null);
  openLibrary(2);
  assert.equal(calls.length,0);
  await runSearch("사진");
  assert.ok(calls.some(url => url.includes("query=photo&prefixes=tabler&")));
  assert.ok(calls.some(url => url.includes("query=photo&prefixes=material-symbols&")));
  assert.equal(calls.length,4);
  assert.equal(ui.querySelectorAll(".ati-pick").length,1);
  assert.equal(writes.length,0);
  find(".ati-pick").click();
  await plugin.flushSettings();
  assert.deepEqual(Object.keys(writes[0].savedIcons),["tabler:photo"]);
  obsidian.requestUrl = async () => { calls.push("offline"); throw Error("offline"); };
  const reload = await show(writes[0]);
  const note = ui.body.createDiv();
  const link = note.createEl("a",{cls:"internal-link",text:"사진"});
  link.dataset.href = "sample.jpg";
  reload.plugin.render(note,{sourcePath:"note.md"});
  assert.equal(link.querySelector("svg path").getAttribute("d"),"M2 2h20v20H2z");
  assert.equal(link.textContent,"사진");
  openLibrary(1);
  assert.ok(find(".ati-pick svg"));
  assert.ok(find(".ati-library button:last-child").disabled);
  assert.equal(calls.length,4);
  ui.querySelectorAll("dialog .ati-tabs:first-child button")[2].click();
  await runSearch("photo");
  assert.match(find(".ati-results").textContent,/failed/);
  assert.ok(link.querySelector("svg"));
});
test("invalid cached SVG and unapproved collections are rejected without writes", async () => {
  for (const [id,body] of [["tabler:photo",'<image href="https://example.com"/>'],["bad:sample",'<path d="M0 0"/>']]) {
    const {plugin,writes} = await setup({savedIcons:{[id]:{body,license:"MIT",lastUsed:0}}});
    assert.equal(plugin.readOnly,true);
    assert.equal(writes.length,0);
  }
});
if (process.env.ATI_LIVE === "1") test("live Iconify PDF from both approved sets; offline reload", async () => {
  const {execFileSync} = require("node:child_process");
  obsidian.requestUrl = async ({url}) => {
    assert.equal(new URL(url).origin,"https://api.iconify.design");
    return {status:200,json:JSON.parse(execFileSync("curl.exe",["-fsSL","--max-time","15",url],{encoding:"utf8"}))};
  };
  const {plugin,writes} = await show(null);
  openLibrary(2);
  await runSearch("person");
  const tabler = () => Array.from(ui.querySelectorAll('.ati-pick[title^="tabler:"]'), b => b.title).sort();
  const combined = tabler();
  assert.equal(combined.length,3);
  assert.ok(find('.ati-pick[title^="material-symbols:"]'));
  assert.ok(find('.ati-pick[title^="fluent-emoji:"]'));
  assert.ok(ui.querySelectorAll(".ati-pick").length <= 48);
  ui.querySelectorAll(".ati-online option")[1].selected = true;
  await runSearch("person");
  assert.deepEqual(tabler(),combined);
  console.log("person",combined);
  ui.querySelectorAll(".ati-online option")[0].selected = true;
  await runSearch("pdf");
  const titles = Array.from(ui.querySelectorAll(".ati-pick"),button=>button.title);
  console.log(titles);
  assert.ok(titles.includes("tabler:file-type-pdf"));
  assert.ok(titles.includes("material-symbols:picture-as-pdf"));
  find('[title="material-symbols:picture-as-pdf"]').click();
  await plugin.flushSettings();
  const live = obsidian.requestUrl;
  obsidian.requestUrl = () => assert.fail("unexpected network");
  await show(writes[0]);
  assert.ok(find(".ati-preview svg path"));
  obsidian.requestUrl = live;
  const color = await show(null);
  openLibrary(2);
  ui.querySelectorAll(".ati-online option")[3].selected = true;
  await runSearch("폴더");
  const folder = find('[title="fluent-emoji:file-folder"] img');
  assert.ok(folder);
  assert.match(decodeURIComponent(folder.src), /linearGradient/);
  folder.parentNode.click();
  await color.plugin.flushSettings();
  obsidian.requestUrl = () => assert.fail("unexpected network");
  await show(color.writes[0]);
  assert.equal(find(".ati-preview img").src,folder.src);
  obsidian.requestUrl = live;
  openLibrary(2);
  await runSearch("카메라");
  assert.ok(find('[title="fluent-emoji:camera"] img'));
});
test("favorite protects unused icons, removal persists, license texts are available offline", async () => {
  const {plugin,writes} = await show({savedIcons:{"tabler:test":{
    body:'<path d="M0 0h1v1z"/>', license:"MIT", lastUsed:1
  }}});
  openLibrary(1);
  const star = () => find(".ati-library button:nth-child(2)");
  const remove = () => find(".ati-library button:last-child");
  star().click();
  assert.equal(remove().disabled,true);
  await plugin.flushSettings();
  assert.equal(writes[0].savedIcons["tabler:test"].favorite,true);
  star().click();
  assert.equal(remove().disabled,false);
  remove().click();
  await plugin.flushSettings();
  assert.equal(Object.keys(writes.at(-1).savedIcons).length,0);
  ui.querySelectorAll("dialog .ati-tabs:first-child button")[3].click();
  assert.match(find(".ati-results").textContent,/Paweł Kuna/);
  assert.match(find(".ati-results").textContent,/Apache License/);
});
test("licenses start collapsed with offline text and original links", async () => {
  await show(null);
  openLibrary(3);
  const rows = ui.querySelectorAll("details.ati-license-item");
  assert.equal(rows.length,3);
  for (const row of rows) {
    assert.equal(row.hasAttribute("open"),false);
    assert.ok(row.querySelector("summary .ati-author").textContent);
    assert.match(row.querySelector("summary .ati-license-type").textContent,/^(MIT|Apache-2.0)$/);
    assert.match(row.querySelector("a").href,/^https:\/\/github.com\/.+\/blob\/(main|master)\/LICENSE$/);
    assert.ok(row.querySelector(".ati-license").textContent.length > 900);
  }
});
test("modern searchable sections preserve legacy controls and update after sorting", async () => {
  const { plugin, writes } = await show(null);
  const tab = plugin.tab;
  const boxes = () => Array.from(ui.querySelectorAll(".ati-box"), box => box.innerHTML);
  const before = boxes();
  tab.containerEl.empty();
  const defs = tab.getSettingDefinitions();
  assert.equal(defs.length,3);
  assert.ok(defs[0].aliases.includes("Icon size"));
  for (const def of defs) def.render(new Setting(tab.containerEl));
  assert.deepEqual(boxes(),before);
  assert.equal(writes.length,0);
  assert.equal(ui.querySelectorAll(".ati-host.ati-spaced").length,2);
  find(".ati-title").click();
  assert.equal(find(".ati-rule").dataset.expanded,"true");
  find(".arrow-down").click();
  assert.equal(ui.querySelectorAll(".ati-rule")[1].dataset.expanded,"true");
  await plugin.flushSettings();
  assert.equal(writes[0].rules[1].id,"images");
  Control.prototype.setDestructive = function() { return this.setClass("modern-destructive"); };
  try {
    find(".ati-reset").click();
    assert.ok(find("dialog .modern-destructive"));
    find("dialog button").click();
  } finally { delete Control.prototype.setDestructive; }
});
test("malformed API responses do not write settings or crash the picker", async () => {
  const {writes} = await show(null);
  obsidian.requestUrl = async () => ({status:200,json:{icons:[{},null,9,"tabler:photo"],collections:{tabler:null}}});
  openLibrary(2);
  await runSearch("photo");
  assert.equal(find(".ati-pick"),null);
  assert.equal(writes.length,0);
});
