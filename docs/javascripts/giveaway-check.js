// Repeats a giveaway draw in the reader's own browser. Must match the bot's
// services/Giveaways.js: entries ranked by
// sha256("<drand randomness>:<giveaway id>:<member id>"), lowest first.
(function () {
  const hex = async (text) => Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text))))
    .map((b) => b.toString(16).padStart(2, "0")).join("");

  async function draw(ids, randomness, giveaway) {
    const scored = await Promise.all(ids.map(async (id) => [await hex(`${randomness}:${giveaway}:${id}`), id]));
    return scored.sort((a, b) => (a[0] < b[0] ? -1 : 1)).map(([, id]) => id);
  }

  function setUp() {
    const box = document.querySelector("[data-pt-giveaway-check]");
    if (!box || box.dataset.ready) return;
    box.dataset.ready = "1";
    const part = (name) => box.querySelector(`[data-gw="${name}"]`);
    const asked = new URLSearchParams(location.search);
    for (const name of ["id", "round", "winners"]) if (asked.get(name)) part(name).value = asked.get(name);

    const show = (...lines) => part("out").replaceChildren(...lines.map((line) => {
      const p = document.createElement("p");
      p.textContent = line;
      return p;
    }));

    part("go").addEventListener("click", async () => {
      const file = part("file").files[0];
      const giveaway = part("id").value.trim();
      const round = Number(part("round").value);
      if (!file || !giveaway || !round) return show("Choose the entry list and fill in the ID and round.");
      try {
        const ids = (await file.text()).split(/\s+/).filter(Boolean).sort();
        const res = await fetch(`https://api.drand.sh/public/${round}`);
        if (!res.ok) return show("drand hasn't published that round yet.");
        const { randomness } = await res.json();
        const ranking = await draw(ids, randomness, giveaway);
        const count = Math.max(1, Number(part("winners").value) || 1);
        show(
          `Entries: ${ids.length}`,
          `This number was published ${new Date((1595431050 + (round - 1) * 30) * 1000).toLocaleString()}, which should be a minute or so after the end time on the giveaway post.`,
          `Randomness from drand: ${randomness}`,
          ...ranking.slice(0, count).map((id, i) => `${i + 1}. ${id}`),
          "Anyone who had left the server is skipped, and the next in line wins."
        );
      } catch (e) {
        show(`Couldn't check it: ${e.message}`);
      }
    });
  }

  // The site swaps pages without reloading them.
  if (window.document$) window.document$.subscribe(setUp);
  else setUp();
})();
