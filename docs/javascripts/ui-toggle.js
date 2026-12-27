// Switches between the current design (site root) and the new one being tried
// out under /preview/. Both builds load this file; see .github/workflows/pages.yml.
// The choice made with the button is kept in this browser, so later visits to an
// ordinary link open the new design for people who picked it.
(function () {
  var ROOT = new URL("../", document.currentScript.src);
  var inPreview = /\/preview\/$/.test(ROOT.pathname);

  var KEY = "pt-ui-look";

  // Storage can be blocked, in which case the choice just isn't kept.
  function choice() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }

  function choose(look) {
    try { localStorage.setItem(KEY, look); } catch (e) {}
  }

  function otherSide() {
    var here = window.location;
    var page = here.pathname.slice(ROOT.pathname.length);
    var base = inPreview ? ROOT.pathname.replace(/preview\/$/, "") : ROOT.pathname + "preview/";
    return base + page + here.search + here.hash;
  }

  function link(text, href, className) {
    var a = document.createElement("a");
    a.textContent = text;
    a.href = href;
    a.className = className;
    return a;
  }

  function show() {
    var old = document.querySelector(".pt-ui-toggle");
    if (old) old.remove();
    var box = document.createElement("div");
    box.className = "pt-ui-toggle";
    var swap = link(inPreview ? "Old look" : "Try the new look", otherSide(), "pt-ui-toggle-swap");
    // Work the address out again on click, so #anchors added since are kept.
    swap.addEventListener("click", function () {
      choose(inPreview ? "current" : "new");
      swap.href = otherSide();
    });
    box.appendChild(swap);
    if (inPreview) {
      var tell = link("Give feedback", "https://discord.gg/QvYzYZFmnE", "pt-ui-toggle-feedback");
      tell.target = "_blank";
      tell.rel = "noopener";
      box.appendChild(tell);
    }
    document.body.appendChild(box);
  }

  // Only offer the switch where there is a new design to switch to.
  function start() {
    if (inPreview) return show();
    fetch(new URL("preview/", ROOT), { method: "HEAD" }).then(function (res) {
      if (!res.ok) return;
      // Only ever towards the new design: a shared /preview/ link stays put.
      if (choice() === "new") return window.location.replace(otherSide());
      show();
    }).catch(function () {});
  }

  if (typeof document$ !== "undefined") document$.subscribe(start);
  else document.addEventListener("DOMContentLoaded", start);
})();
