// Inversionz gives every letter the same width, so a thin "I" sits in a wide
// gap. Wrap each I in the top links and page titles so CSS can close it up.
(function () {
  "use strict";

  function narrow(element) {
    Array.from(element.childNodes).forEach(function (node) {
      if (node.nodeType !== 3 || !/i/i.test(node.nodeValue)) return;
      // One wrapper, so a flex link still sees a single item with its spaces.
      var wrapper = document.createElement("span");
      node.nodeValue.split(/(i)/i).forEach(function (part) {
        if (!part) return;
        if (part.toLowerCase() !== "i") {
          wrapper.appendChild(document.createTextNode(part));
          return;
        }
        var thin = document.createElement("span");
        thin.className = "pt-i";
        thin.textContent = part;
        wrapper.appendChild(thin);
      });
      element.replaceChild(wrapper, node);
    });
  }

  function run() {
    document
      .querySelectorAll(".pt-header-tabs-slot .md-tabs__link, .md-content h1")
      .forEach(narrow);
  }

  if (typeof document$ !== "undefined") document$.subscribe(run);
  else document.addEventListener("DOMContentLoaded", run);
})();
