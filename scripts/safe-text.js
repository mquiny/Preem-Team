"use strict";

// Text that comes from Discord members (showcase titles, feedback quotes,
// usernames...) ends up inside pages that allow HTML. These make it plain text
// and keep links to Discord's own addresses, so nobody can slip a script, a
// fake link or extra page layout into the site by writing it in a message.

function text(value) {
  return String(value ?? "")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    // Markdown links and pictures, and the { .class } attribute syntax.
    .replace(/[[\]{}()`\\]/g, (c) => `&#${c.charCodeAt(0)};`);
}

const DISCORD_HOSTS = new Set([
  "discord.com",
  "cdn.discordapp.com",
  "media.discordapp.net",
  "images-ext-1.discordapp.net",
  "images-ext-2.discordapp.net"
]);

// Returns the link if it is a plain https Discord address, otherwise "".
function discordUrl(value) {
  try {
    const url = new URL(String(value));
    if (url.protocol !== "https:" || !DISCORD_HOSTS.has(url.hostname)) return "";
    if (url.username || url.password) return "";
    return url.href.replace(/[\s()<>"'`]/g, (c) => encodeURIComponent(c));
  } catch {
    return "";
  }
}

// Ids end up in file names and page markers, so only plain characters.
function id(value) {
  const s = String(value ?? "");
  if (!/^[0-9A-Za-z_-]{1,64}$/.test(s)) throw new Error(`Unsafe id in payload: ${JSON.stringify(s.slice(0, 40))}`);
  return s;
}

module.exports = { text, discordUrl, id };
