/* ==========================================================================
   Preem Team — site notices
   The notices above every page title come from notices.json, which is edited
   in the Admin Panel. They show in the order listed there. A notice with an
   "until" date stops showing after it. Dismissals are remembered in this
   browser; raising a notice's "rev" brings it back.
   ========================================================================== */
(function () {
  var STORE = "pt-notices-dismissed";
  // The site's front page, worked out from where this script was loaded.
  var ROOT = new URL("../", document.currentScript.src);
  var loaded = null;

  // localStorage can throw (privacy modes, blocked storage); notices still
  // work then, dismissed ones just come back on the next page.
  function dismissed() {
    try { return JSON.parse(localStorage.getItem(STORE)) || {}; } catch (e) { return {}; }
  }

  function isDismissed(notice) {
    if (dismissed()[notice.id] >= notice.rev) return true;
    // People who dismissed the 2.51 notice before it moved here.
    try {
      return notice.id === "patch-2-51" && notice.rev === 1 && localStorage.getItem("pt-patch-notice-ack") === "2.51";
    } catch (e) { return false; }
  }

  function dismiss(notice) {
    var all = dismissed();
    all[notice.id] = notice.rev;
    try { localStorage.setItem(STORE, JSON.stringify(all)); } catch (e) {}
  }

  function make(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  // **bold** and [words](link). Everything else is shown as typed.
  function inline(into, text) {
    var pattern = /\*\*([\s\S]+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;
    var last = 0;
    var m;
    while ((m = pattern.exec(text))) {
      into.append(text.slice(last, m.index));
      last = pattern.lastIndex;
      if (m[1]) {
        var bold = make("strong");
        // A fresh pass, so a link can sit inside bold.
        var end = pattern.lastIndex;
        inline(bold, m[1]);
        pattern.lastIndex = end;
        into.append(bold);
        continue;
      }
      var url = null;
      try { url = new URL(m[3], ROOT); } catch (e) {}
      if (url && /^(https?|mailto):$/.test(url.protocol)) {
        var a = make("a", "", m[2]);
        a.href = url.href;
        into.append(a);
      } else {
        into.append(m[2]);
      }
    }
    into.append(text.slice(last));
  }

  // Blank lines separate paragraphs; lines starting "- " make a list.
  function message(into, text) {
    String(text || "").split(/\n\s*\n/).forEach(function (part) {
      var lines = part.split("\n").filter(function (l) { return l.trim(); });
      if (!lines.length) return;
      if (lines.every(function (l) { return /^\s*- /.test(l); })) {
        var list = make("ul");
        lines.forEach(function (l) {
          var item = make("li");
          inline(item, l.replace(/^\s*- /, ""));
          list.append(item);
        });
        into.append(list);
        return;
      }
      var p = make("p");
      lines.forEach(function (l, i) {
        if (i) p.append(make("br"));
        inline(p, l);
      });
      into.append(p);
    });
  }

  // One notice as it appears on the page. The Admin Panel uses this for its
  // preview too, where Dismiss does nothing.
  function build(notice, preview) {
    var box = make(notice.collapsible ? "details" : "div", "pt-notice pt-notice--" + notice.style);
    if (notice.collapsible) box.open = true;
    box.append(make(notice.collapsible ? "summary" : "p", "pt-notice-title", notice.title));
    var body = make("div", "pt-notice-body");
    message(body, notice.message);

    if (notice.dismiss !== "no") {
      var button = make("button", "pt-notice-dismiss", "Dismiss");
      button.type = "button";
      if (notice.dismiss === "confirm") {
        var label = make("label", "pt-notice-ack");
        var tick = make("input");
        tick.type = "checkbox";
        tick.addEventListener("change", function () { button.disabled = !tick.checked; });
        label.append(tick, " " + (notice.confirmText || "I've read this"));
        button.disabled = true;
        body.append(label);
      }
      button.addEventListener("click", function () {
        if (preview) return;
        dismiss(notice);
        box.remove();
      });
      body.append(button);
    }
    box.append(body);
    return box;
  }

  function showing(notice) {
    if (notice.until && Date.parse(notice.until) <= Date.now()) return false;
    return notice.dismiss === "no" || !isDismissed(notice);
  }

  function init() {
    var holder = document.getElementById("pt-notices");
    if (!holder || holder.dataset.ptWired) return;
    holder.dataset.ptWired = "true";
    if (!loaded) {
      loaded = fetch(new URL("notices.json", ROOT), { cache: "no-cache" })
        .then(function (res) { return res.ok ? res.json() : { notices: [] }; });
    }
    loaded.then(function (data) {
      (data.notices || []).filter(showing).forEach(function (n) { holder.append(build(n)); });
    }).catch(function () { loaded = null; });
  }

  window.ptNotices = { build: build };

  if (typeof document$ !== "undefined") {
    document$.subscribe(init);
  } else {
    document.addEventListener("DOMContentLoaded", init);
  }
})();
