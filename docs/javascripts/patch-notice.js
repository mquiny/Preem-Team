/* ==========================================================================
   Preem Team — site-wide patch notice (markup in overrides/main.html)
   Dismissing it needs the acknowledge box ticked, and is remembered in
   this browser for every page. The key includes the new patch number, so a
   later patch shows the notice again.
   ========================================================================== */
(function () {
  var KEY = "pt-patch-notice-ack";

  // localStorage can throw (privacy modes, blocked storage); the notice
  // still works then, it just comes back on the next page.
  function read() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }

  function save(version) {
    try { localStorage.setItem(KEY, version); } catch (e) {}
  }

  function init() {
    var notice = document.querySelector("[data-pt-patch-notice]");
    if (!notice || notice.dataset.ptWired) return;
    notice.dataset.ptWired = "true";

    var version = notice.dataset.ptPatchNotice;
    if (read() === version) return;

    var box = notice.querySelector("[data-pt-patch-ack]");
    var button = notice.querySelector("[data-pt-patch-dismiss]");

    box.checked = false;
    button.disabled = true;
    box.addEventListener("change", function () {
      button.disabled = !box.checked;
    });
    button.addEventListener("click", function () {
      save(version);
      notice.hidden = true;
    });

    notice.hidden = false;
  }

  if (typeof document$ !== "undefined") {
    document$.subscribe(init);
  } else {
    document.addEventListener("DOMContentLoaded", init);
  }
})();
