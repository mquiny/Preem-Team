"""
Builds the Community page's preset and build cards from
docs/community/entries.json, using the same markup as the Features page so
features.js and features.css handle the groups, search and popups.

Everything in entries.json is member-written text, so it is all HTML-escaped
here and none of it is treated as markdown. Only entries whose status is
"published" are shown.
"""
import html
import json
import os
import re

MARKER = "<!-- pt-community-entries -->"
ID_RE = re.compile(r"^[a-z0-9-]{1,64}$")
IMAGE_RE = re.compile(r"^assets/[A-Za-z0-9_./-]+\.(?:png|jpe?g|webp|avif|svg)$")

GROUPS = (
    ("presets", "Community Presets", "&#129516;", "preset", "Sliders &amp; files"),
    ("builds", "Community Builds", "&#128736;", "build", "Setup"),
)


def esc(value):
    return html.escape(str(value or ""), quote=True)


def paragraphs(value):
    blocks = [b.strip() for b in re.split(r"\n\s*\n", str(value or "")) if b.strip()]
    return "".join("<p>%s</p>" % esc(b).replace("\n", "<br>") for b in blocks)


def images(entry, title):
    shots = [s for s in entry.get("images", []) if IMAGE_RE.match(s) and ".." not in s]
    if not shots:
        return ""
    out = "".join(
        '<button type="button" class="pt-shot" data-pt-shot aria-label="Enlarge picture %d of %d">'
        '<img class="pt-feature-modal-img off-glb" data-src="%s" alt="%s"></button>'
        % (number, len(shots), esc(src), title)
        for number, src in enumerate(shots, 1)
    )
    return '<div class="pt-gallery">%s</div><p class="pt-gallery-hint">Click a picture to see it full size.</p>' % out


PRESET_FILE_RE = re.compile(r"^assets/entries/s[a-f0-9]{16}/(?:e[a-f0-9]{6}-)?preset\.acu\.preset$")
PRESET_NAME_RE = re.compile(r"^[\w(\[][\w .,'()\[\]+&!-]{0,59}\.acu\.preset$")


def preset_download(preset):
    if not preset:
        return ""
    path, name = str(preset.get("file", "")), str(preset.get("name", ""))
    if not PRESET_FILE_RE.match(path) or not PRESET_NAME_RE.match(name):
        return ""
    gender = "male" if preset.get("male") else "female"
    made = "%s V" % gender.title()
    if preset.get("game"):
        made += " &middot; made on game %s" % esc(preset["game"])
    folder = "Cyberpunk 2077\\bin\\x64\\plugins\\cyber_engine_tweaks\\mods\\AppearanceChangeUnlocker\\character-presets\\" + gender
    return (
        '<div class="pt-preset">'
        '<p class="pt-preset-title"><strong>%s</strong><small>%s &middot; needs Appearance Change Unlocker</small></p>'
        '<p><button type="button" class="pt-preset-download" data-pt-preset-zip data-file="%s" data-name="%s" data-gender="%s">'
        "&#11015; Download for Vortex</button>"
        '<a class="pt-preset-download pt-preset-download--plain" href="%s" download="%s">&#11015; Preset file only</a></p>'
        "<p><b>Vortex:</b> drag the .zip onto Vortex&#39;s Mods page, then enable it.</p>"
        "<p><b>By hand:</b> put the preset file in<br><code>%s</code></p>"
        "</div>"
    ) % (esc(name), made, esc(path), esc(name), gender, esc(path), esc(name), folder)


def item_list(heading, pairs):
    out = ""
    for name, url in pairs:
        if str(url).startswith("https://"):
            out += '<li><a href="%s" target="_blank" rel="noopener nofollow ugc">%s</a></li>' % (esc(url), esc(name))
        else:
            out += "<li>%s</li>" % esc(name)
    return "<p><b>%s</b></p><ul>%s</ul>" % (heading, out) if out else ""


