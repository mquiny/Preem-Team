/* ==========================================================================
   Preem Team — Mod Updates page (docs/mod-updates)
   Draws the [data-pt-mod-updates] block from mod-updates/data.json, which the
   Discord bot keeps up to date. Everything from the data is put on the page as
   plain text, and links are built here, never taken from the data.
   Runs on initial load and on every instant-navigation route change.
   ========================================================================== */
(function () {
  var ROOT = new URL("../", document.currentScript.src);

  // group: check = not looked at yet (orange), swap = needs swapping (yellow),
  // fine = checked, nothing to do (green).
  var STATUS = {
    listed: { text: "To check", group: "check" },
    open: { text: "To check", group: "check" },
    swap: { text: "Needs swapping", group: "swap" },
    dismissed: { text: "No swap needed", group: "fine" },
    swapped: { text: "Swapped", group: "fine" },
    auto: { text: "Now in the collection", group: "fine" }
  };
  // "No swap needed" is long and rarely needs reopening, so it starts folded
  // away. A search, or picking that filter, opens it.
  var fineOpen = false;
  var GROUPS = [
    ["swap", "Needs swapping"],
    ["check", "To check"],
    ["fine", "No swap needed"]
  ];

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  }

  function nexus(domain, id, fileId) {
    var url = "https://www.nexusmods.com/" + encodeURIComponent(domain || "cyberpunk2077") + "/mods/" + Number(id);
    return fileId ? url + "?tab=files&file_id=" + Number(fileId) : url;
  }

  function link(text, href) {
    var a = el("a", null, text);
    a.href = href;
    a.target = "_blank";
    a.rel = "noopener";
    return a;
  }

  function day(value) {
    if (!value) return "unknown date";
    var date = new Date(value > 1e11 ? value : value * 1000);
    return date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  }

  function fileLabel(file) {
    return (file.name || "File") + (file.version ? " (v" + file.version + ")" : "");
  }

  function isHot(item) {
    return (item.files || []).some(function (f) { return f.mentionsNewVersion; });
  }

  function groupOf(item) {
    return (STATUS[item.status] || STATUS.listed).group;
  }

  function card(item, block, onChange) {
    var status = STATUS[item.status] || STATUS.listed;
    var hot = isHot(item);
    var node = el("div", "pt-mu-card is-" + status.group);

    var head = el("div", "pt-mu-head");
    var name = el("span", "pt-mu-name");
    name.appendChild(link(item.mod.name || "Mod " + item.mod.id, nexus(item.mod.domain, item.mod.id)));
    head.appendChild(name);
    head.appendChild(el("span", "pt-mu-badge is-" + status.group, status.text));
    if (hot) head.appendChild(el("span", "pt-mu-badge is-hot", "⚠️ Mentions 2.51 or later"));
    if (item.kind === "retired") head.appendChild(el("span", "pt-mu-badge is-retired", "Our file is now an old version"));
    node.appendChild(head);

    var rows = el("div", "pt-mu-rows");
    node.appendChild(rows);

    var ours = item.ours || {};
    function row(label, file, isNew) {
      rows.appendChild(el("div", "pt-mu-label", label));
      var cell = el("div", "pt-mu-cell");
      var line = el("div", "pt-mu-fileline");
      if (file.id) {
        line.appendChild(link(fileLabel(file) + (isNew && file.mentionsNewVersion ? " ⚠️" : ""), nexus(item.mod.domain, item.mod.id, file.id)));
      } else {
        line.appendChild(document.createTextNode("Unknown"));
      }
      cell.appendChild(line);
      cell.appendChild(el("div", "pt-mu-meta", (isNew ? (file.category || "file").toLowerCase() + " file, " : "") + "uploaded " + day(file.uploaded)));
      if (file.description) cell.appendChild(el("div", "pt-mu-desc", file.description));
      rows.appendChild(cell);
    }

    row("In the collection", ours, false);
    (item.files || []).forEach(function (file) { row("New file", file, true); });

    // On the admin copy of the site only: buttons to mark the mod.
    var admin = window.ptModUpdatesAdmin;
    if (admin && item.status !== "swapped" && item.status !== "auto") {
      var actions = el("div", "pt-mu-actions");
      var error = el("span", "pt-mu-error");
      [["swap", "Needs swapping"], ["fine", "No swap needed"], ["check", "Back to check"]].forEach(function (a) {
        if (a[0] === status.group) return;
        if (a[0] === "check" && !item.marked) return;
        var btn = el("button", "pt-mu-action is-" + a[0], a[1]);
        btn.type = "button";
        btn.addEventListener("click", function () {
          actions.classList.add("is-busy");
          error.textContent = "";
          admin.mark(block, item, a[0]).then(onChange, function (e) {
            actions.classList.remove("is-busy");
            error.textContent = e.message;
          });
        });
        actions.appendChild(btn);
      });
      actions.appendChild(error);
      node.appendChild(actions);
    }
    return node;
  }

  function searchText(item) {
    return [item.mod.name].concat((item.files || []).map(function (f) { return f.name + " " + f.version; }), [(item.ours || {}).name]).join(" ").toLowerCase();
  }

  function render(host, block, onChange) {
    var scan = block.scan || {};
    var items = (block.items || []).slice().sort(function (a, b) {
      return (isHot(b) - isHot(a)) || String(a.mod.name).localeCompare(String(b.mod.name));
    });

    host.appendChild(el("h2", null, block.display || block.slug));

    var progress = el("div", "pt-mu-progress");
    // After the first scan the collection is gone through over and over. Only the
    // admin copy is up to date enough to show how far the current pass has got.
    var round = scan.complete && window.ptModUpdatesAdmin ? scan.round : null;
    var checked = round ? round.checked : scan.checked;
    var of = checked + (scan.total ? " of " + scan.total : "") + " mods checked";
    var label = round
      ? "Scan in progress: " + of + "." + (round.lastFinishedAt ? " Last full scan finished " + new Date(round.lastFinishedAt).toLocaleString("en-GB") + "." : "") + " New files are added as they're found."
      : scan.complete
        ? "First scan complete: " + scan.checked + " mods checked. New files are now added as they're found."
        : "First scan in progress: " + of + " so far. This page updates as it goes.";
    progress.appendChild(el("span", null, label));
    if ((round || !scan.complete) && scan.total) {
      var bar = el("div", "pt-mu-bar");
      var fill = el("div");
      fill.style.width = Math.min(100, Math.round((checked / scan.total) * 100)) + "%";
      bar.appendChild(fill);
      progress.appendChild(bar);
    }
    host.appendChild(progress);

    function count(test) { return items.filter(test).length; }
    var stats = el("div", "pt-mu-stats");
    [
      ["To check", count(function (i) { return groupOf(i) === "check"; }), "check"],
      ["Need swapping", count(function (i) { return groupOf(i) === "swap"; }), "swap"],
      ["No swap needed", count(function (i) { return groupOf(i) === "fine"; }), "fine"],
      ["Mention 2.51 or later", count(isHot), "hot"]
    ].forEach(function (s) {
      var tile = el("div", "pt-mu-stat is-" + s[2]);
      tile.appendChild(el("b", null, String(s[1])));
      tile.appendChild(el("span", null, s[0]));
      stats.appendChild(tile);
    });
    host.appendChild(stats);

    var toolbar = el("div", "pt-mu-toolbar");
    var search = el("input", "pt-mu-search");
    search.type = "search";
    search.placeholder = "Search mods and files";
    search.setAttribute("aria-label", "Search mods and files");
    toolbar.appendChild(search);
    var mode = "all";
    var chips = [["all", "All"], ["check", "To check"], ["swap", "Need swapping"], ["fine", "No swap needed"], ["hot", "Mentions 2.51"]].map(function (c) {
      var chip = el("button", "pt-mu-chip" + (c[0] === "all" ? " is-active" : ""), c[1]);
      chip.type = "button";
      chip.addEventListener("click", function () {
        mode = c[0];
        chips.forEach(function (other) { other.classList.toggle("is-active", other === chip); });
        draw();
      });
      toolbar.appendChild(chip);
      return chip;
    });
    host.appendChild(toolbar);

    var list = el("div");
    host.appendChild(list);

    function draw() {
      var q = search.value.trim().toLowerCase();
      list.textContent = "";
      var shown = items.filter(function (item) {
        if (mode === "hot" && !isHot(item)) return false;
        if ((mode === "check" || mode === "swap" || mode === "fine") && groupOf(item) !== mode) return false;
        return !q || searchText(item).indexOf(q) !== -1;
      });
      if (!shown.length) {
        list.appendChild(el("p", "pt-mu-empty", items.length ? "Nothing matches." : "No separate new files found yet."));
        return;
      }
      GROUPS.forEach(function (g) {
        var inGroup = shown.filter(function (i) { return groupOf(i) === g[0]; });
        if (!inGroup.length) return;
        var foldable = g[0] === "fine";
        var open = !foldable || fineOpen || q !== "" || mode === "fine";
        var title = el("h3", "pt-mu-group-title is-" + g[0]);
        if (foldable) {
          var toggle = el("button", "pt-mu-fold", (open ? "▾ " : "▸ ") + g[1] + " (" + inGroup.length + ")");
          toggle.type = "button";
          toggle.setAttribute("aria-expanded", open ? "true" : "false");
          toggle.addEventListener("click", function () {
            fineOpen = !open;
            draw();
          });
          title.appendChild(toggle);
        } else {
          title.textContent = g[1] + " (" + inGroup.length + ")";
        }
        list.appendChild(title);
        if (open) inGroup.forEach(function (item) { list.appendChild(card(item, block, onChange)); });
      });
    }
    search.addEventListener("input", draw);
    draw();
  }

  function load(host) {
    // On the admin copy the bot's live findings are used, so marks show at once.
    var admin = window.ptModUpdatesAdmin;
    fetch(admin ? admin.url : new URL("mod-updates/data.json", ROOT), { cache: "no-cache" })
      .then(function (res) {
        if (res.status === 401 && admin) location.href = "/";
        return res.json();
      })
      .then(function (data) {
        var scrolled = window.scrollY;
        host.textContent = "";
        var collections = data.collections || [];
        if (!collections.length) {
          host.appendChild(el("p", "pt-mu-empty", "No scan has reported yet. The first results appear within the hour."));
          return;
        }
        if (data.generatedAt) {
          host.appendChild(el("p", "pt-mu-updated", "Last updated " + new Date(data.generatedAt).toLocaleString("en-GB")));
        }
        collections.forEach(function (block) { render(host, block, function () { load(host); }); });
        window.scrollTo(0, scrolled);
      })
      .catch(function () {
        host.textContent = "";
        host.appendChild(el("p", "pt-mu-empty", "Couldn't load the mod updates."));
      });
  }

  function init(root) {
    var host = (root || document).querySelector("[data-pt-mod-updates]");
    if (!host || host.getAttribute("data-pt-ready")) return;
    host.setAttribute("data-pt-ready", "1");
    load(host);
  }

  if (typeof document$ !== "undefined") {
    document$.subscribe(function () { init(document); });
  } else {
    document.addEventListener("DOMContentLoaded", function () { init(document); });
  }
})();
