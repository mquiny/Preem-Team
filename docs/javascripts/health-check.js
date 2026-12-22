/* ==========================================================================
   Preem Team — Health Check page (docs/health-check)
   Draws the [data-pt-health] block from health-check/data.json, which the
   Discord bot keeps up to date. Everything from the data is put on the page as
   plain text, and links are built here, never taken from the data.
   Runs on initial load and on every instant-navigation route change.
   Borrows the Mod Updates page's styles (pt-mu-*).
   ========================================================================== */
(function () {
  var ROOT = new URL("../", document.currentScript.src);

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  }

  function modLink(item) {
    var a = el("a", null, item.name || "Mod " + item.id);
    a.href = "https://www.nexusmods.com/" + encodeURIComponent(item.domain || "cyberpunk2077") + "/mods/" + Number(item.id) + "?tab=files";
    a.target = "_blank";
    a.rel = "noopener";
    return a;
  }

  function render(host, block) {
    var outdated = block.outdated || [];
    var unavailable = block.unavailable || [];

    host.appendChild(el("h2", null, block.display || block.slug));
    if (block.completedAt) {
      host.appendChild(el("p", "pt-mu-updated", "Last full check: " + new Date(block.completedAt).toLocaleString("en-GB")));
    }

    var stats = el("div", "pt-mu-stats");
    [
      ["Mods checked", block.checked, ""],
      ["Up to date", block.upToDate, "fine"],
      ["Outdated files", outdated.length, "check"],
      ["No longer published", unavailable.length, "hot"]
    ].forEach(function (s) {
      var tile = el("div", "pt-mu-stat" + (s[2] ? " is-" + s[2] : ""));
      tile.appendChild(el("b", null, String(s[1] || 0)));
      tile.appendChild(el("span", null, s[0]));
      stats.appendChild(tile);
    });
    host.appendChild(stats);

    var toolbar = el("div", "pt-mu-toolbar");
    var search = el("input", "pt-mu-search");
    search.type = "search";
    search.placeholder = "Search mods";
    search.setAttribute("aria-label", "Search mods");
    toolbar.appendChild(search);
    host.appendChild(toolbar);

    var list = el("div");
    host.appendChild(list);

    function table(title, group, items, columns) {
      if (!items.length) return;
      list.appendChild(el("h3", "pt-mu-group-title is-" + group, title + " (" + items.length + ")"));
      var wrap = el("div", "pt-hc-wrap");
      var node = el("table", "pt-hc-table");
      var head = node.createTHead().insertRow();
      ["Mod"].concat(columns.map(function (c) { return c[0]; })).forEach(function (text) {
        head.appendChild(el("th", null, text));
      });
      var body = node.createTBody();
      items.forEach(function (item) {
        var row = body.insertRow();
        row.insertCell().appendChild(modLink(item));
        columns.forEach(function (c) {
          var cell = row.insertCell();
          cell.className = "pt-hc-version" + (c[2] ? " " + c[2] : "");
          cell.textContent = item[c[1]] || "unknown";
        });
      });
      wrap.appendChild(node);
      list.appendChild(wrap);
    }

    function draw() {
      var q = search.value.trim().toLowerCase();
      function match(item) { return !q || String(item.name).toLowerCase().indexOf(q) !== -1; }
      var newer = outdated.filter(match);
      var gone = unavailable.filter(match);
      list.textContent = "";
      table("Outdated", "check", newer, [["In the collection", "ours"], ["Latest on Nexus", "latest", "is-latest"]]);
      table("No longer published on Nexus", "swap", gone, [["In the collection", "ours"]]);
      if (!newer.length && !gone.length) {
        list.appendChild(el("p", "pt-mu-empty", q ? "Nothing matches." : "Everything is up to date."));
      }
    }
    search.addEventListener("input", draw);
    draw();
  }

  function load(host) {
    // On the admin copy the bot's own file is read, so it is never behind.
    var admin = window.ptHealthAdmin;
    fetch(admin ? admin.url : new URL("health-check/data.json", ROOT), { cache: "no-cache" })
      .then(function (res) {
        if (res.status === 401 && admin) location.href = "/";
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then(function (data) {
        host.textContent = "";
        var collections = data.collections || [];
        if (!collections.length) {
          host.appendChild(el("p", "pt-mu-empty", "No report yet. It appears after the bot's next full check."));
          return;
        }
        collections.forEach(function (block) { render(host, block); });
      })
      .catch(function () {
        host.textContent = "";
        host.appendChild(el("p", "pt-mu-empty", "Couldn't load the health report."));
      });
  }

  function init(root) {
    var host = (root || document).querySelector("[data-pt-health]");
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
