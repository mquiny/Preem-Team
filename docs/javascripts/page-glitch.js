/* ==========================================================================
   Preem Team — "relic malfunction" transition between pages.

   Instant navigation swaps a page's content in place. This plays a short
   glitch over what arrives, after the relic glitches in the game. Usually it
   is the mild one, blue streaks of falling data. Now and then, every fifth to
   eighth page change, it is a full malfunction: red, a double image and a
   jitter. Neither delays the page or strobes, and both are skipped on first
   load and for reduced motion.
   ========================================================================== */
(function () {
  if (typeof document$ === "undefined") return;
  var MILD = { name: "mild", length: 450, gap: 22, strength: 0.5, colours: ["0,246,255", "0,160,255"] };
  var FULL = { name: "full", length: 900, gap: 9, strength: 0.75,
    colours: ["0,246,255", "0,246,255", "60,255,205", "0,150,255", "255,196,80"] };
  var last = null;
  var timer = null;
  var frame = null;
  var untilFull = count();

  // Page changes left before the next full malfunction.
  function count() {
    return 5 + Math.floor(Math.random() * 4);
  }

  // Long soft streaks of light smeared down the screen, sliding as they fade.
  function rain(canvas, kind) {
    var w = (canvas.width = window.innerWidth);
    var h = (canvas.height = window.innerHeight);
    var ctx = canvas.getContext("2d");
    if (!ctx) return;
    var streaks = [];
    for (var x = 0; x < w; x += 3 + Math.random() * kind.gap) {
      // Clumped towards a few places, the way the glitch gathers in patches.
      var thick = Math.sin(x / 130) + Math.sin(x / 47) > 0;
      var colour = kind.colours[Math.floor(Math.random() * kind.colours.length)];
      var length = h * (0.15 + Math.random() * (thick ? 0.8 : 0.35));
      var y = Math.random() * h - length * 0.5;
      var light = ctx.createLinearGradient(0, 0, 0, length);
      light.addColorStop(0, "rgba(" + colour + ",0)");
      light.addColorStop(0.7, "rgba(" + colour + "," + (thick ? 0.85 : 0.5) + ")");
      light.addColorStop(1, "rgba(" + colour + ",0)");
      streaks.push({
        x: Math.round(x), y: y, length: length, light: light,
        width: Math.random() < 0.1 ? 4 : 1 + Math.round(Math.random()),
        speed: h * (0.1 + Math.random() * 0.45)
      });
    }
    var start = performance.now();
    (function draw() {
      var t = (performance.now() - start) / kind.length;
      ctx.clearRect(0, 0, w, h);
      if (t >= 1) return;
      ctx.globalCompositeOperation = "lighter";
      ctx.globalAlpha = kind.strength * Math.min(1, t * 6) * (1 - t * t);
      streaks.forEach(function (s) {
        ctx.save();
        ctx.translate(s.x, s.y + s.speed * t);
        ctx.fillStyle = s.light;
        ctx.fillRect(0, 0, s.width, s.length);
        ctx.restore();
      });
      frame = requestAnimationFrame(draw);
    })();
  }

  function stop() {
    clearTimeout(timer);
    cancelAnimationFrame(frame);
    document.documentElement.classList.remove("pt-glitch-mild", "pt-glitch-full");
    var old = document.querySelector(".pt-relic");
    if (old) old.remove();
  }

  document$.subscribe(function () {
    var here = window.location.pathname;
    var moved = last !== null && here !== last;
    last = here;
    if (!moved || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    stop();
    void document.documentElement.offsetWidth; // restarts it on quick page changes
    untilFull -= 1;
    var kind = untilFull > 0 ? MILD : FULL;
    if (untilFull <= 0) untilFull = count();
    document.documentElement.classList.add("pt-glitch-" + kind.name);

    var overlay = document.createElement("div");
    overlay.className = "pt-relic pt-relic-" + kind.name;
    overlay.setAttribute("aria-hidden", "true");
    var canvas = document.createElement("canvas");
    overlay.appendChild(canvas);
    document.body.appendChild(overlay);
    rain(canvas, kind);

    timer = setTimeout(stop, kind.length);
  });
})();
