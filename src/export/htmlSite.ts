import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import type { AppState, Card } from "../model";
import { zipBlob, type ZipEntry } from "../backup/zipStream";
import { currentLocale, formatDateTime, t } from "../i18n";
import { loadAttachment } from "../lib/storage";
import { cardConnections, connectionGroups } from "../model/connections";
import { backdropFill, coverFill, fillBackground, fillTextColor } from "../model/fill";
import { listShade, readableTextColor } from "../model/labelColors";
import { priorityName } from "../card/PriorityPicker";
import { isImageAttachment } from "../card/previewKinds";
import { MarkdownText } from "../ui/MarkdownText";
import type { BoardScope, ExportGroup } from "./exportData";
import viewerCss from "./site/viewer.css?raw";
import viewerJs from "./site/viewer.js?raw";

/** What the viewer page shows: everything already rendered to text, HTML and CSS, so it needs no app code. */
export interface SiteData {
  title: string;
  background?: string;
  ink?: string;
  strings: Record<string, string>;
  labels: Record<string, { name: string; color: string; ink: string }>;
  lists: Array<{ id: string; name: string; background?: string; cards: string[] }>;
  cards: Record<string, SiteCard>;
}

export interface SiteCard {
  name: string;
  list: string;
  cover?: { background: string; ink?: string };
  labels: string[];
  members: string[];
  start?: string;
  due?: string;
  priority?: string;
  done: boolean;
  description: string;
  checklists: Array<{ name: string; items: Array<{ name: string; checked: boolean }> }>;
  attachments: Array<{ name: string; href?: string; image: boolean; note: string }>;
  comments: Array<{ author: string; date: string; html: string }>;
  links: Array<{ title: string; cards: Array<{ id?: string; name: string }> }>;
}

const dateTime = (value: string) => formatDateTime(value, { dateStyle: "medium", timeStyle: "short" });

