---
title: How to Downgrade
description: Stop Cyberpunk 2077 auto-updating, or roll it back to the patch Preem Edition supports.
---

# DOWNGRADE // HOLDING THE LINE

> `> UNAUTHORIZED PATCH DETECTED...`
> `> TARGET STATE: LAST SUPPORTED VERSION`

<div class="pt-mascot" markdown="1">
![Rogue Amendiares](assets/rogue2.png)
</div>

Rogue here. So CD Projekt Red pushed a patch overnight and now your game's
throwing a fit. Happens to the best of us.

A new patch usually breaks the core frameworks that Preem Edition is built on,
and they need time to catch up. You can either wait it out, or roll the game
back to the version the collection supports. This guide covers both halves:
**stopping the update**, and **undoing it** if it already landed.

<div class="pt-clear"></div>

!!! info "Do you actually need this?"
    Open the [Changelog](../changelog/index.md) and check the game version on
    the Preem Edition card.

    - **Your game matches it:** don't downgrade. Just
      [turn off auto-updates](#stop-the-game-updating) so it stays that way.
    - **Your game is newer:** follow this whole guide.
    - **Your game is older:** update it normally, you don't need this page.

!!! warning "Epic Games players"
    Epic has no way to roll back to an older version. You can stop *future*
    updates, but if you've already updated you'll need to wait for the
    collection to support the new patch.

## Before you start

- [ ] I've backed up my saves, found in
  `%USERPROFILE%\Saved Games\CD Projekt Red\Cyberpunk 2077`
- [ ] I know which game version the [Changelog](../changelog/index.md) lists
- [ ] I have plenty of free disk space (Steam players need at least 60 GB
  spare for the base game download alone)

!!! danger "Saves from a newer patch"
    A save made on a newer version may not load after you downgrade. Keep your
    backup, and use a save from before the update where you can.

## Stop the game updating

=== "Steam"

    Steam has no "never update" switch, so we lock the file it uses to track
    the install.

    1. In your Library, right-click **Cyberpunk 2077** > **Properties** >
       **Installed Files** > **Browse**.
    2. From the game folder, go **up two levels** into `steamapps`.
    3. Right-click `appmanifest_1091500.acf` > **Properties**.
    4. Tick **Read-only**, then **OK**.

    ??? example "📷 Show me"
        ![appmanifest_1091500.acf properties with Read-only ticked](assets/downgrade_steam_readonly.png){ width="350" }

    !!! tip
        When you're ready to update again, untick **Read-only**. Tick it again
        once the update has finished.

    !!! note "Downgrading as well?"
        Lock the file **after** you've downgraded.

=== "GOG Galaxy"

    1. Open the **Cyberpunk 2077** page in GOG Galaxy.
    2. Click the settings icon next to **Play**.
    3. Choose **Manage installation** > **Configure**.
    4. Untick **Automatically update to newest version**, then **OK**.

    ??? example "📷 Show me"
        ![GOG Galaxy configure window with auto-update unticked](assets/downgrade_gog_configure.png){ width="450" }

    You can also turn it off for every game under **Settings** >
    **Game features** > **Auto-update games**.

=== "Epic Games"

    Epic can't do this per game, only for your whole library.

    1. Open **Settings**.
    2. Scroll to **Manage Games**.
    3. Turn auto-updates **off**.

    ??? example "📷 Show me"
        ![Epic Games settings with Allow Auto-Updates unticked](assets/downgrade_epic_autoupdate.png){ width="500" }

## Roll the game back

Tick a step off once you've finished it, your progress is saved in this
browser.

<div class="pt-steps" markdown="1" data-pt-steps>

<div class="pt-steps-progress" data-pt-progress>
  <input type="checkbox" class="pt-steps-progress-check" data-pt-progress-check disabled aria-hidden="true">
  <div class="pt-steps-progress-text">
    <span data-pt-progress-label>0 / 4 steps complete</span>
    <div class="pt-steps-progress-bar"><div class="pt-steps-progress-fill" data-pt-progress-fill></div></div>
  </div>
</div>

<details class="pt-step" markdown="1" data-pt-step="1" id="step-1-purge-mods">
<summary>
<span class="pt-step-label">
<input type="checkbox" class="pt-step-check" data-pt-step-check aria-label="Mark Step 1 complete">
<span class="pt-step-title">Step 1: Purge your mods in Vortex</span>
</span>
</summary>

1. Close the game.
2. In Vortex, open **Mods** and select all your mods (++ctrl+a++).
3. Click **Purge Mods** in the top-right toolbar.
4. Close Vortex.

*If ++ctrl+a++ doesn't work: click the first mod, scroll to the bottom, hold
++ctrl++ and click the last mod to select them all.*

Purging takes the mod files out of your game folder while keeping them in
Vortex, so you can put them back in Step 4.

- [ ] Mods purged and Vortex closed

??? example "📷 Show me"
    ![The Purge Mods button in the Vortex toolbar](assets/downgrade_vortex_purge.png){ width="600" }

</details>

<details class="pt-step" markdown="1" data-pt-step="2" id="step-2-downgrade">
<summary>
<span class="pt-step-label">
<input type="checkbox" class="pt-step-check" data-pt-step-check aria-label="Mark Step 2 complete">
<span class="pt-step-title">Step 2: Downgrade the game</span>
</span>
</summary>

=== "GOG Galaxy"

    GOG makes this easy.

    1. [Turn off auto-updates](#stop-the-game-updating) first.
    2. On the **Cyberpunk 2077** page, click the settings icon next to
       **Play**.
    3. Choose **Manage installation** > **Configure**.
    4. With auto-update unticked, pick the version listed on the
       [Changelog](../changelog/index.md), then **OK** and let GOG finish.
       If you can't see it, click to show more versions.

    !!! tip "On Preem Edition 2.5?"
        Pick **Version 2.5_RedModFix**, not 2.51 or plain 2.5.

    ??? example "📷 Show me"
        ![GOG Galaxy version list with 2.5_RedModFix selected](assets/downgrade_gog_configure.png){ width="450" }

=== "Steam: version list"

    **Try this first.** Steam offers some older versions itself.

    1. Right-click **Cyberpunk 2077** > **Properties** >
       **Game Versions & Betas**.
    2. If the version you need is listed, select it and let Steam download it.

    ??? example "📷 Show me"
        ![Steam's Game Versions and Betas tab](assets/downgrade_steam_betas.png){ width="500" }

        The versions listed change over time, so yours may not match this.

    If it isn't listed, use the **Steam: console** tab.

=== "Steam: console"

    This downloads the old files separately, then you copy them over your
    game.

    **Find the manifest IDs.** Each version of the game has its own ID. Open
    the history page for each part you own, and note the ID dated for the
    version you want:

    - [Base game history](https://steamdb.info/depot/1091501/history/)
    - [Phantom Liberty history](https://steamdb.info/depot/2138330/history/)
    - [REDmod history](https://steamdb.info/depot/2060310/history/)

    **Download the files.**

    1. With Steam open, press ++win+r++, type `steam://open/console` and press
       ++enter++.
    2. Paste each command into the console, swapping `MANIFEST_ID` for the
       number you noted. Let each one finish before starting the next.

    Base game:

    ```text
    download_depot 1091500 1091501 MANIFEST_ID
    ```

    Phantom Liberty (only if you own it):

    ```text
    download_depot 2138330 2138330 MANIFEST_ID
    ```

    REDmod (only if you have it installed):

    ```text
    download_depot 1091500 2060310 MANIFEST_ID
    ```

    <!-- SCREENSHOT: assets/downgrade_steam_console.png -->

    !!! note "It looks frozen"
        The console shows no progress bar. Wait for the message saying the
        download is complete, which also shows where the files were saved.

    **Copy them over.**

    1. Open the folder the console gave you.
    2. Select everything inside it and copy it into your Cyberpunk 2077 game
       folder, choosing **Replace** when asked.
    3. Repeat for each download.
    4. [Lock the appmanifest file](#stop-the-game-updating).

    <!-- SCREENSHOT: assets/downgrade_steam_copy.png -->

- [ ] Game downgraded
- [ ] Auto-updates blocked

</details>

<details class="pt-step" markdown="1" data-pt-step="3" id="step-3-check-version">
<summary>
<span class="pt-step-label">
<input type="checkbox" class="pt-step-check" data-pt-step-check aria-label="Mark Step 3 complete">
<span class="pt-step-title">Step 3: Check the version and boot vanilla</span>
</span>
</summary>

1. In your game folder, go to `bin\x64`.
2. Right-click `Cyberpunk2077.exe` > **Properties** > **Details** and check
   **Product version** (not File version).
3. Launch the game, still unmodded, and make sure you reach the main menu.

!!! danger "Don't verify game files now"
    **Verify integrity** / **Verify / Repair** can put you straight back on
    the newest patch.

- [ ] Version matches the Changelog
- [ ] Game boots to the main menu

??? example "📷 Show me"
    ![Cyberpunk2077.exe Details tab showing Product version 2.5](assets/downgrade_exe_version.png){ width="400" }

</details>

<details class="pt-step" markdown="1" data-pt-step="4" id="step-4-redeploy">
<summary>
<span class="pt-step-label">
<input type="checkbox" class="pt-step-check" data-pt-step-check aria-label="Mark Step 4 complete">
<span class="pt-step-title">Step 4: Redeploy Preem Edition</span>
</span>
</summary>

1. Open Vortex and click **Deploy Mods**.
2. Launch the game the way you normally do with Preem Edition.

- [ ] Mods deployed and the game loads

!!! success "You're back in business"
    Leave auto-updates off until the [Changelog](../changelog/index.md) shows
    Preem Edition supporting the new patch.

</details>

</div>

## Still broken?

- **Script or compile errors on launch:** leftover files from the newer patch
  are the usual cause. See the Redmodding wiki's
  [troubleshooting after an update](https://wiki.redmodding.org/cyberpunk-2077-modding/for-mod-users/user-guide-troubleshooting#troubleshooting-after-an-update).
- **Anything else:** run a [Clean Install](clean_install.md). It verifies your
  game files, which updates the game, so do it first and then follow this
  guide again.
- Ask in the **Preem Team Discord**.

!!! tip "Credit"
    Based on the Cyberpunk 2077 Modding Community's
    [downgrading and preventing auto-updates](https://wiki.redmodding.org/cyberpunk-2077-modding/for-mod-users/users-modding-cyberpunk-2077/users-downgrading-preventing-auto-updates)
    guide, adapted for Preem Edition. The Steam and Epic screenshots are from
    that guide.

<div class="pt-flavor">
"The newest chrome isn't always the one that keeps you breathing." - Preem Team install notes
</div>
