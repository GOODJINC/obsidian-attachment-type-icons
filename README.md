# Attachment Type Icons

English · [한국어](https://github.com/GOODJINC/obsidian-attachment-type-icons/blob/main/README.ko.md)

**See what an attachment link opens before you click it.** In Reading view, a link named “Meeting notes” shows 📄 for a PDF or 📊 for a spreadsheet. Your Markdown, file names and link text stay unchanged.

![File type icons next to attachment links in Reading view](assets/attachment-type-icons-after.png)

## Get started

1. In Obsidian, open **Settings → Community plugins → Browse**. Search for **Attachment Type Icons**, then install and enable it.
2. Type `[[` in a note and select an attachment from your vault.
3. Switch to **Reading view**. Icons appear automatically.

| Link in your note | Reading view |
| --- | --- |
| `[[Report.pdf\|Meeting notes]]` | 📄 Meeting notes |
| `[[Trip.jpg\|Jeju Island]]` | 🖼️ Jeju Island |
| `[[Budget.xlsx\|Monthly budget]]` | 📊 Monthly budget |

Images, documents, spreadsheets, audio, video and archives are enabled by default.

**Missing an icon?** Embeds such as `![[Trip.jpg]]` display the file itself and skip the icon. Remove the leading `!` to show a link instead.

## Customize your icons

Open **Settings → Attachment Type Icons**.

- **Display** lets you preview icon position, size and spacing.
- **File types** lets you expand a type to change its icon or extensions. Choose **Add file type** to create your own.
- **Note links** lets you show 📝 next to links to Markdown notes.

Want a different icon for books? Create a 📚 Ebooks type with the extension `pdf` and folder `Books`. Only PDFs in that folder and its subfolders get 📚. Folder-specific rules take priority. Within each group, the first matching rule wins.

## Find an icon

Open **Find icon** to pick an emoji or search **Online**. Icons you choose online are available offline in **Saved**.

Online searches send the query and icon requests to Iconify. The plugin does not automatically send note contents or vault paths. Open **Licenses** for each collection’s terms.

<details>
<summary>Manual installation and updates (Obsidian 1.8.7 or later)</summary>

Download `main.js`, `manifest.json` and `styles.css` from the [latest release](https://github.com/GOODJINC/obsidian-attachment-type-icons/releases/latest). Place them in `.obsidian/plugins/attachment-type-icons/` inside your vault. Restart Obsidian and enable the plugin. Keep `data.json` when updating to preserve settings and saved icons.

</details>
