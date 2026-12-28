#!/usr/bin/env node
// Applies an incoming changelog payload (fired by the bot's
// utils/siteChangelogDispatcher.js as a `repository_dispatch` event) to
// docs/changelog/index.md, following docs/changelog/template.md.
//
// The page is for Preem Edition only: the latest release is shown in full, and
// the one it replaces drops into the "Previous versions" list below it as a
// card that opens a popup. Payloads for other collections are ignored.
//
// Invoked by .github/workflows/changelog-dispatch.yml with the payload
// JSON in the CHANGELOG_PAYLOAD env var.
//
// Payload fields: collection_slug, version, game_version, date, author,
// source_channel (the last two aren't shown), added_items, updated_items, removed_items (each a
// pre-built Markdown bullet list, or "" if that category is empty).

const fs = require("fs");
const path = require("path");

const INDEX_PATH = path.join(__dirname, "..", "docs", "changelog", "index.md");
const COLLECTION = "buqwx3"; // Preem Edition
const THUMBNAIL = "preem_edition.webp";
// An outline written in the Admin Panel, waiting for the next release.
const HIGHLIGHTS_PATH = path.join(__dirname, "changelog-highlights.json");
// A write-up marked ready in the Admin Panel for a particular revision.
const NEXT_PATH = path.join(__dirname, "changelog-next.json");

const START = `<!-- CHANGELOG:CURRENT:ENTRY:${COLLECTION}:START -->`;
const END = `<!-- CHANGELOG:CURRENT:ENTRY:${COLLECTION}:END -->`;
const PREVIOUS = `<!-- CHANGELOG:ARCHIVE:${COLLECTION}:PREPEND_HERE -->`;

function readPayload() {
  const raw = process.env.CHANGELOG_PAYLOAD;
  if (!raw) {
    throw new Error("CHANGELOG_PAYLOAD env var is empty");
  }
  return JSON.parse(raw);
}

function slugify(str) {
  const slug = String(str)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
  return slug || "entry";
}

function entryMarkers(slug) {
  return {
    start: `<!-- CHANGELOG:CURRENT:ENTRY:${slug}:START -->`,
    end: `<!-- CHANGELOG:CURRENT:ENTRY:${slug}:END -->`
  };
}

function archivePrependMarker(slug) {
  return `<!-- CHANGELOG:ARCHIVE:${slug}:PREPEND_HERE -->`;
}

function buildChipsHtml(payload) {
  const chips = [];
  if (payload.added_items) chips.push('<span class="pt-chip pt-chip--added">Added</span>');
  if (payload.updated_items) chips.push('<span class="pt-chip pt-chip--updated">Updated</span>');
  if (payload.removed_items) chips.push('<span class="pt-chip pt-chip--removed">Removed</span>');
  return chips.join("\n");
}

// Headings get an attr_list class so Added/Removed can be colour-coded —
// see docs/stylesheets/changelog.css. "Updated" needs no class: h3s are
// already yellow site-wide.
function buildSection(heading, items, headingClass) {
  if (!items) return "";
  const headingLine = headingClass ? `### ${heading} {: .${headingClass} }` : `### ${heading}`;
  return `${headingLine}\n\n${items}\n\n`;
}

const escapeHtml = (text) => String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// "Preem Edition-36" is revision 36.
const revisionOf = (version) => (/-(\d+)\s*$/.exec(version) || [])[1];

// How many mods that revision holds, from Nexus. The entry still goes up
// without the figure if Nexus can't say.
async function modCount(revision) {
  if (!revision) return null;
  const query = `{ collectionRevision(slug: "${COLLECTION}", domainName: "cyberpunk2077", revision: ${revision}, viewAdultContent: true) { modCount } }`;
  try {
    const res = await fetch("https://api.nexusmods.com/v2/graphql", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query }),
      signal: AbortSignal.timeout(15000)
    });
    return (await res.json()).data.collectionRevision.modCount || null;
  } catch (e) {
    console.log(`No mod count for revision ${revision}: ${e.message}`);
    return null;
  }
}

