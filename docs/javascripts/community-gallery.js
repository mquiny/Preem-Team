/* ==========================================================================
   Preem Team — full-screen picture viewer for the Community page.
   Click a picture to open it; click again for actual size and scroll around;
   arrows move between the pictures of the same entry.
   ========================================================================== */
(function () {
  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function open(shots, start) {
    var index = start;
    var dialog = el("dialog", "pt-viewer");
    var bar = el("div", "pt-viewer-bar");
    var count = el("span", "pt-viewer-count");
    var zoom = el("button", "pt-viewer-btn");
    var close = el("button", "pt-viewer-btn", "Close");
    var stage = el("div", "pt-viewer-stage");
    var img = el("img", "off-glb");
    var prev = el("button", "pt-viewer-arrow pt-viewer-prev", "‹");
    var next = el("button", "pt-viewer-arrow pt-viewer-next", "›");
    [zoom, close, prev, next].forEach(function (b) { b.type = "button"; });
    prev.setAttribute("aria-label", "Previous picture");
    next.setAttribute("aria-label", "Next picture");

    function setZoom(full) {
      dialog.classList.toggle("pt-viewer--full", full);
      zoom.textContent = full ? "Fit to screen" : "Actual size";
      if (full) {
        // Start in the middle, where the face usually is.
        stage.scrollLeft = (stage.scrollWidth - stage.clientWidth) / 2;
        stage.scrollTop = (stage.scrollHeight - stage.clientHeight) / 3;
      }
    }

    function show(i) {
      index = (i + shots.length) % shots.length;
      img.src = shots[index].src;
      img.alt = shots[index].alt;
      count.textContent = "Picture " + (index + 1) + " of " + shots.length;
      setZoom(false);
    }

    zoom.addEventListener("click", function () { setZoom(!dialog.classList.contains("pt-viewer--full")); });
    img.addEventListener("click", function () { zoom.click(); });
    close.addEventListener("click", function () { dialog.close(); });
    prev.addEventListener("click", function () { show(index - 1); });
    next.addEventListener("click", function () { show(index + 1); });
    stage.addEventListener("click", function (e) { if (e.target === stage) dialog.close(); });
    dialog.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") show(index - 1);
      if (e.key === "ArrowRight") show(index + 1);
    });
    dialog.addEventListener("close", function () { dialog.remove(); });

    bar.appendChild(count);
    bar.appendChild(zoom);
    bar.appendChild(close);
    stage.appendChild(img);
    dialog.appendChild(bar);
    dialog.appendChild(stage);
    if (shots.length > 1) {
      dialog.appendChild(prev);
      dialog.appendChild(next);
    }
    document.body.appendChild(dialog);
    dialog.showModal();
    show(index);
  }

  document.addEventListener("click", function (e) {
    var shot = e.target.closest && e.target.closest("[data-pt-shot]");
    if (!shot) return;
    var all = Array.prototype.slice.call(shot.closest(".pt-gallery").querySelectorAll("[data-pt-shot]"));
    var shots = all.map(function (button) {
      var img = button.querySelector("img");
      var src = img.getAttribute("src") || img.getAttribute("data-src");
      return { src: new URL(src, document.baseURI).href, alt: img.alt };
    });
    open(shots, all.indexOf(shot));
  });
})();
