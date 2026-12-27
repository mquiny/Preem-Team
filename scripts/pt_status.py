"""
Fills the homepage's compatibility badge from the changelog, so the game
version shown there can't drift from what the Changelog page says.

The highest revision on the page wins: the release shown on top is usually the
newest, but it can be an older write-up pinned above later patch releases.
"""
import os
import re

MARKER = "<!-- pt-status -->"
META_RE = re.compile(
    r'class="pt-meta-game">([0-9.]+)</b>[^\n]*?'
    r'class="pt-meta-rev">(\d+)</b>[^\n]*?'
    r'class="pt-meta-date">(\d{4}-\d{2}-\d{2})</b>'
)


def render(changelog):
    releases = META_RE.findall(changelog)
    if not releases:
        return ""
    game, revision, date = max(releases, key=lambda release: int(release[1]))
    return (
        '<a class="pt-status" href="changelog/">'
        '<span class="pt-status-dot" aria-hidden="true"></span>'
        "<span>Compatible with <strong>Cyberpunk 2077 %s</strong></span>"
        '<span class="pt-status-meta">Revision %s &middot; %s</span>'
        "</a>"
    ) % (game, revision, date)


def on_page_markdown(markdown, page, config, files):
    if MARKER not in markdown:
        return markdown
    with open(os.path.join(config["docs_dir"], "changelog", "index.md"), encoding="utf-8") as handle:
        return markdown.replace(MARKER, render(handle.read()))
