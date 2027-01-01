---
title: Install the PE Collection
description: Step-by-step installation guide for the Preem Team PE collection.
---

# INSTALLATION // JACKING IN

> `> INITIATING SETUP SEQUENCE...`
> `> ESTIMATED TIME: 5–10 MINUTES NEXUS PREMIUM`
> `> ESTIMATED TIME: 30-60 MINUTES NEXUS FREE USER`
> `> RISK LEVEL: LOW, IF YOU FOLLOW THE STEPS`

This page walks you through installing the full Preem Team collection, start
to finish. Follow it top to bottom, don't skip steps, make sure to read all info boxes, don't improvise, and
you'll have a stable, modded Night City by the end of it.

!!! danger "Collection does NOT support Mod.io"
    Please refrain from installing any Mod.io content along side nexus mods. The two do not mix, and you cannot run mods from both Nexus Mods, and Mod.io. Doing so will cause game crashes and incompatibility issues.

!!! danger "We do not support Pirated copies"
    We do not support, endorse or recommend you mod Cyberpunk with a pirated copy of the game, Please make sure you have a legitimate copy of the game aquired through Steam/GOG/Epic Games, we will not offer support to those who are running non-legit copies of the game.

!!! danger "Read this before you touch anything"
    Modding Cyberpunk 2077 touches your game files directly, but do so safely
    through Vortex. If you skip an installation step and something goes
    wrong, you may need to perform a [Clean Install](../guides/clean_install.md)
    to revert your game installation back to a pre-modded state.

!!! warning "Disable your anti-virus while installing"
    Some anti-virus software flags certain mods as false positives, and
    blocking or quarantining those files will cause the collection install to
    fail or break. Temporarily disable your anti-virus before you start, and
    **turn it back on as soon as the install has finished**. If it still removes
    files afterwards, add exclusions for your Cyberpunk 2077 folder and your
    Vortex downloads and staging folders.
	
!!! tip "Credit"
    This guide was written by **mquiny**, thank you for putting it together!

## Overview checklist

Use this as your master checklist. Each item is explained in detail below.

