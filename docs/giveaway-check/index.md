---
title: Check a giveaway draw
description: Check for yourself that a Preem Team giveaway was drawn fairly.
search:
  exclude: true
noindex: true
---

# GIVEAWAY CHECK // FAIR DRAW

Check for yourself that a giveaway was drawn fairly. Nothing you choose here is
sent anywhere.

**How the draw works**

1. When a giveaway is posted, it names a future **drand round**. [drand](https://drand.love) is a public random number that several independent organisations make together, so nobody, us included, can know or choose it beforehand.
2. When entries close, the bot posts the **entry list** and its **fingerprint**, before that number exists. Changing the list afterwards would change the fingerprint.
3. Every entry is scored from the random number, the giveaway and the member's Discord ID. The lowest score wins.

<div class="pt-gw" data-pt-giveaway-check markdown="0">
  <p><label>Entry list (the .txt file under "Entries are closed")<br><input type="file" data-gw="file" accept=".txt,text/plain"></label></p>
  <p><label>Giveaway ID<br><input type="text" data-gw="id"></label></p>
  <p><label>drand round<br><input type="number" data-gw="round"></label></p>
  <p><label>How many places to show<br><input type="number" data-gw="winners" value="1" min="1"></label></p>
  <p><button type="button" class="md-button md-button--primary" data-gw="go">Check the draw</button></p>
  <div data-gw="out" role="status"></div>
</div>