// Discord's way of writing, turned into the site's. Anything that only means
// something inside Discord is dropped, as is everything under a "---" line.
function fromDiscord(text) {
  const out = [];
  let last = "";
  for (const raw of String(text).replace(/\r\n/g, "\n").split("\n")) {
    if (/^\s*-{3,}\s*$/.test(raw)) break;
    let line = raw
      .replace(/<a?:\w+:\d+>|<[#@][!&]?\d+>|@everyone|@here/g, "")
      .replace(/<t:(\d+)(?::\w)?>/g, (m, at) => new Date(at * 1000).toISOString().slice(0, 10));
    line = escapeHtml(line).replace(/^&gt;/, ">").replace(/\*\*\s*(.+?)\s*\*\*/g, "**$1**").trim();
    if (!line || /^([-*•]|#+)$/.test(line)) continue;
    const title = /^\*\*([^*]+)\*\*$/.exec(line);
    const kind = title || /^#{1,3} /.test(line) ? "title" : /^[-*•] /.test(line) ? "item" : "words";
    if (title) line = `#### ${title[1].replace(/[\s:-]+$/, "")}`;
    else if (kind === "title") line = `#### ${line.replace(/^#+ /, "")}`;
    else if (kind === "item") line = `- ${line.slice(2).trim()}`;
    // List items sit together; everything else is its own block.
    if (out.length && !(kind === "item" && last === "item")) out.push("");
    out.push(line);
    last = kind;
  }
  return out.join("\n");
}

// The waiting outline, if this release is the one it was waiting for.
function dueOutline(payload) {
  let waiting;
  try {
    waiting = JSON.parse(fs.readFileSync(HIGHLIGHTS_PATH, "utf8"));
  } catch {
    return null;
  }
  if (!waiting?.text) return null;
  if (waiting.version && Number(payload.game_version) < Number(waiting.version)) return null;
  const heading = fromDiscord(waiting.heading || "").replace(/^#+ /, "");
  const body = fromDiscord(waiting.text);
  return { id: waiting.noticeId, markdown: [heading ? `### ${heading}` : "", body].filter(Boolean).join("\n\n") };
}

// The ready write-up, if this release has reached the revision it is for.
function dueNext(payload) {
  let waiting;
  try {
    waiting = JSON.parse(fs.readFileSync(NEXT_PATH, "utf8"));
  } catch {
    return null;
  }
  if (!waiting?.markdown || !(Number(revisionOf(payload.version)) >= waiting.revision)) return null;
  return { id: waiting.id, markdown: waiting.markdown };
}

// Stands in until the release is written up from the Admin Panel.
function placeholder(payload) {
  const revision = revisionOf(payload.version);
  return { markdown: `### 🔥 Preem Edition${revision ? `: Revision ${revision}` : ""} 🔥\n\n*To be finalized.*` };
}

// The coloured line under the chips.
function buildMeta(payload, mods) {
  const revision = revisionOf(payload.version);
  return `<p class="pt-changelog-meta">` + [
    `Game Version <b class="pt-meta-game">${escapeHtml(payload.game_version)}</b>`,
    revision ? `Revision <b class="pt-meta-rev">${revision}</b>` : "",
    mods ? `Mods <b class="pt-meta-mods">${mods.toLocaleString("en-GB")}</b>` : "",
    `Released: <b class="pt-meta-date">${escapeHtml(payload.date)}</b>`
  ].filter(Boolean).join(" · ") + `</p>`;
}

function buildModalBody(payload, mods, outline) {
  let body = `## Preem Edition\n\n`;
  body += `${buildChipsHtml(payload)}\n\n`;
  body += `${buildMeta(payload, mods)}\n\n`;
  if (outline) {
    body += `<div class="pt-changelog-outline" markdown="1">\n\n${outline.markdown}\n\n</div>\n\n`;
  }
  const lists =
    buildSection("Added", payload.added_items, "pt-changelog-h-added") +
    buildSection("Updated", payload.updated_items, null) +
    buildSection("Removed", payload.removed_items, "pt-changelog-h-removed");
  // Under a written outline the mod lists are folded away until asked for.
  body += outline && lists
    ? `<details class="pt-changelog-full-list" markdown="1">\n<summary>Full mod changes</summary>\n\n${lists}</details>`
    : lists;
  return body.trim();
}

// The latest release, shown on the page itself. The date line is what the
// site header and the Admin Panel read the game version from.
function buildCurrent(payload, mods, outline) {
  const [heading, ...rest] = buildModalBody(payload, mods, outline).split("\n");
  return [
    `<div class="pt-changelog-current" markdown="1">`,
    ``,
    heading,
    ``,
    `<p class="pt-changelog-card-date">${payload.date} · CP2077 ${payload.game_version}</p>`,
    ``,
    rest.join("\n").trim(),
    ``,
    `</div>`
  ].join("\n");
}

// Turns the release on the page into a card and popup for the previous list.
function toCard(block, taken) {
  const revision = /class="pt-meta-rev">(\d+)</.exec(block);
  const date = /<p class="pt-changelog-card-date">([^<]+)<\/p>\n*/.exec(block);
  if (!revision || !date) throw new Error("The current release in changelog/index.md isn't in the expected shape");
  const version = `Preem Edition-${revision[1]}`;
  const inner = block
    .slice(block.indexOf('markdown="1">') + 'markdown="1">'.length, block.lastIndexOf("</div>"))
    .replace(date[0], "")
    .trim();
  const chips = inner.split("\n").filter((l) => l.startsWith('<span class="pt-chip ')).join("\n");

  // A version posted twice must not end up with two popups sharing an id.
  let id = `changelog-${slugify(version)}`;
  for (let n = 2; taken.includes(`id="${id}"`); n += 1) id = `changelog-${slugify(version)}-${n}`;

  return [
    `<button type="button" class="pt-changelog-card" data-pt-changelog-open="${id}">`,
    `<img class="pt-changelog-card-thumb" src="assets/${THUMBNAIL}" alt="">`,
    `<span class="pt-changelog-card-body">`,
    `<span class="pt-changelog-card-version">${version}</span>`,
    `<span class="pt-changelog-card-date">${date[1]}</span>`,
    `<span class="pt-changelog-card-chips">${chips}</span>`,
    `</span>`,
    `</button>`,
    ``,
    `<dialog class="pt-changelog-modal" id="${id}" markdown="1">`,
    `<div class="pt-changelog-modal-inner" markdown="1">`,
    ``,
    `<button type="button" class="pt-changelog-modal-close" data-pt-changelog-close aria-label="Close changelog">×</button>`,
    ``,
    inner,
    ``,
    `</div>`,
    `</dialog>`
  ].join("\n");
}

async function main() {
  const payload = readPayload();
  if (!payload.collection_slug) throw new Error("Payload is missing collection_slug");
  if (payload.collection_slug !== COLLECTION) {
    console.log(`Ignoring "${payload.collection_slug}": the Changelog page is for Preem Edition only.`);
    return;
  }

  let content = fs.readFileSync(INDEX_PATH, "utf8").replace(/\r\n/g, "\n");
  const start = content.indexOf(START);
  const end = content.indexOf(END);
  if (start === -1 || end === -1 || !content.includes(PREVIOUS)) {
    throw new Error("Could not find the CHANGELOG markers in changelog/index.md");
  }

  const old = toCard(content.slice(start + START.length, end).trim(), content);
  // The ready write-up wins over an outline from a Discord notice.
  const next = dueNext(payload);
  const outline = dueOutline(payload);
  const mods = await modCount(revisionOf(payload.version));
  content = content.slice(0, start) + `${START}\n${buildCurrent(payload, mods, next || outline || placeholder(payload))}\n` + content.slice(end);
  content = content.replace(PREVIOUS, () => `${PREVIOUS}\n\n${old}`);

  fs.writeFileSync(INDEX_PATH, content, "utf8");
  // Marked used so the same text can't go on a second release. An outline
  // that lost to the ready write-up is used up too, or it would turn up on
  // the release after.
  if (next) fs.writeFileSync(NEXT_PATH, `${JSON.stringify({ used: next.id })}\n`);
  if (outline) fs.writeFileSync(HIGHLIGHTS_PATH, `${JSON.stringify({ used: outline.id })}\n`);
  console.log(`Changelog updated: "${payload.version}" is now live, and the one before is in Previous versions.`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
