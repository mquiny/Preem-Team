---
title: Bot Changelog Template
description: Markdown/HTML structure used to post new changelog entries as click-to-open cards.
---

# CHANGELOG TEMPLATE // BOT INTERFACE SPEC

> `> THIS PAGE IS NOT A CHANGELOG.`
> `> THIS PAGE IS THE STENCIL THE BOT USES TO MAKE ONE.`

For whoever maintains the bot integration. The bot
(`utils/siteChangelogDispatcher.js`) fires a `repository_dispatch` event, and
`.github/workflows/changelog-dispatch.yml` runs
[`scripts/apply-changelog.js`](https://github.com/mquiny/Preem-Team/blob/main/scripts/apply-changelog.js),
which builds the markup.

The [Changelog](index.md) is for **Preem Edition only** (`buqwx3`); payloads for
any other collection are ignored. Nothing between its `CHANGELOG` markers should
be hand-edited.

1. The latest release is shown in full, between the
   `CHANGELOG:CURRENT:ENTRY:buqwx3` markers. Its date line
   (`YYYY-MM-DD · CP2077 x.y`) is where the site header and the Admin Panel read
   the game version from.
2. When a new one arrives, that release becomes a card with a popup at the top
   of **Previous versions**, after the `CHANGELOG:ARCHIVE:buqwx3:PREPEND_HERE`
   marker.
3. Every entry is headed "Preem Edition", with a details line under its chips:
   game version, revision (the number at the end of `version`), that revision's
   mod count from Nexus, and release date. `author` and `source_channel` are not shown.
4. An outline ticked on a Discord notice in the Admin Panel waits in
   `scripts/changelog-highlights.json` and is added to the next release.
5. An empty Added, Updated or Removed category is left out, with its chip.

---

## Payload fields

| Field | Type | Description |
|---|---|---|
| `collection_slug` | string | Nexus collection slug, used bot-side to gate which collections push to the site at all (`SITE_CHANGELOG_SLUGS`), and site-side as the key that identifies which card an update replaces |
| `version` | string | Collection version/revision tag, e.g. `Preem Edition-36` |
| `game_version` | string | Cyberpunk 2077 version this release targets |
| `date` | string | ISO date, `YYYY-MM-DD` |
| `author` | string | Bot identity that posted it, e.g. `Preem Team Bot` |
| `source_channel` | string | Origin channel/group name, e.g. `#CPE` |
| `added_items` | markdown list | Bullet list of new additions, or `""` if none |
| `updated_items` | markdown list | Bullet list of version bumps/changes, or `""` if none |
| `removed_items` | markdown list | Bullet list of removals, or `""` if none |

!!! note "No 'Fixed' category"
    There's no `fixed_items` field, the bot's diff data only knows
    Added/Updated/Removed (it's a straight revision-to-revision mod diff,
    not a curated changelog), so there's nothing to source a "Fixed"
    section from. A category with no data (`""`) is simply omitted, no
    empty chip, no empty heading.

<div class="pt-flavor">
"A template is just a promise the future will look like the past, formatted correctly." - Bot integration notes
</div>