- [ ] Sort out the [Prerequisites](#prerequisites)
- [ ] Verify my game version matches the collection's supported version
- [ ] Installing and Preparing Vortex
- [ ] Vortex - Select collection
- [ ] Vortex - Install Collection
- [ ] Verify installation

!!! info "Load Order"
    Cyberpunk does not require a load order, any load ordering is handled by renaming .archive files using ASCII-alphabetical ordering. Load order generally only matters for texture mods, since other types of mods should never be conflicting or overwriting the same files.

!!! info "Do I need RedMOD"
    This collection, similar to many other collection, does not require RedMOD to be installed, so leave this uninstalled in your game launcher and leave "Enable mods" unticked in the RedLauncher (This setting does not effect non-RedMod mods).

!!! warning "No Prior Modding"
    - This guide assumes you have **NEVER** used a previous collection, or installed any mods through Vortex, or manually adding the zip files to your game directories
	- If this is not the case, then please perform a [Clean Install](../guides/clean_install.md) before attempting installation. This will help ensure no previous modding attempt interfere with this collection install

!!! info "Do I need to start a new save file?"
    - Typically no. However this can depend on if you have used a collection/mods prior to installing Preem Edition. And the contents of the mods you installed. So if you installed a collection and it had a mod such as "New Game Plus - Native", which adds a hard-requirement to your save file. Then you would either have to make sure that mod is always enabled, or start a new save file
	- Preem Edition is built to avoid mods that "soft-lock/hard-lock" your save file to depend on it. So the long and short is, no, you do not need to start a new save
	- If you are experiencing issues with your previous save when moving to Preem Edition, it could be because of a mod you've had previously. So you will have to go back and enable mods you've had previously to see if your save file loads.
	
	
!!! info "Don't own the Phantom Liberty DLC?"
    If you don't own the Phantom Liberty DLC you will experience crashing when trying to boot the game, if this is happening disable [this mod](https://www.nexusmods.com/cyberpunk2077/mods/22696).

## Prerequisites

Sort these out **before** you start the install. It only needs doing once, and
it rules out a lot of crashes and failed installs before they happen. Open each
box below and work through both.

<details class="pt-step" markdown="1" id="game-software-drivers">
<summary><span class="pt-step-title">1. Game, software and drivers</span></summary>

- **Own Cyberpunk 2077** on Steam, GOG or Epic Games.
- **Have these installed:**
    - [Visual C++ Redistributable 2022](https://learn.microsoft.com/en-us/cpp/windows/latest-supported-vc-redist),
      get the **x64** version. Microsoft now lists it as the **v14
      Redistributable**.
    - [.NET 6.0 or newer](https://dotnet.microsoft.com/en-us/download/dotnet),
      pick the **Desktop Runtime** for Windows x64.
- **Have these updated:**
    - Your graphics card driver:
      [NVIDIA](https://www.nvidia.com/en-us/drivers/),
      [AMD](https://www.amd.com/en/support/download/drivers.html) or
      [Intel](https://www.intel.com/content/www/us/en/support/detect.html).

        !!! info "Trouble on the latest driver?"
            If you're having issues on the newest graphics driver, rolling back
            to a previous version may help improve performance and reduce
            crashing.

    - Windows, with the latest
      [Windows Update](https://support.microsoft.com/en-us/windows/update-windows-3c5ae7fc-9fb6-9af1-1984-b5e0412c556a).
      On Linux or Steam Deck? See the REDmodding wiki's
      [Modding on Linux](https://wiki.redmodding.org/cyberpunk-2077-modding/for-mod-users/users-modding-cyberpunk-2077/modding-on-linux)
      guide.

</details>

<details class="pt-step" markdown="1" id="set-a-page-file-on-your-game-drive">
<summary><span class="pt-step-title">2. Set a page file on your game drive</span></summary>

A page file is spare memory Windows keeps on a drive. It helps the game stay
stable when your RAM fills up. It is **not** an FPS boost.

1. Search Windows for **Advanced system settings** and open it.

    ??? example "📷 Show me"
        ![Select View advanced system settings in Windows search](assets/pagefile-1-search.png){ width="500" }

2. On the **Advanced** tab, click **Settings** under **Performance**.

    ??? example "📷 Show me"
        ![The Advanced tab and the Performance Settings button](assets/pagefile-2-performance.png){ width="400" }

3. Open the **Advanced** tab in the new window, then click **Change** under
   **Virtual memory**.

    ??? example "📷 Show me"
        ![The Advanced tab and the Virtual memory Change button](assets/pagefile-3-virtual-memory.png){ width="400" }

4. Untick **Automatically manage paging file size for all drives**.
5. Select the drive Cyberpunk 2077 is installed on.

    ??? example "📷 Show me"
        ![Automatic management unticked and a game drive selected](assets/pagefile-4-drive.png){ width="400" }

        The **F:** drive is only an example. Select the **same drive your game
        is installed on**.

6. Choose **System managed size**. If you'd rather use **Custom size**,
   somewhere around **8192 to 16384 MB** works.
7. Click **Set**, then **OK**, and restart your PC.

!!! info "Page file tips"
    - **System managed size** suits most setups. Windows grows the file when
      memory demand spikes, up to 3x your RAM (or 4 GB if that's bigger),
      limited to one eighth of the drive's size.
    - **Getting "Out of memory" crashes on a custom size?** With 16 GB of RAM,
      try an initial size of **4096 MB** and a maximum of **16384 MB**.
    - **Never turn the page file off**, however much RAM you have. The game and
      Windows can crash outright when memory spikes.
    - **Use an SSD.** A game drive that's a mechanical hard drive can cause bad
      stutters, so put the page file on your fastest SSD instead.
    - **Leave room for it.** Keep at least **20 to 30 GB** free on that drive.

</details>

## Popups you might see during install

Vortex throws up a handful of warning-style popups mid-install that look
alarming but are expected, the collection is large enough that a few of
these are normal, not a sign anything's gone wrong. Click a popup below if
you're not sure whether to worry about it.

??? info "📷 Mod Installed But May Need Manual Adjustment!"
    This one's **safe to ignore**. It shows up because some mods bundle
    multiple variants (different colors, body types, etc.) as loose files
    rather than one clean installer, so Vortex can't automatically decide
    which ones you want and installs everything into the staging folder for
    you to sort out later if needed.

    You don't need to do anything, just click **Understood!** and carry
    on with the install. The mod is already installed correctly for normal
    use; this is only relevant if you specifically want to hand-pick between
    variants of that particular mod later on.

    ![Mod Installed But May Need Manual Adjustment popup](assets/manual_adjustment.png){ width="500" }

## Step-by-step installation

Tick a step off once you've finished it, your progress is saved in this
browser, so it's still here if you close the tab and come back later.

<div class="pt-steps" markdown="1" data-pt-steps>

<div class="pt-steps-progress" data-pt-progress>
  <input type="checkbox" class="pt-steps-progress-check" data-pt-progress-check disabled aria-hidden="true">
  <div class="pt-steps-progress-text">
    <span data-pt-progress-label>0 / 5 steps complete</span>
    <div class="pt-steps-progress-bar"><div class="pt-steps-progress-fill" data-pt-progress-fill></div></div>
  </div>
</div>

<details class="pt-step" markdown="1" data-pt-step="1" id="step-1-verify-game-version">
<summary>
<span class="pt-step-label">
<input type="checkbox" class="pt-step-check" data-pt-step-check aria-label="Mark Step 1 complete">
<span class="pt-step-title">Step 1: Verify game version</span>
</span>
</summary>

1. Open the [Changelog](../changelog/index.md) and note the game version on
   the current Preem Edition card (for example, `CP2077 2.5`).
2. Make sure your game is on **that version**, even if Steam/GOG/Epic Games is
   offering a newer one.

!!! warning "Newer patch available? Don't update yet"
    Stay on the version the Changelog shows until we update it to list the new
    one. [Turn off auto-updates](../guides/downgrading.md#stop-the-game-updating)
    so your launcher doesn't do it for you. Already updated? See
    [How to Downgrade](../guides/downgrading.md).

!!! tip
    If you're not sure which version you're on, launch Cyberpunk 2077, go to
    the main menu, and check the version number in the bottom-right corner.

</details>

<details class="pt-step" markdown="1" data-pt-step="2" id="step-2-prepare-vortex">
<summary>
<span class="pt-step-label">
<input type="checkbox" class="pt-step-check" data-pt-step-check aria-label="Mark Step 2 complete">
<span class="pt-step-title">Step 2: Installing and Preparing Vortex</span>
</span>
</summary>

1. **Grab the latest version of Vortex.**
      - If you haven't done so already, grab the latest version of [Vortex Mod Manager](https://www.nexusmods.com/vortex)
      - Make sure you are also on the latest Cyberpunk2077 Vortex extension [Here](https://www.nexusmods.com/site/mods/196?tab=files) - Make sure to select "Manual Download" and simply drag the .zip file into the extensions tab in Vortex

        ??? example "📷 Show me"
            ![Dragging the extension into Vortex](assets/update-extension.png){ width="500" }

2. **Manage Game in Vortex.**
      - Next you want to go to the 'Home' tab in vortex, select 'Games' and search for Cyberpunk, then select 'Manage', to allow vortex to edit your game install.

        ??? example "📷 Show me"
            ![Manage Game](assets/manage-game-first.png){ width="500" }

3. **Configure Vortex Settings.**
      - Now we are going to configure some of the vortex settings

      **V2077 Settings**

      - Inside of V2077 Settings you want to make sure 'Don't prompt when reaching the fallback installer' is ticked (enabled).

        ??? example "📷 Show me"
            ![Make sure fallback is enabled](assets/skip-fallback-prompt-first.png){ width="500" }

      **Staging Folder**

      - For the "Mod Staging Folder" click on the little folder to the left of "Suggest" to choose where you want the staging folder to be

        ??? example "📷 Show me"
            ![Set Staging Folder](assets/staging.png){ width="500" }




!!! danger "IMPORTANT!"
    - Make sure your selected staging folder is on the SAME drive as your game installation 
	- So if your game is installed on your C: drive, make sure your staging folder is also on your C: drive. (If you don't you won't get the "Hardlink Deployment" option which is required for mods to stage properly.) 
	- BUT - Make sure your staging folder is NOT inside of your Cyberpunk installation. Install it to a seperate part of the same drive.

</details>

<details class="pt-step" markdown="1" data-pt-step="3" id="step-3-vortex-select-collection">
<summary>
<span class="pt-step-label">
<input type="checkbox" class="pt-step-check" data-pt-step-check aria-label="Mark Step 3 complete">
<span class="pt-step-title">Step 3: Vortex - Select collection</span>
</span>
</summary>

Now it's time to select the collection to be downloaded/installed
**before** applying the collection itself.

=== "Vortex (recommended)"

    1. Open up vortex
    2. Under the "Browse Nexus Mods" tab in vortex, type in 'Preem Edition'
    3. This will bring up our collection, where you can select "Add Collection" to begin the install process
    
	??? example "📷 Show me"
        ![Latest revision selected](assets/vortex_select_install.png){ width="500" }

=== "Through Nexus Mods"

    1. Visit our Nexus Mods Collection page [here](https://www.nexusmods.com/games/cyberpunk2077/collections/buqwx3)
    2. Make sure the latest revision is selected (Top most option)
    3. Click "Add Collection" to begin the install process

    !!! info "Select latest revision!"
        Whenever you download the collection from nexus mods, always select the latest revision. Otherwise you might run the risk of incompatible/outdated mods being installed.

    ??? example "📷 Show me"
        ![Latest revision selected](assets/select-latest-revision.png){ width="500" }

</details>

<details class="pt-step" markdown="1" data-pt-step="4" id="step-4-vortex-collection-install">
<summary>
<span class="pt-step-label">
<input type="checkbox" class="pt-step-check" data-pt-step-check aria-label="Mark Step 4 complete">
<span class="pt-step-title">Step 4: Vortex - Install Collection</span>
</span>
</summary>

!!! warning "Anti-virus"
    Make sure your anti-virus is temporarily disabled before you click
    "Install now", and turn it back on once the collection has finished.

1. **Confirm Installation.**

    1. A new popup will now appear asking how you want the collection installing. It will also include some instruction notes you can refer to.
    2. Make sure "Install this collection to profile:" is set to "Create new profile (Recommended by curator)"
    3. Make sure "Install mods during collection downloads" is ON (Green)
    4. For the final option at the time of writing this is a new setting and will need further testing. However at present make sure this setting is OFF (Gray), until we determine for definite what this is best to set as.
    5. Once done. click "Install now"
    6. Another popup might also appear asking if you wish to switch to the new profile. Select "Yes"

    ??? example "📷 Show me"
        ![Select Profile Install](assets/select-new-profile.png){ width="500" }
    ??? example "📷 Show me"
        ![Confirm Profile Install](assets/confirm-new-profile.png){ width="500" }	
!!! tip
    - Grab a coffee (or a synth-brew, if you're feeling thematic).
    - **Free Users** - You will get a popup prompt that will require you to go to each mod page on nexus, and manually select to install the mod to vortex. This will happen for every mod within the collection (Likely over 900 mods), so it will be very click intensive.
	- **Premium Users** - This is essentially one-click and wait, sit back, watch a video, grab a coffee until the collection is installed.
	- **Trial Nexus Premium** - As of the time of writing Nexus might have a free 3 day trial you can use, this will be region and eligibility dependant. If you live in a country not eligible for the trial, or your account has had premium before you might not be able to get it. However if you can, we highly recommend you use the trial period to download this collection to save time. And you can even use the trial to install collections for any other game you might have that's worth modding. Win win (Just make sure to cancel before the 3 days to avoid getting charged)
</details>

<details class="pt-step" markdown="1" data-pt-step="5" id="step-5-verify-installation">
<summary>
<span class="pt-step-label">
<input type="checkbox" class="pt-step-check" data-pt-step-check aria-label="Mark Step 5 complete">
<span class="pt-step-title">Step 5: Verify installation</span>
</span>
</summary>

1. Launch Cyberpunk 2077 through Vortex's 'Play' button ( **not** Steam/GOG/Epic launcher unless instructed otherwise).
2. Watch the initial loading screen, you should see the **Cyber Engine Tweaks** console flash briefly, confirming CET loaded. (First time users may be prompted to set a keybind. Make sure it's a key you will remember)
3. Once in the main menu, press your CET hotkey (default: ++grave++ / `~`) to open the console overlay and confirm the mod list is populated.
4. Confirm you have 'mods' and 'mods settings' options in the main menu to confirm mods are installed.

!!! success "You're in"
    If every box above is checked, congratulations, choom, you're running
    the full Preem Team collection. Welcome to a better Night City.

!!! failure "Something's wrong?"
    Don't panic. Head straight to [Troubleshooting](../troubleshooting/index.md).
    Most first-install issues are covered in
    [Common Problems](../troubleshooting/common_problems.md).

!!! warning "Don't manually update mods"
    We strongly recommend you do not manually update any mods inside of Preem Edition, unless you know what you are doing, or have been told to. By updating ahead of a revision update, you are running the risk of compatibility issues and crashing. So please leave mods inside of the collection itself for us to update.

    Your own personal mods have the same caveat as when you installed them, you are responsible for making sure they're compatible with Preem Edition.

</details>

</div>


!!! info
    Preem Edition is intended to be played on the Very Hard difficulty (Most difficulty mods use Very Hard as there prefered difficulty. Selecting anything other than Very Hard might have an altered experience.

!!! tip pt-invite "Installed? Come and hang out"
    Say hello in our Discord, show off your V and see what everyone else is up to in Night City.

    [Join our Discord](https://discord.gg/QvYzYZFmnE){ .md-button .pt-invite-button target="_blank" rel="noopener" }

## After you're in: two things to check

!!! warning "Use the "Large" chest setting for Preem Edition FemaleV"
    In the character creation, for breast size, select "Large" in order for the body mod to show as intended.

!!! tip "Seeing through V's body when looking down?"
    You may need to adjust the **first person look down FOV** yourself. Open
    the **SHIFT** menu in CET, go to the **Immersive Camera** option and find
    **Depth offset at maximum pitch**. We can't change this globally because
    everyone's setup is unique, so it needs tuning on your end until you can
    no longer see through V's body when looking down.

    ??? example "📷 Show me"
        ![Depth offset at maximum pitch in the SHIFT Immersive Camera options](assets/shift_depth.png){ width="500" }

## Moving your save away from Preem Edition

Saves made while Preem Edition is installed can depend on mods in the
collection. If you want to take your save to a different collection, or play
without Preem Edition, work through the boxes below **from top to bottom**,
before you remove anything else.

<details class="pt-step" markdown="1" id="clear-extra-ammo">
<summary><span class="pt-step-title">Clear Extra Ammo</span></summary>

Do this **while Preem Edition is still installed**. **Much Better Ammo** adds
its own **Revolver, SMG, Machine Gun and Precision Rifle** ammo, which isn't
converted back into normal ammo when the mod is removed.

1. Load your save.
2. Use up or discard all of those four ammo types.
3. Save the game.

</details>

<details class="pt-step" markdown="1" id="removing-nova-city">
<summary><span class="pt-step-title">Removing Nova City</span></summary>

**Nova City 2** is the custom weather and lighting mod in the collection. Your
save will **not load properly** without it unless you do this first.

!!! warning "Saves made during one of Nova City's weathers crash on load without it"
    If you're removing Nova City, install the **Nova City Uninstall** file in
    its place (and keep RED4ext) so those saves load as sunny instead.

1. Download **Nova City Uninstall** from the
   [Nova City files page](https://www.nexusmods.com/cyberpunk2077/mods/12490?tab=files).
2. Install it **in place of** Nova City 2 (remove Nova City 2 first).
3. Keep **RED4ext** installed.
4. Load your save once to confirm it opens (the weather will be sunny).
   After that, you can move it to your other collection.

</details>

## Stop the game updating

Do this now, **before** the next patch drops. Steam, GOG and Epic can update
Cyberpunk 2077 on their own, and a new patch can break your mods overnight.

- **Steam:** make `appmanifest_1091500.acf` read-only.
- **GOG Galaxy:** untick **Automatically update to newest version** in the
  game's **Configure** window.
- **Epic Games:** turn auto-updates off under **Settings** > **Manage Games**.

[Step-by-step instructions with screenshots](../guides/downgrading.md#stop-the-game-updating){ .md-button }

!!! warning "Only update when the Changelog says so"
    Don't update the game until the current Preem Edition card in the
    [Changelog](../changelog/index.md) lists the new version as supported.
    Already updated? See [How to Downgrade](../guides/downgrading.md).

<div class="pt-flavor">
"First rule of netrunning: always know your exit. Second rule: always back up your save." - Preem Team install notes
</div>
