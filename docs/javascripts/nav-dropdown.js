/* ==========================================================================
   Preem Team — hover dropdown on the top nav tabs
   Material's tabs bar doesn't render a hover flyout of a section's
   sub-pages by itself (only the left sidebar shows them, and only once
   you're already inside that section) -- this adds one for sections that
   have more than a single page, so e.g. hovering "Installation" from
   anywhere on the site shows every installation page, not just after you've
   clicked into that section.

   What goes in each dropdown is read from the sidebar navigation that
   Material puts on every page, so it always matches mkdocs.yml: a page
   that is added, hidden or reordered needs no change here. Tabs with no
   sub-pages stay plain links.

   The dropdown is appended to <body> with position:fixed and shown/hidden
   via JS on hover/focus, rather than living inside .md-tabs__item with
   plain CSS :hover -- .md-tabs has overflow:hidden (needed for
   nav-autohide.js's collapse-on-scroll animation), which would silently
   clip a dropdown nested inside it regardless of z-index.
   ========================================================================== */
(function () {
  // Tabs whose dropdown leaves out the page the tab itself goes to.
  var NO_SELF_LINK = ["Guides", "Troubleshooting"];

  var HIDE_DELAY_MS = 150; // small grace period so moving the mouse from the tab down into the dropdown doesn't close it first

  // Whichever dropdown is currently open, tracked so a different tab's
  // show() can force it closed immediately -- without this, sweeping the
  // mouse quickly across several tabs left the previous dropdown lingering
  // for its own HIDE_DELAY_MS and overlapping the new one, since each
  // dropdown only knew about its own hide timer.
  var openDropdown = null;

  function hideImmediately(dropdown) {
    dropdown.classList.remove("pt-nav-dropdown--visible");
    if (openDropdown === dropdown) openDropdown = null;
  }

  function entryFor(link) {
    var text = link.querySelector(".md-ellipsis") || link;
    return { label: text.textContent.trim(), href: link.href };
  }

  // The pages inside the sidebar section called `name`.
  function sectionEntries(name) {
    var sections = document.querySelectorAll(".md-nav--primary > .md-nav__list > .md-nav__item--nested");
    for (var i = 0; i < sections.length; i++) {
      var nav = sections[i].querySelector(":scope > nav.md-nav");
      var title = nav && nav.querySelector(":scope > .md-nav__title");
      if (!title || title.textContent.trim() !== name) continue;

      var entries = [];
      // A section's own front page counts too.
      var index = sections[i].querySelector(":scope > .md-nav__container > a[href]");
      if (index) entries.push(entryFor(index));
      nav.querySelectorAll(":scope > .md-nav__list > .md-nav__item").forEach(function (item) {
        var link = item.querySelector(":scope > a[href], :scope > .md-nav__container > a[href]");
        if (link) entries.push(entryFor(link));
      });
      if (NO_SELF_LINK.indexOf(name) === -1) return entries;
      return entries.filter(function (entry) { return entry.label !== name; });
    }
    return [];
  }

  function buildDropdown(entries) {
    var ul = document.createElement("ul");
    ul.className = "pt-nav-dropdown";

    entries.forEach(function (entry) {
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.href = entry.href;
      a.textContent = entry.label;
      li.appendChild(a);
      ul.appendChild(li);
    });

    document.body.appendChild(ul);
    return ul;
  }

  function positionDropdown(dropdown, tabEl) {
    var rect = tabEl.getBoundingClientRect();
    dropdown.style.top = rect.bottom + "px";
    dropdown.style.left = rect.left + "px";
  }

  function wireUp(li, dropdown) {
    var hideTimer = null;

    function clearHide() {
      if (hideTimer) {
        clearTimeout(hideTimer);
        hideTimer = null;
      }
    }

    function show() {
      clearHide();
      if (openDropdown && openDropdown !== dropdown) hideImmediately(openDropdown);
      openDropdown = dropdown;
      positionDropdown(dropdown, li);
      dropdown.classList.add("pt-nav-dropdown--visible");
    }

    function scheduleHide() {
      clearHide();
      hideTimer = setTimeout(function () {
        hideImmediately(dropdown);
      }, HIDE_DELAY_MS);
    }

    li.addEventListener("mouseenter", show);
    li.addEventListener("mouseleave", scheduleHide);
    li.addEventListener("focusin", show);
    li.addEventListener("focusout", scheduleHide);
    dropdown.addEventListener("mouseenter", clearHide);
    dropdown.addEventListener("mouseleave", scheduleHide);

    window.addEventListener("scroll", function () {
      if (dropdown.classList.contains("pt-nav-dropdown--visible")) {
        positionDropdown(dropdown, li);
      }
    }, { passive: true });
  }

  function init() {
    var items = document.querySelectorAll(".md-tabs__item");
    items.forEach(function (li) {
      if (li.dataset.ptDropdownWired) return; // already wired up, don't duplicate

      var link = li.querySelector(".md-tabs__link");
      if (!link) return;

      var entries = sectionEntries(link.textContent.trim());
      if (!entries.length) return;

      var dropdown = buildDropdown(entries);
      wireUp(li, dropdown);
      li.dataset.ptDropdownWired = "true";
    });
  }

  if (typeof document$ !== "undefined") {
    document$.subscribe(init);
  } else {
    document.addEventListener("DOMContentLoaded", init);
  }
})();
