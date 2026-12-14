#!/usr/bin/env node
// Puts up any pending site notice that was waiting for this game version.
// Runs after apply-changelog.js, with the same payload in CHANGELOG_PAYLOAD.
// Notices are prepared in the Admin Panel: one with "publishWhen": "2.51" goes
// live when a Preem Edition changelog for 2.51 or later arrives, taking the
// place of the notice named in "replaces".

const fs = require("fs");
const path = require("path");

const FILE = path.join(__dirname, "..", "docs", "notices.json");
const COLLECTION = "buqwx3"; // Preem Edition

function goLive(list, id) {
  const i = list.findIndex(n => n.id === id);
  const { pending, publishWhen, replaces, ...notice } = list[i];
  list.splice(i, 1);
  const old = list.findIndex(n => n.id === replaces && !n.pending);
  if (old >= 0) list.splice(old, 1, notice);
  else list.unshift(notice);
  // Anything else waiting to replace the old one now replaces this one.
  for (const n of list) if (n.pending && replaces && n.replaces === replaces) n.replaces = notice.id;
}

function main() {
  const payload = JSON.parse(process.env.CHANGELOG_PAYLOAD || "{}");
  if (payload.collection_slug !== COLLECTION || !fs.existsSync(FILE)) return;
  // Patch numbers read as decimals: 2.31 is older than 2.5, 2.51 is newer.
  const version = Number(payload.game_version);
  if (!Number.isFinite(version)) return;

  const data = JSON.parse(fs.readFileSync(FILE, "utf8"));
  const due = (data.notices || []).filter(n => n.pending && n.publishWhen && version >= Number(n.publishWhen));
  if (!due.length) return;
  for (const notice of due) {
    goLive(data.notices, notice.id);
    console.log(`Published the pending notice "${notice.title}"`);
  }
  fs.writeFileSync(FILE, `${JSON.stringify(data, null, 2)}\n`);
}

main();
