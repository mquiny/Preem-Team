// Switches between the current design (site root) and the new one being tried
// out under /preview/. Both builds load this file; see .github/workflows/pages.yml.
(function () {
  var ROOT = new URL("../", document.currentScript.src);
  var inPreview = /\/preview\/$/.test(ROOT.pathname);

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
    swap.addEventListener("click", function () { swap.href = otherSide(); });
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
      if (res.ok) show();
    }).catch(function () {});
  }

  if (typeof document$ !== "undefined") document$.subscribe(start);
  else document.addEventListener("DOMContentLoaded", start);
})();