def setup(data, build=False):
    # A build reads attributes, gear, weapons, then the player's notes.
    notes = paragraphs(data.get("text"))
    out = "" if build else notes
    rows = "".join("<tr><th>%s</th><td>%s</td></tr>" % (esc(k), esc(v)) for k, v in data.get("rows", []))
    if rows:
        out += ("<p><b>Attributes</b></p>" if build else "") + "<table><tbody>%s</tbody></table>" % rows
    links = "".join(
        '<li><a href="%s" target="_blank" rel="noopener nofollow ugc">%s</a></li>' % (esc(url), esc(label))
        for label, url in data.get("links", [])
        if str(url).startswith("https://")
    )
    if links:
        out += "<ul>%s</ul>" % links
    out += item_list("Gear", data.get("gear", [])) + item_list("Weapons", data.get("weapons", []))
    return out + notes if build else out


def card(entry, setup_label):
    ident = entry.get("id", "")
    if not ID_RE.match(ident):
        raise ValueError("community entry id must be lowercase letters, numbers and dashes: %r" % ident)
    title = "%s - %s" % (esc(entry.get("author")), esc(entry.get("name")))
    tab = '<section class="pt-mod-tab" data-label="%s">%s</section>'
    tabs = (
        tab % ("Overview", images(entry, title) + paragraphs(entry.get("about")))
        + tab % (setup_label, preset_download(entry.get("preset")) + setup(entry.get("setup", {}), setup_label == "Setup"))
        + tab % ("Recommendations", paragraphs(entry.get("recommendations")))
    )
    return (
        '<button type="button" class="pt-mod-card" data-pt-feature-open="%s">\n'
        '<span class="pt-mod-card-name">%s</span>\n'
        '<span class="pt-mod-card-tagline">%s</span>\n'
        "</button>\n"
        '<dialog class="pt-feature-modal" id="%s">\n'
        '<div class="pt-feature-modal-inner">\n'
        '<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">&times;</button>\n'
        '<p class="pt-mod-modal-title">%s</p>\n'
        '<div class="pt-mod-tabs">%s</div>\n'
        "</div>\n"
        "</dialog>\n"
    ) % (ident, title, esc(entry.get("summary")), ident, title, tabs)


def render(data):
    if not any(e.get("status") == "published" for key, *_ in GROUPS for e in data.get(key, [])):
        return '<p class="pt-mods-empty">Nothing has been shared yet. Be the first!</p>'
    parts = [
        '<div class="pt-mods" data-pt-mods data-pt-noun="entry">',
        '<div class="pt-mods-toolbar">',
        '<input type="search" class="pt-mods-search" data-pt-mods-search placeholder="Search presets and builds..." aria-label="Search presets and builds">',
        '<button type="button" class="pt-mods-toggle-all" data-pt-mods-expand>Expand all</button>',
        '<button type="button" class="pt-mods-toggle-all" data-pt-mods-collapse>Collapse all</button>',
        "</div>",
        '<p class="pt-mods-empty" data-pt-mods-empty hidden>Nothing matches that search.</p>',
    ]
    for key, heading, icon, noun, setup_label in GROUPS:
        entries = [e for e in data.get(key, []) if e.get("status") == "published"]
        if not entries:
            continue
        parts.append(
            '<details class="pt-mod-group" open data-pt-noun="%s">\n'
            '<summary><span class="pt-mod-group-icon">%s</span><span class="pt-mod-group-name">%s</span>'
            '<span class="pt-mod-group-count" data-pt-group-count></span></summary>\n'
            '<div class="pt-mod-grid">' % (noun, icon, heading)
        )
        parts.extend(card(e, setup_label) for e in entries)
        parts.append("</div>\n</details>")
    parts.append("</div>")
    return "\n".join(parts)


def on_page_markdown(markdown, page, config, files):
    if MARKER not in markdown:
        return markdown
    path = os.path.join(config["docs_dir"], "community", "entries.json")
    with open(path, encoding="utf-8") as handle:
        return markdown.replace(MARKER, render(json.load(handle)))
