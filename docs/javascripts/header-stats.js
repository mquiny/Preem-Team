// Fills the tab under the header: the game version from the changelog, the
// revision and mod count from Nexus, and the Discord member count. All public,
// read by the visitor's browser and kept for ten minutes.
(function () {
  var ROOT = new URL("../", document.currentScript.src);
  var KEY = "pt-header-stats";
  var KEEP_MS = 10 * 60 * 1000;
  var loading = null;

  function json(url, options) {
    return fetch(url, options).then(function (res) {
      if (!res.ok) throw new Error(res.status);
      return res.json();
    });
  }

  function game() {
    return fetch(new URL("changelog/", ROOT), { cache: "no-cache" })
      .then(function (res) { return res.text(); })
      .then(function (html) {
        var page = new DOMParser().parseFromString(html, "text/html");
        var card = page.querySelector('[data-pt-changelog-open="changelog-current-buqwx3"] .pt-changelog-card-date');
        var found = card && /CP2077 ([\d.]+)/.exec(card.textContent);
        return { game: found ? found[1] : null };
      });
  }

  function nexus() {
    var query = '{ collection(slug: "buqwx3", domainName: "cyberpunk2077", viewAdultContent: true) { latestPublishedRevision { revisionNumber modCount } } }';
    return json("https://api.nexusmods.com/v2/graphql", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query: query })
    }).then(function (data) {
      var latest = data.data.collection.latestPublishedRevision;
      return { revision: latest.revisionNumber, mods: latest.modCount };
    });
  }

  function members() {
    return json("https://discord.com/api/v10/invites/QvYzYZFmnE?with_counts=true")
      .then(function (data) { return { members: data.approximate_member_count }; });
  }

  function saved() {
    try {
      var kept = JSON.parse(sessionStorage.getItem(KEY));
      return kept && Date.now() - kept.at < KEEP_MS ? kept.values : null;
    } catch (e) { return null; }
  }

  function show(values) {
    Object.keys(values).forEach(function (name) {
      var value = values[name];
      var box = document.querySelector('.pt-header-stats [data-pt-stat="' + name + '"] b');
      if (box && value !== null && value !== undefined) {
        box.textContent = name === "game" ? value : Number(value).toLocaleString("en-GB");
      }
    });
  }

  function update() {
    var link = document.querySelector('.pt-header-stats [data-pt-stat="game"]');
    if (!link) return;
    // The header stays put between pages, so a relative address would drift.
    link.href = new URL("changelog/", ROOT).href;
    var values = saved();
    if (values) return show(values);
    if (loading) return;
    var found = {};
    loading = Promise.all([game(), nexus(), members()].map(function (part) {
      return part.then(function (some) {
        Object.assign(found, some);
        show(some);
      }).catch(function () { found.failed = true; });
    })).then(function () {
      loading = null;
      if (found.failed) return;
      try { sessionStorage.setItem(KEY, JSON.stringify({ at: Date.now(), values: found })); } catch (e) {}
    });
  }

  if (typeof document$ !== "undefined") document$.subscribe(update);
  else document.addEventListener("DOMContentLoaded", update);
})();
