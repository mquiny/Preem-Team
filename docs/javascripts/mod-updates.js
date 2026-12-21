/* ==========================================================================
   Preem Team — Mod Updates page (docs/mod-updates)
   Draws the [data-pt-mod-updates] block from mod-updates/data.json, which the
   Discord bot keeps up to date. Everything from the data is put on the page as
   plain text, and links are built here, never taken from the data.
   Runs on initial load and on every instant-navigation route change.
   ========================================================================== */
(function () {
  var ROOT = new URL("../", document.currentScript.src);

  var STATUS = {
    listed: { text: "From the first scan", cls: "is-open", resolved: false },
    open: { text: "New file, needs a look", cls: "is-open", resolved: false },
    swap: { text: "Needs swapping", cls: "is-swap", resolved: false },
    dismissed: { text: "Dismissed (variant)", cls: "is-quiet", resolved: true },
    swapped: { text: "Swapped", cls: "is-done", resolved: true },
    auto: { text: "Now in the collection", cls: "is-done", resolved: true }
  };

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

  function isResolved(item) {
    return (STATUS[item.status] || STATUS.listed).resolved;
  }

  function card(item) {
    var status = STATUS[item.status] || STATUS.listed;
    var hot = isHot(item);
    var node = el("div", "pt-mu-card" + (hot ? " is-hot" : "") + (status.resolved ? " is-resolved" : ""));

    var head = el("div", "pt-mu-head");
    var name = el("span", "pt-mu-name");
    name.appendChild(link(item.mod.name || "Mod " + item.mod.id, nexus(item.mod.domain, item.mod.id)));
    head.appendChild(name);
    if (hot) head.appendChild(el("span", "pt-mu-badge is-hot", "⚠️ Mentions 2.51 or later"));
    if (item.kind === "retired") head.appendChild(el("span", "pt-mu-badge is-swap", "Our file moved to old versions"));
    head.appendChild(el("span", "pt-mu-badge " + status.cls, status.text));
    node.appendChild(head);

    var ours = item.ours || {};
    var oursRow = el("p", "pt-mu-row");
    oursRow.appendChild(el("span", "pt-mu-label", "In the collection"));
    oursRow.appendChild(ours.id ? link(fileLabel(ours), nexus(item.mod.domain, item.mod.id, ours.id)) : document.createTextNode("Unknown"));
    oursRow.appendChild(el("span", "pt-mu-meta", " · uploaded " + day(ours.uploaded)));
    node.appendChild(oursRow);

    (item.files || []).forEach(function (file) {
      var row = el("p", "pt-mu-row");
      row.appendChild(el("span", "pt-mu-label", "New file"));
      row.appendChild(link(fileLabel(file) + (file.mentionsNewVersion ? " ⚠️" : ""), nexus(item.mod.domain, item.mod.id, file.id)));
      row.appendChild(el("span", "pt-mu-meta", " · " + (file.category || "file").toLowerCase() + ", uploaded " + day(file.uploaded)));
      node.appendChild(row);
      if (file.description) node.appendChild(el("p", "pt-mu-desc", file.description));
    });
    return node;
  }

  function searchText(item) {
    return [item.mod.name].concat((item.files || []).map(function (f) { return f.name + " " + f.version; }), [(item.ours || {}).name]).join(" ").toLowerCase();
  }

  function render(host, block) {
    var scan = block.scan || {};
    var items = (block.items || []).slice().sort(function (a, b) {
      return (isHot(b) - isHot(a)) || String(a.mod.name).localeCompare(String(b.mod.name));
    });

    host.appendChild(el("h2", null, block.display || block.slug));

    var progress = el("div", "pt-mu-progress");
    var label = scan.complete
      ? "First scan complete: " + scan.checked + " mods checked. New files are now added as they're found."
      : "First scan in progress: " + scan.checked + (scan.total ? " of " + scan.total : "") + " mods checked so far. This page updates as it goes.";
    progress.appendChild(el("span", null, label));
    if (!scan.complete && scan.total) {
      var bar = el("div", "pt-mu-bar");
      var fill = el("div");
      fill.style.width = Math.min(100, Math.round((scan.checked / scan.total) * 100)) + "%";
      bar.appendChild(fill);
      progress.appendChild(bar);
    }
    host.appendChild(progress);

    function count(test) { return items.filter(test).length; }
    var stats = el("div", "pt-mu-stats");
    [
      ["Mods with a new file", count(function (i) { return i.kind !== "retired"; }), false],
      ["Mention 2.51 or later", count(isHot), true],
      ["Need a look", count(function (i) { return !isResolved(i); }), false],
      ["Needing a swap", count(function (i) { return i.status === "swap"; }), false],
      ["Resolved", count(isResolved), false]
    ].forEach(function (s) {
      var tile = el("div", "pt-mu-stat" + (s[2] && s[1] ? " is-hot" : ""));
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
    var chips = [["all", "All"], ["hot", "Mentions 2.51"], ["attention", "Need a look"], ["resolved", "Resolved"]].map(function (c) {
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
        if (mode === "attention" && isResolved(item)) return false;
        if (mode === "resolved" && !isResolved(item)) return false;
        return !q || searchText(item).indexOf(q) !== -1;
      });
      if (!shown.length) {
        list.appendChild(el("p", "pt-mu-empty", items.length ? "Nothing matches." : "No separate new files found yet."));
        return;
      }
      [
        ["Need a look", shown.filter(function (i) { return !isResolved(i); })],
        ["Resolved", shown.filter(isResolved)]
      ].forEach(function (g) {
        if (!g[1].length) return;
        list.appendChild(el("h3", "pt-mu-group-title", g[0] + " (" + g[1].length + ")"));
        g[1].forEach(function (item) { list.appendChild(card(item)); });
      });
    }
    search.addEventListener("input", draw);
    draw();
  }

  function init(root) {
    var host = (root || document).querySelector("[data-pt-mod-updates]");
    if (!host || host.getAttribute("data-pt-ready")) return;
    host.setAttribute("data-pt-ready", "1");

    fetch(new URL("mod-updates/data.json", ROOT), { cache: "no-cache" })
      .then(function (res) { return res.json(); })
      .then(function (data) {
        host.textContent = "";
        var collections = data.collections || [];
        if (!collections.length) {
          host.appendChild(el("p", "pt-mu-empty", "No scan has reported yet. The first results appear within the hour."));
          return;
        }
        if (data.generatedAt) {
          host.appendChild(el("p", "pt-mu-updated", "Last updated " + new Date(data.generatedAt).toLocaleString("en-GB")));
        }
        collections.forEach(function (block) { render(host, block); });
      })
      .catch(function () {
        host.textContent = "";
        host.appendChild(el("p", "pt-mu-empty", "Couldn't load the mod updates."));
      });
  }

  if (typeof document$ !== "undefined") {
    document$.subscribe(function () { init(document); });
  } else {
    document.addEventListener("DOMContentLoaded", function () { init(document); });
  }
})();
