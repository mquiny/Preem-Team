// The logo's lettering on the navigation links: each word starts with a block
// letter ("The Team" has one only, at its start). In the Inversionz font the block letters are the lowercase ones, so
// CSS shows the word in capitals and this marks the first letter to be
// lowercase. The text itself is unchanged, which other scripts rely on.
(function () {
  function mark(link) {
    if (link.querySelector(".pt-first")) return;
    Array.prototype.slice.call(link.childNodes).forEach(function (node) {
      if (node.nodeType !== 3 || !node.textContent.trim()) return;
      // One wrapper, so a flex link does not swallow the spaces between words.
      var out = document.createElement("span");
      var once = node.textContent.trim() === "The Team";
      var marked = false;
      node.textContent.split(/(\s+)/).forEach(function (word) {
        if (!word.trim() || (once && marked)) return out.appendChild(document.createTextNode(word));
        marked = true;
        var first = document.createElement("span");
        first.className = "pt-first";
        first.textContent = word.charAt(0);
        out.appendChild(first);
        out.appendChild(document.createTextNode(word.slice(1)));
      });
      link.replaceChild(out, node);
    });
  }

  function start() {
    document.querySelectorAll(".pt-header-tabs-slot .md-tabs__link").forEach(mark);
  }

  if (typeof document$ !== "undefined") document$.subscribe(start);
  else document.addEventListener("DOMContentLoaded", start);
})();