/** A path inside the site for a stored file, safe on every file system and as a URL. */
function filePath(id: string, name: string) {
  const safe = name.replace(/[\\/:*?"<>|#%\u0000-\u001f]/g, "_").slice(0, 120) || "file";
  return `files/${id}/${safe}`;
}

const href = (path: string) => path.split("/").map(encodeURIComponent).join("/");

async function markdownHtml(text: string): Promise<string> {
  if (!text.trim()) return "";
  return renderToStaticMarkup(createElement(MarkdownText, { text }));
}

/**
 * The board as a static site in a ZIP: `index.html` shows the lists and cards and opens each card with its
 * description, checklists, attachments, comments and links, like the board in Kanbonk. With `withFiles` the stored
 * attachments and the background image are included under `files/`; without, attachments are listed by name only.
 * The page works opened from disk or from any web host.
 */
export async function buildHtmlSite(
  state: AppState,
  scope: BoardScope,
  groups: ExportGroup[],
  options: SiteOptions,
): Promise<Blob> {
  const { data, files } = await siteData(state, scope, groups, options);
  const page = new Blob([sitePage(data)], { type: "text/html;charset=utf-8" });
  return zipBlob([{ name: "index.html", data: page }, ...files]);
}

type SiteOptions = { title: string; withFiles: boolean; read?: (id: string) => Promise<Blob | undefined> };

/** The viewer's data and, with `withFiles`, the stored files it refers to. */
export async function siteData(
  state: AppState,
  scope: BoardScope,
  groups: ExportGroup[],
  options: SiteOptions,
): Promise<{ data: SiteData; files: ZipEntry[] }> {
  const read = options.read ?? loadAttachment;
  const files: ZipEntry[] = [];
  const included = new Map<string, string>();
  async function include(id: string, name: string): Promise<string | undefined> {
    if (!options.withFiles) return undefined;
    if (included.has(id)) return included.get(id);
    const blob = await read(id);
    if (!blob) return undefined;
    const path = filePath(id, name);
    files.push({ name: path, data: blob });
    included.set(id, href(path));
    return href(path);
  }

  const board = scope.board;
  const exported = new Set(groups.flatMap((group) => group.cards.map((card) => card.id)));
  const members = new Map((board.members ?? []).map((member) => [member.id, member.name]));
  const labels: SiteData["labels"] = {};
  for (const label of state.labels)
    if (label.boardId === board.id && !label.deleted) {
      const color = label.color || "#dfe1e6";
      labels[label.id] = { name: label.name, color, ink: readableTextColor(color) };
    }

  const backdrop = backdropFill(board);
  const backgroundUrl = backdrop.imageId ? await include(backdrop.imageId, "background") : undefined;

  async function siteCard(card: Card, listName: string): Promise<SiteCard> {
    const attachments: SiteCard["attachments"] = [];
    for (const attachment of card.attachments) {
      const local = attachment.status === "local" ? await include(attachment.id, attachment.name) : undefined;
      const web =
        attachment.status === "link" && /^https?:\/\//.test(attachment.sourceUrl ?? "")
          ? attachment.sourceUrl
          : undefined;
      attachments.push({
        name: attachment.name,
        href: local ?? web,
        image: Boolean(local) && isImageAttachment(attachment),
        note: attachment.addedAt ? t("card.addedOn", { date: dateTime(attachment.addedAt) }) : "",
      });
    }
    const fill = coverFill(card);
    const coverUrl = fill?.imageId
      ? await include(fill.imageId, card.attachments.find((item) => item.id === fill.imageId)?.name ?? "cover")
      : undefined;
    const coverBackground = fillBackground(fill, coverUrl, true);
    const groupsOf = cardConnections(state, card.id);
    return {
      name: card.name,
      list: listName,
      cover: coverBackground
        ? { background: coverBackground, ink: coverUrl ? "#ffffff" : fillTextColor(fill) }
        : undefined,
      labels: card.labelIds.filter((id) => labels[id]),
      members: (card.memberIds ?? []).map((id) => members.get(id) ?? "").filter(Boolean),
      start: card.startAt && dateTime(card.startAt),
      due: card.dueAt && dateTime(card.dueAt),
      priority: card.priority && priorityName(card.priority),
      done: Boolean(card.doneAt),
      description: await markdownHtml(card.description),
      checklists: card.checklists.map((checklist) => ({
        name: checklist.name,
        items: checklist.items.map((item) => ({ name: item.name, checked: item.checked })),
      })),
      attachments,
      comments: await Promise.all(
        card.comments
          .filter((comment) => !comment.deleted)
          .map(async (comment) => ({
            author: comment.author,
            date: dateTime(comment.createdAt),
            html: await markdownHtml(comment.text),
          })),
      ),
      links: connectionGroups
        .filter((group) => groupsOf[group].length > 0)
        .map((group) => ({
          title: t(`links.${group}`),
          cards: groupsOf[group].map(({ card: other }) => ({
            id: exported.has(other.id) ? other.id : undefined,
            name: other.name,
          })),
        })),
    };
  }

  const cards: SiteData["cards"] = {};
  for (const group of groups) for (const card of group.cards) cards[card.id] = await siteCard(card, group.list.name);
  const data: SiteData = {
    title: options.title,
    background: fillBackground(backdrop, backgroundUrl),
    ink: fillTextColor(backdrop),
    strings: {
      search: t("layout.searchCards"),
      close: t("common.close"),
      description: t("card.description"),
      labels: t("card.labels"),
      members: t("card.members"),
      startDate: t("card.startDate"),
      dueDate: t("card.dueDate"),
      priority: t("priority.title"),
      done: t("common.done"),
      attachments: t("card.attachments"),
      comments: t("board.comments"),
      links: t("card.links"),
      notIncluded: t("exporting.htmlFileNotIncluded"),
      exported: t("exporting.htmlExportedAt", { time: dateTime(new Date().toISOString()) }),
    },
    labels,
    lists: groups.map((group) => ({
      id: group.list.id,
      name: group.list.name,
      background: fillBackground({ color: listShade(group.list.color), gradient: group.list.gradient }),
      cards: group.cards.map((card) => card.id),
    })),
    cards,
  };
  return { data, files };
}

const escapeHtml = (text: string) =>
  text.replace(
    /[&<>"]/g,
    (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[character] ?? character,
  );

/** The viewer page with the board's data inside; `<` is escaped so no text can end the script element. */
export function sitePage(data: SiteData): string {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return `<!DOCTYPE html>
<html lang="${currentLocale()}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="generator" content="Kanbonk">
<title>${escapeHtml(data.title)}</title>
<style>${viewerCss}</style>
</head>
<body>
<script id="board-data" type="application/json">${json}</script>
<script>${viewerJs}</script>
</body>
</html>
`;
}
