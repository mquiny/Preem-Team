/* ==========================================================================
   Preem Team — the question-by-question troubleshooter on /troubleshooting/.
   Everything it can ask or suggest is in troubleshooting/questions.json. A
   node is either a question ({ q, hint, a: [[answer, next node]] }), a dead
   end ({ stop }) or a probable cause ({ cause, why, steps, links, show, then }),
   where `then` is what to try if that didn't fix it (the "ask" node when left
   out). Text may use **bold**, `code` and [links](address). Addresses are
   relative to /troubleshooting/. Answers are kept while the tab is open, so
   following a guide and coming back doesn't start again.
   ========================================================================== */
(function () {
  var DISCORD = "https://discord.gg/QvYzYZFmnE";

  // Filled from troubleshooting/questions.json, which staff edit in the Admin
  // Panel.
  var NODES = null;

  var KEY = "pt-fix";

  function el(tag, className, html) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (html !== undefined) node.innerHTML = html;
    return node;
  }

  // The only formatting the questions file can ask for. Everything else is
  // shown exactly as typed.
  function rich(text) {
    return String(text || "")
      .replace(/[&<>"]/g, function (c) { return "&#" + c.charCodeAt(0) + ";"; })
      .replace(/\\`/g, "&#96;")
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>")
      .replace(/\[([^\]]+)\]\(((?:https:\/\/|\.\.?\/|[a-z_]+\/)[^)\s]*)\)/g, '<a href="$2">$1</a>');
  }

  function button(text, onClick, className) {
    var b = el("button", className || "pt-fix-answer");
    b.type = "button";
    b.textContent = text;
    b.addEventListener("click", onClick);
    return b;
  }

  // The current game version and revision, as the bar under the header shows
  // them (javascripts/header-stats.js reads the Changelog and Nexus Mods).
  function stat(name) {
    var box = document.querySelector('.pt-header-stats [data-pt-stat="' + name + '"] b');
    var value = box ? box.textContent.trim() : "";
    return /^\d[\d.]*$/.test(value) ? value : "";
  }

  // Wording with today's numbers in it, or the plain wording until they have
  // arrived (or if they can't be fetched).
  function fill(live, plain) {
    if (!live) return plain;
    var known = true;
    var text = live.replace(/\{(\w+)\}/g, function (_, name) {
      var value = stat(name);
      if (!value) known = false;
      return value;
    });
    return known ? text : plain;
  }

  function question(node) {
    return fill(node.live, node.q);
  }

  // Each step back through the questions: { from: node, answer: text, to: node }.
  function load() {
    try {
      var path = JSON.parse(window.sessionStorage.getItem(KEY) || "[]");
      var good = path.every(function (s, i) {
        return NODES[s.from] && NODES[s.to] && s.from === (i ? path[i - 1].to : "platform");
      });
      return good ? path : [];
    } catch (e) {
      return [];
    }
  }

  function save(path) {
    try {
      window.sessionStorage.setItem(KEY, JSON.stringify(path));
    } catch (e) { /* private browsing: it just won't be remembered */ }
  }

  // What to paste into Discord.
  function report(path) {
    var lines = ["**Troubleshooter answers**"];
    path.forEach(function (step) {
      var node = NODES[step.from];
      if (node.q) lines.push("- " + question(node) + " " + step.answer);
      else lines.push("- Tried: " + node.cause);
    });
    lines.push("", "Game version: ", "Collection revision: ", "Steps to reproduce: ", "Own mods added: ", "New or existing save: ", "CPU / GPU / RAM: ");
    return lines.join("\n");
  }

  // The guides' "Show me" drop down. Pictures are only fetched once it's opened.
  function showMe(pictures) {
    var box = el("details", "example");
    box.append(el("summary", "", "📷 Show me"));
    pictures.forEach(function (picture) {
      var img = el("img");
      img.loading = "lazy";
      img.src = picture[0];
      img.alt = picture[1];
      var figure = el("figure");
      var full = el("a");
      full.href = picture[0];
      full.target = "_blank";
      full.append(img);
      figure.append(full, el("figcaption", "", rich(picture[1]) + " (click to enlarge)"));
      box.append(figure);
    });
    return box;
  }

  function linkRow(list) {
    var row = el("div", "pt-fix-links");
    list.forEach(function (l) {
      var a = el("a");
      a.href = l[1];
      a.textContent = l[0];
      if (/^https:/.test(l[1])) {
        a.target = "_blank";
        a.rel = "noopener";
      }
      row.append(a);
    });
    return row;
  }

  function start(root) {
    var path = load();
    var solved = false;

    function go(from, answer, to) {
      path.push({ from: from, answer: answer, to: to });
      draw(true);
    }

    function draw(moved) {
      save(path);
      var id = path.length ? path[path.length - 1].to : "platform";
      var node = NODES[id];
      var card = el("section", "pt-fix-card");
      var title = el("h2", "pt-fix-title");
      title.tabIndex = -1;

      if (solved) {
        title.textContent = "Preem. Glad that's sorted.";
        card.append(title, el("p", "", "Enjoy Night City, choom."));
      } else if (node.q) {
        title.textContent = question(node);
        card.append(title);
        if (node.hint) card.append(el("p", "pt-fix-hint", rich(fill(node.liveHint, node.hint))));
        var answers = el("div", "pt-fix-answers");
        node.a.forEach(function (a) {
          answers.append(button(a[0], function () { go(id, a[0], a[1]); }));
        });
        if (node.links) card.append(linkRow(node.links));
        card.append(answers);
      } else if (node.stop) {
        title.textContent = node.stop;
        card.append(title, el("p", "pt-fix-hint", rich(node.why)), el("p", "pt-fix-hint", rich(node.next)), linkRow(node.links || []));
      } else if (node.ask) {
        title.textContent = "Ask us in Discord";
        var text = el("textarea", "pt-fix-report");
        text.rows = 12;
        text.value = report(path);
        text.setAttribute("aria-label", "Your report, ready to paste into Discord");
        var copy = button("Copy", function () {
          text.select();
          navigator.clipboard.writeText(text.value).then(function () { copy.textContent = "Copied"; });
        }, "pt-fix-yes");
        var open = el("a", "pt-fix-no", "Open Discord");
        open.href = DISCORD;
        open.target = "_blank";
        open.rel = "noopener";
        var row = el("div", "pt-fix-row");
        row.append(copy, open);
        card.append(title, el("p", "", "Fill in the blanks, copy it and post it with any screenshots."), text, row);
      } else {
        title.textContent = node.cause;
        card.append(el("p", "pt-fix-label", "Probable cause"), title);
        if (node.why) card.append(el("p", "", rich(node.why)));
        var steps = el("ol");
        (node.steps || []).forEach(function (s) { steps.append(el("li", "", rich(s))); });
        card.append(steps);
        if (node.show) card.append(showMe(node.show));
        if (node.links) card.append(linkRow(node.links));
        var fixed = el("div", "pt-fix-row");
        fixed.append(
          el("span", "", "Did that fix it?"),
          button("Yes", function () { solved = true; draw(true); }, "pt-fix-yes"),
          button("No", function () { go(id, "No", node.then || "ask"); }, "pt-fix-no")
        );
        card.append(fixed);
      }

      var nav = el("div", "pt-fix-nav");
      if (path.length) {
        card.prepend(button("← Back", function () {
          if (solved) solved = false;
          else path.pop();
          draw(true);
        }, "pt-fix-back"));
        nav.append(button("Start again", function () { solved = false; path = []; draw(true); }, "pt-fix-link"));
      }
      root.replaceChildren(card, nav);
      // Keeps keyboard and screen reader users with the new question.
      if (moved) title.focus({ preventScroll: false });
    }

    draw(false);

    // The numbers can arrive after the question is already showing.
    var bar = document.querySelector(".pt-header-stats");
    if (!bar) return;
    var watcher = new MutationObserver(function () {
      if (!root.isConnected) return watcher.disconnect();
      var node = NODES[path.length ? path[path.length - 1].to : "platform"];
      var title = root.querySelector(".pt-fix-title");
      if (solved || !title) return;
      if (node.live) title.textContent = question(node);
      var hint = root.querySelector(".pt-fix-hint");
      if (node.liveHint && hint) hint.innerHTML = rich(fill(node.liveHint, node.hint));
    });
    watcher.observe(bar, { childList: true, characterData: true, subtree: true });
  }

  // Open entries from the Known Issues page, which the Discord bot keeps current.
  function showKnownIssues(box) {
    fetch("known_issues/")
      .then(function (res) { return res.ok ? res.text() : ""; })
      .then(function (html) {
        var found = new DOMParser().parseFromString(html, "text/html").querySelectorAll("article details.warning > summary");
        if (!found.length) return;
        var list = el("ul");
        found.forEach(function (summary) {
          var a = el("a");
          a.href = "known_issues/";
          a.textContent = summary.textContent.trim();
          var li = el("li");
          li.append(a);
          list.append(li);
        });
        box.replaceChildren(el("p", "pt-fix-label", "Known issues right now"), list);
        box.hidden = false;
      })
      .catch(function () { /* the questions work without it */ });
  }

  function init() {
    var root = document.querySelector("[data-pt-fix]");
    if (!root || root.dataset.ready) return;
    root.dataset.ready = "true";
    fetch("questions.json", { cache: "no-cache" })
      .then(function (res) { if (!res.ok) throw new Error(); return res.json(); })
      .then(function (nodes) { NODES = nodes; start(root); })
      .catch(function () {
        root.textContent = "The questions couldn't be loaded. Reload the page, or ask us in Discord.";
      });
    var known = document.querySelector("[data-pt-fix-known]");
    if (known) showKnownIssues(known);
  }

  if (typeof document$ !== "undefined") {
    document$.subscribe(init);
  } else {
    document.addEventListener("DOMContentLoaded", init);
  }
})();
