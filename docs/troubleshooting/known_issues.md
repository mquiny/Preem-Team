---
title: Known Issues
description: Currently known issues with the Preem Team collection, and their resolution status.
---

# KNOWN ISSUES // TRACKING

> `> INITIATING SETUP SEQUENCE...`
> `> STATUS: MONITORING`

A running log of issues the team is already aware of, posted here as soon
as we've confirmed them, so you know it's a known problem and not
something unique to your setup. Resolved issues are kept below for
reference.

!!! info "Not seeing your issue here?"
    This list only covers *known, confirmed* issues. For troubleshooting
    steps or to report something new, see
    [Common Problems](common_problems.md) or
    [create a GitHub Issue](https://github.com/mquiny/Preem-Team/issues/new/choose).

## Open Issues

<!-- KNOWN-ISSUES:OPEN:START -->

<!-- KNOWN-ISSUE:p-a1efc1d00a:START -->
??? warning "Don't own the Phantom Liberty DLC?"
    If you don't own the Phantom Liberty DLC you will experience crashing when trying to boot the game, if this is happening disable [this mod](https://www.nexusmods.com/cyberpunk2077/mods/22696).

    *Posted January 1, 2027*
<!-- KNOWN-ISSUE:p-a1efc1d00a:END -->

<!-- KNOWN-ISSUE:p-ef304d01fc:START -->
??? warning "Glamdoc menus not working (game version 2.5)"
    The Glamdoc menus aren't working for some players.

    If this is happening to you, **remove all your clothing** on your V in the inventory and wardrobe, then visit the Glamdoc. Once finished, you are safe to re-equip your clothing.

    We recommend saving your outfit in the wardrobe so you can quickly re-equip it. You can also save a "nude" outfit to ease swapping back and forth until the issue is resolved.

    *Posted December 14, 2026*
<!-- KNOWN-ISSUE:p-ef304d01fc:END -->

<!-- KNOWN-ISSUE:1549485319810973839:START -->
??? warning "Known Vanilla Issue: During the quest 'Never Fade Away'"
    - There is a well known vanilla bug, where dying at any gun fight sequence of the quest, will cause you to crash (Flatline error) upon loading the save. Unfortunately this issue cannot be solved, and will require you to load a save before diving into the NET with Mamam Brigette
    - The Fix: Set the difficulty to Easy just before diving into the Net in the Voodoo Boys hideout. And avoid dying during the quest. Turn difficulty back to Very hard once the quest is over and you're back at the VDB Hideout.

    *Posted September 15, 2026. [View original message](https://discord.com/channels/1543366600525217802/1547734597091987517/1549485319810973839)*
<!-- KNOWN-ISSUE:1549485319810973839:END -->

<!-- KNOWN-ISSUES:OPEN:END -->

## Resolved Issues

<!-- KNOWN-ISSUES:RESOLVED:START -->

<!-- KNOWN-ISSUE:p-dfdc57b3e0:START -->
??? success "Stuck waiting for a phone call (game version 2.5)"
    You can get stuck waiting for a phone call from Takemura in the early game. If this happens, follow these steps.

    1. Open your **Cyber Engine Tweaks** window with your chosen hotkey
    2. Open the console by clicking the **"Console"** button in the CET window
    3. Input the following command and press ++enter++:

        ```
        Game.GetQuestsSystem():SetFactStr("q005_takemura_call", 1)
        ```

    4. Enter V's apartment (re-enter if you are currently inside)

    *Posted December 14, 2026. resolved December 26, 2026*
<!-- KNOWN-ISSUE:p-dfdc57b3e0:END -->

<!-- KNOWN-ISSUE:1548094758218506261:START -->
??? success "NIF (Native Interactions Framework) - [Mod no longer in collection]"
    NIF (Native Interactions Framework) dependency errors shows up every time a save is loaded. Mod Author aware, will updated when resolved

    *Posted September 11, 2026. resolved December 14, 2026. [View original message](https://discord.com/channels/1543366600525217802/1543566145188012144/1548094758218506261)*
<!-- KNOWN-ISSUE:1548094758218506261:END -->

<!-- KNOWN-ISSUES:RESOLVED:END -->
