"""
With `navigation.indexes`, Material folds a section's index.md into the
section header, so it gets no sidebar entry of its own. The Installation
section should list its index ("Install the PE Collection") alongside the
other pages, so this tells the theme to treat it as an ordinary page. The
file and its /installation/ URL are unchanged.
"""

LISTED_INDEXES = ("installation/index.md",)


def on_nav(nav, **kwargs):
    for page in nav.pages:
        if page.file.src_uri in LISTED_INDEXES:

            class ListedIndexPage(type(page)):
                is_index = False

            page.__class__ = ListedIndexPage
    return nav
