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

1. The draw uses [drand](https://drand.love), a public random number that several independent organisations make together, so nobody, us included, can know or choose it beforehand.
2. It always takes the first number published a minute or more after the end time shown on the giveaway post, so it can't be picked to suit anyone.
3. Every entry is scored from that number, the giveaway and the member's Discord ID. The lowest score wins.

The entry list is attached to the message announcing the winner. Check that your
ID is on it, and that it has as many entries as the closed button on the
giveaway post shows.

<div class="pt-gw" data-pt-giveaway-check markdown="0">
  <p><label>Entry list (the .txt file on the winner message)<br><input type="file" data-gw="file" accept=".txt,text/plain"></label></p>
  <p><label>Giveaway ID<br><input type="text" data-gw="id"></label></p>
  <p><label>drand round<br><input type="number" data-gw="round"></label></p>
  <p><label>How many places to show<br><input type="number" data-gw="winners" value="1" min="1"></label></p>
  <p><button type="button" class="md-button md-button--primary" data-gw="go">Check the draw</button></p>
  <div data-gw="out" role="status"></div>
</div>
