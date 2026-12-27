"""
A tab with only one page (Features, Changelog, FAQ and so on) has a left
sidebar that just repeats the tab's name. Hiding it gives the text that room.
The phone menu is not affected.
"""


def on_page_markdown(markdown, page, config, files):
    if page.parent is None:
        page.meta["hide"] = sorted(set(page.meta.get("hide") or []) | {"navigation"})
    return markdown
