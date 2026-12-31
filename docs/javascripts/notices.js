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

  // **bold**, *italic*, __underline__, `code` and [words](link), and
  // {small}, {large} or {huge} round words that end {/small} etc. Everything
  // else is shown as typed.
  function inline(into, text) {
    var pattern = /`([^`]+)`|\*\*([\s\S]+?)\*\*|__([\s\S]+?)__|\*([^*\n]+)\*|\[([^\]]+)\]\(([^)\s]+)\)|\{(small|large|huge)\}([\s\S]+?)\{\/\7\}/g;
    var last = 0;
    var m;
    while ((m = pattern.exec(text))) {
      into.append(text.slice(last, m.index));
      last = pattern.lastIndex;
      var end = last;
      if (m[1]) {
        into.append(make("code", "", m[1]));
      } else if (m[2] || m[3] || m[4]) {
        var mark = make(m[2] ? "strong" : m[3] ? "u" : "em");
        // A fresh pass, so a link can sit inside bold.
        inline(mark, m[2] || m[3] || m[4]);
        into.append(mark);
      } else if (m[7]) {
        var sized = make("span", "pt-notice-size-" + m[7]);
        inline(sized, m[8]);
        into.append(sized);
      } else {
        var url = null;
        try { url = new URL(m[6], ROOT); } catch (e) {}
        if (url && /^(https?|mailto):$/.test(url.protocol)) {
          var a = make("a");
          a.href = url.href;
          inline(a, m[5]);
          into.append(a);
        } else {
          into.append(m[5]);
        }
      }
      pattern.lastIndex = end;
    }
    into.append(text.slice(last));
  }

  // Blank lines separate paragraphs; lines starting "- " or "1. " make a list.
  // Everything is centred; a paragraph starting ":left:" or ":right:" isn't.
  function message(into, text) {
    String(text || "").split(/\n\s*\n/).forEach(function (part) {
      var align = /^\s*:(left|center|right): ?/.exec(part);
      if (align) part = part.slice(align[0].length);
      var side = align ? "pt-notice-" + align[1] : "";
      var lines = part.split("\n").filter(function (l) { return l.trim(); });
      if (!lines.length) return;
      var numbered = lines.every(function (l) { return /^\s*\d+\. /.test(l); });
      if (numbered || lines.every(function (l) { return /^\s*- /.test(l); })) {
        var list = make(numbered ? "ol" : "ul", side);
        lines.forEach(function (l) {
          var item = make("li");
          inline(item, l.replace(/^\s*(- |\d+\. )/, ""));
          list.append(item);
        });
        into.append(list);
        return;
      }
      var p = make("p", side);
      lines.forEach(function (l, i) {
        if (i) p.append(make("br"));
        inline(p, l);
      });
      into.append(p);
    });
  }

  // The pictures that can go before a title, each drawn as lines on a 24x24
  // grid. The Admin Panel offers these and draws them on Nexus images too.
  var ICONS = {
    warning: ["Warning", "M12 3 22 20H2Z M12 9v5 M12 17v.01"],
    alert: ["Exclamation", "M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20 M12 7v6 M12 16.5v.01"],
    tick: ["Tick", "M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20 M7 12.5l3.5 3.5L17 9"],
    cross: ["Cross", "M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20 M8.5 8.5l7 7 M15.5 8.5l-7 7"],
    question: ["Question", "M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20 M9.2 9.2a2.9 2.9 0 1 1 4.1 3.1c-.9.5-1.3 1-1.3 2.1 M12 17.4v.01"],
    info: ["Information", "M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20 M12 11v6 M12 7.5v.01"],
    chip: ["Chip", "M6 6h12v12H6Z M9.5 9.5h5v5h-5Z M9 2v4 M15 2v4 M9 18v4 M15 18v4 M2 9h4 M2 15h4 M18 9h4 M18 15h4"],
    megaphone: ["Megaphone", "M3 10v4h4l10 5V5L7 10Z M7 14l1.5 6h3L10 15.5 M20.5 9.5v5"],
    bell: ["Bell", "M6 16v-5a6 6 0 0 1 12 0v5l2 2H4Z M10 21h4"],
    wrench: ["Wrench", "M21 7.5a5 5 0 0 1-6.7 5.7L7 20.5a2.1 2.1 0 0 1-3-3l7.3-7.3A5 5 0 0 1 17 3.5l-3 3 .5 3 3 .5Z"],
    clock: ["Clock", "M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20 M12 6.5V12l4 2.5"],
    download: ["Download", "M12 3v12 M7 10.5l5 5 5-5 M4 20h16"],
    star: ["Star", "M12 3l2.7 5.8 6.3.8-4.6 4.4 1.2 6.3L12 17.2l-5.6 3.1L7.6 14 3 9.6l6.3-.8Z"],
    heart: ["Heart", "M12 20 4.5 12.5a4.9 4.9 0 0 1 7.5-6.2 4.9 4.9 0 0 1 7.5 6.2Z"],
    lock: ["Lock", "M5 11h14v10H5Z M8 11V7.5a4 4 0 0 1 8 0V11"]
  };

  function icon(name) {
    var ns = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("class", "pt-notice-icon");
    svg.setAttribute("aria-hidden", "true");
    var path = document.createElementNS(ns, "path");
    path.setAttribute("d", ICONS[name][1]);
    svg.appendChild(path);
    return svg;
  }

  // One notice as it appears on the page. The Admin Panel uses this for its
  // preview too, where Dismiss does nothing.
  function build(notice, preview) {
    var box = make(notice.collapsible ? "details" : "div", "pt-notice pt-notice--" + notice.style);
    if (notice.collapsible) box.open = true;
    var title = make(notice.collapsible ? "summary" : "p", "pt-notice-title",
      // Alignment codes belong in the message; titles are always centred.
      String(notice.title).replace(/^\s*(:(left|center|right):\s*)+/, ""));
    // Without a choice, a notice keeps the theme's own icon.
    if (notice.icon) {
      box.classList.add("pt-notice--icon");
      if (ICONS.hasOwnProperty(notice.icon)) title.prepend(icon(notice.icon));
    }
    box.append(title);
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
    // Prepared in the Admin Panel, not published yet.
    if (notice.pending) return false;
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

  window.ptNotices = { build: build, icons: ICONS, icon: icon };

  if (typeof document$ !== "undefined") {
    document$.subscribe(init);
  } else {
    document.addEventListener("DOMContentLoaded", init);
  }
})();
