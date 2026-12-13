/* ==========================================================================
   Preem Team — Features page: per-mod cards, search, collapsible groups,
   and a tabbed popup per mod.

   Markup (docs/features/index.md):
     .pt-mods                       root, holds the search toolbar
       details.pt-mod-group         one collapsible category
         .pt-mod-card[data-pt-feature-open=ID]   card that opens dialog#ID
         dialog.pt-feature-modal#ID              that mod's popup
           .pt-mod-tabs > section.pt-mod-tab[data-label]   one tab each

   Event delegation on `document` (never replaced by Material's instant
   navigation), so the click/input handlers only need registering once;
   per-page setup (group counts) re-runs on every page swap via document$.

   Images (and YouTube iframes) inside a popup carry data-src rather than
   src, and only get their real src the first time their tab is shown -- the AVIF
   clips are heavy and loading them all up front ground mobile to a halt.
   ========================================================================== */
(function () {
  function loadImages(scope) {
    scope.querySelectorAll("img[data-src], iframe[data-src]").forEach(function (img) {
      // data-src already defers loading until now. Native lazy loading on
      // top of that can leave a video blank inside a just-opened popup.
      img.removeAttribute("loading");
      // Decode big images off the main thread so scrolling doesn't hitch.
      img.setAttribute("decoding", "async");
      img.src = img.getAttribute("data-src");
      img.removeAttribute("data-src");
    });
  }

  /* ---- tabs inside a popup ---- */
  function buildTabs(dialog) {
    var wrap = dialog.querySelector(".pt-mod-tabs");
    if (!wrap) {
      loadImages(dialog);
      return;
    }
    var sections = Array.prototype.slice.call(wrap.querySelectorAll(":scope > .pt-mod-tab"));
    if (!wrap.dataset.ptTabsBuilt && sections.length > 1) {
      var bar = document.createElement("div");
      bar.className = "pt-mod-tabbar";
      bar.setAttribute("role", "tablist");
      sections.forEach(function (section, i) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "pt-mod-tabbtn";
        btn.setAttribute("role", "tab");
        btn.setAttribute("data-pt-mod-tab", String(i));
        btn.textContent = section.getAttribute("data-label") || "Tab " + (i + 1);
        bar.appendChild(btn);
      });
      wrap.insertBefore(bar, wrap.firstChild);
    }
    wrap.dataset.ptTabsBuilt = "1";
    showTab(wrap, 0);
  }

  function showTab(wrap, index) {
    var sections = wrap.querySelectorAll(":scope > .pt-mod-tab");
    var buttons = wrap.querySelectorAll(".pt-mod-tabbtn");
    sections.forEach(function (section, i) {
      var active = i === index;
      section.classList.toggle("pt-mod-tab--active", active);
      if (active) loadImages(section);
    });
    buttons.forEach(function (btn, i) {
      btn.classList.toggle("pt-mod-tabbtn--active", i === index);
      btn.setAttribute("aria-selected", i === index ? "true" : "false");
    });
  }

  /* ---- search + group counts ---- */
  function cardText(card) {
    if (!card.dataset.ptSearchText) {
      var dialog = document.getElementById(card.getAttribute("data-pt-feature-open"));
      var text = [
        card.textContent,
        card.getAttribute("data-tags") || "",
        dialog ? dialog.textContent : ""
      ].join(" ");
      card.dataset.ptSearchText = text.toLowerCase().replace(/\s+/g, " ");
    }
    return card.dataset.ptSearchText;
  }

  function updateGroups(root, query) {
    var terms = query.toLowerCase().split(/\s+/).filter(Boolean);
    var anyVisible = false;

    root.querySelectorAll(".pt-mod-group").forEach(function (group) {
      var cards = group.querySelectorAll(".pt-mod-card");
      var shown = 0;
      cards.forEach(function (card) {
        var text = cardText(card);
        var match = terms.every(function (t) { return text.indexOf(t) !== -1; });
        card.hidden = !match;
        if (match) shown++;
      });

      group.hidden = shown === 0;
      if (shown > 0) anyVisible = true;

      var count = group.querySelector("[data-pt-group-count]");
      // Features counts "mods"; other pages name their own thing.
      var noun = group.getAttribute("data-pt-noun") || "mod";
      if (count) {
        count.textContent = terms.length
          ? shown + " of " + cards.length + " " + noun + "s"
          : cards.length + " " + noun + (cards.length === 1 ? "" : "s");
      }

      // While searching, open every group with a hit so results are
      // visible; remember the user's own open/closed choice to restore
      // once the search box is cleared.
      if (terms.length) {
        if (group.dataset.ptWasOpen === undefined) {
          group.dataset.ptWasOpen = group.open ? "1" : "0";
        }
        if (shown > 0) group.open = true;
      } else if (group.dataset.ptWasOpen !== undefined) {
        group.open = group.dataset.ptWasOpen === "1";
        delete group.dataset.ptWasOpen;
      }
    });

    var empty = root.querySelector("[data-pt-mods-empty]");
    if (empty) empty.hidden = anyVisible;
  }

  function initPage() {
    document.querySelectorAll("[data-pt-mods]").forEach(function (root) {
      var search = root.querySelector("[data-pt-mods-search]");
      updateGroups(root, search ? search.value : "");
    });
  }

  document.addEventListener("input", function (e) {
    var search = e.target.closest && e.target.closest("[data-pt-mods-search]");
    if (search) updateGroups(search.closest("[data-pt-mods]"), search.value);
  });

  /* ---- before/after comparison sliders ---- */
  document.addEventListener("input", function (e) {
    var range = e.target.closest && e.target.closest("[data-pt-compare-range]");
    if (range) range.parentElement.style.setProperty("--pt-pos", range.value + "%");
  });

  /* ---- clicks ---- */
  document.addEventListener("click", function (e) {
    var opener = e.target.closest("[data-pt-feature-open]");
    if (opener) {
      var dialog = document.getElementById(opener.getAttribute("data-pt-feature-open"));
      if (dialog && typeof dialog.showModal === "function") {
        dialog.showModal();
        buildTabs(dialog);
      }
      return;
    }

    var tabBtn = e.target.closest("[data-pt-mod-tab]");
    if (tabBtn) {
      showTab(tabBtn.closest(".pt-mod-tabs"), Number(tabBtn.getAttribute("data-pt-mod-tab")));
      return;
    }

    var closer = e.target.closest("[data-pt-feature-close]");
    if (closer) {
      var openDialog = closer.closest("dialog");
      if (openDialog) openDialog.close();
      return;
    }

    var expand = e.target.closest("[data-pt-mods-expand], [data-pt-mods-collapse]");
    if (expand) {
      var open = expand.hasAttribute("data-pt-mods-expand");
      expand.closest("[data-pt-mods]").querySelectorAll(".pt-mod-group").forEach(function (g) {
        g.open = open;
      });
      return;
    }

    // A click landing on the <dialog> element itself (not inside the inner
    // content wrapper) is a click on its backdrop area — close on that too.
    if (e.target.tagName === "DIALOG" && e.target.classList.contains("pt-feature-modal")) {
      e.target.close();
    }
  });

  // Closing a popup (X, backdrop or Esc) stops any playing video by
  // reloading its iframe. `close` doesn't bubble, hence the capture phase.
  document.addEventListener("close", function (e) {
    if (!e.target.classList || !e.target.classList.contains("pt-feature-modal")) return;
    e.target.querySelectorAll("iframe[src]").forEach(function (frame) {
      var src = frame.src;
      frame.src = "about:blank";
      frame.src = src;
    });
  }, true);

  if (typeof window.document$ !== "undefined" && window.document$.subscribe) {
    window.document$.subscribe(initPage);
  } else if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initPage);
  } else {
    initPage();
  }
})();
