"""
The new design was tried out under /preview/ before it became the site. Leave a
redirect there for every page, so links and bookmarks to it still work.
"""
import pathlib
import sys

site = pathlib.Path(sys.argv[1])
for index in list(site.rglob("index.html")):
    page = index.parent.relative_to(site).as_posix()
    path = "/" if page == "." else f"/{page}/"
    target = site / "preview" / path.strip("/") / "index.html"
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(
        f'<!doctype html><meta charset="utf-8"><meta name="robots" content="noindex">'
        f'<title>Moved</title><script>location.replace("{path}" + location.search + location.hash)</script>'
        f'<meta http-equiv="refresh" content="0; url={path}"><a href="{path}">This page has moved</a>',
        encoding="utf-8",
    )
