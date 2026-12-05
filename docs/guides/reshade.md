---
title: Installing and Using RESHADE
description: Guide for installing and configuring RESHADE alongside the Preem Team collection.
---

# RESHADE // INSTALL & SETUP

> `> INITIATING SETUP SEQUENCE...`
> `> TARGET: VISUAL POST-PROCESSING`

This guide will walk you through installing **ReShade for Cyberpunk 2077** and
getting it ready to use with your preferred ReShade preset.

ReShade is a post-processing tool that allows you to change the game's visuals
with effects such as color grading, contrast, sharpening, ambient lighting,
depth of field, and many other visual effects.

!!! info "Separate from the collection"
    **ReShade is separate from the regular Preem Edition mod installation.**
    Your Cyberpunk mods can continue to be managed through your preferred mod
    manager, while ReShade is installed directly into the game's files.

??? question "Do I need ReShade for Preem Edition?"
    **No.** ReShade is completely optional unless a particular Preem Edition
    visual setup specifically states otherwise. The collection can be used
    without ReShade. If you want to use a ReShade preset, however, installing
    ReShade allows you to apply that preset on top of your existing Cyberpunk
    2077 setup.

!!! tip "Credit"
    This guide was written by **Cara**, thank you for putting it together!

## Before you begin

- [ ] Cyberpunk 2077 is installed and launches normally
- [ ] My Preem Edition collection is installed and works
- [ ] I've downloaded the ReShade installer from the official website,
  [reshade.me](https://reshade.me/)
- [ ] I know which ReShade preset I want to use, if I already have one in mind

!!! note "You do not need a preset to install ReShade"
    You can install ReShade first and choose a preset later. However, having
    your preferred preset available during installation gives you the option to
    let ReShade automatically install the shaders that preset requires.

## Step-by-step installation

Tick a step off once you've finished it, your progress is saved in this
browser, so it's still here if you close the tab and come back later.

<div class="pt-steps" markdown="1" data-pt-steps>

<div class="pt-steps-progress" data-pt-progress>
  <input type="checkbox" class="pt-steps-progress-check" data-pt-progress-check disabled aria-hidden="true">
  <div class="pt-steps-progress-text">
    <span data-pt-progress-label>0 / 9 steps complete</span>
    <div class="pt-steps-progress-bar"><div class="pt-steps-progress-fill" data-pt-progress-fill></div></div>
  </div>
</div>

<details class="pt-step" markdown="1" data-pt-step="1" id="step-1-locate-your-install">
<summary>
<span class="pt-step-label">
<input type="checkbox" class="pt-step-check" data-pt-step-check aria-label="Mark Step 1 complete">
<span class="pt-step-title">Step 1: Locate your Cyberpunk 2077 installation</span>
</span>
</summary>

First, locate your Cyberpunk 2077 installation folder.

**Steam:** **Library → Cyberpunk 2077 → ⚙️ → Manage → Browse local files**

This will open your Cyberpunk 2077 installation directory. You should see
folders similar to:

```text
Cyberpunk 2077
├── archive
├── bin
├── engine
├── r6
└── ...
```

Open `bin` and then `x64`. Your final location should be:

```text
Cyberpunk 2077\bin\x64
```

Inside this folder you should find `Cyberpunk2077.exe`. **This is the
executable ReShade needs.**

</details>

<details class="pt-step" markdown="1" data-pt-step="2" id="step-2-download-and-start-reshade">
<summary>
<span class="pt-step-label">
<input type="checkbox" class="pt-step-check" data-pt-step-check aria-label="Mark Step 2 complete">
<span class="pt-step-title">Step 2: Download and start ReShade</span>
</span>
</summary>

Download the latest version of ReShade from
[reshade.me](https://reshade.me/), then run the ReShade installer.

When ReShade asks you to select a game, choose **Browse**, navigate to
`Cyberpunk 2077\bin\x64` and select `Cyberpunk2077.exe`.

!!! warning
    Make sure you select the **game executable** and not another executable
    located elsewhere in the Cyberpunk installation.

</details>

<details class="pt-step" markdown="1" data-pt-step="3" id="step-3-select-the-rendering-api">
<summary>
<span class="pt-step-label">
<input type="checkbox" class="pt-step-check" data-pt-step-check aria-label="Mark Step 3 complete">
<span class="pt-step-title">Step 3: Select the rendering API</span>
</span>
</summary>

ReShade will ask which rendering API Cyberpunk 2077 uses. Select
**DirectX 10/11/12** (Cyberpunk 2077 uses DirectX 12), then continue with the
installation.

</details>

<details class="pt-step" markdown="1" data-pt-step="4" id="step-4-choose-your-shaders">
<summary>
<span class="pt-step-label">
<input type="checkbox" class="pt-step-check" data-pt-step-check aria-label="Mark Step 4 complete">
<span class="pt-step-title">Step 4: Choose your shader installation</span>
</span>
</summary>

You can either install **only the shaders required by a preset**, or install
**all available shader packages**.

=== "Option 1: Shaders from a preset"

    If you already have a ReShade preset you want to use, select that preset
    during the installation process. ReShade can examine the preset, determine
    which shader effects it uses, and download the shader packages it needs.

    **This is the recommended option if:**

    - You already have a preset you want to use
    - You want to keep your installation as lightweight as possible
    - You don't need access to effects that your preset doesn't use

    You **do not need to install every shader package** just to use a
    particular preset.

=== "Option 2: All shaders"

    If you don't have a particular preset in mind, you can choose to install
    **all shader packages provided by ReShade**, which gives you access to the
    full selection of available effects.

    **This is useful if:**

    - You want to experiment with different presets
    - You plan to create your own presets
    - You don't want to reinstall shaders when switching between presets
    - You simply want everything available

    The downside is that it will use more storage space than installing only
    the shaders you need.

!!! tip "Not sure which option to choose?"
    If you already know which preset you're going to use, choose **Option 1**.
    If you're experimenting with ReShade or expect to use multiple presets,
    choose **Option 2**.

</details>

<details class="pt-step" markdown="1" data-pt-step="5" id="step-5-complete-the-installation">
<summary>
<span class="pt-step-label">
<input type="checkbox" class="pt-step-check" data-pt-step-check aria-label="Mark Step 5 complete">
<span class="pt-step-title">Step 5: Complete the installation</span>
</span>
</summary>

Once you've selected your shader packages, allow the ReShade installer to
finish. ReShade should now be installed in `Cyberpunk 2077\bin\x64`, and you
will also have a shader folder, normally `reshade-shaders`.

!!! warning
    **Do not move these files somewhere else.** ReShade needs them to remain in
    the appropriate location for the game to find them.

</details>

<details class="pt-step" markdown="1" data-pt-step="6" id="step-6-install-your-preset">
<summary>
<span class="pt-step-label">
<input type="checkbox" class="pt-step-check" data-pt-step-check aria-label="Mark Step 6 complete">
<span class="pt-step-title">Step 6: Install your ReShade preset</span>
</span>
</summary>

If you haven't already selected your preset during the ReShade installation,
you can install one now. A ReShade preset is generally an `.ini` file, for
example `MyPreset.ini`.

Place the preset somewhere you can easily access it. A convenient location is
`Cyberpunk 2077\bin\x64`. Your folder may now look something like:

```text
Cyberpunk 2077
└── bin
    └── x64
        ├── Cyberpunk2077.exe
        ├── ReShade.ini
        ├── MyPreset.ini
        └── reshade-shaders
            ├── Shaders
            └── Textures
```

The exact files and folder structure may vary depending on the ReShade version
and the shader packages installed.

</details>

<details class="pt-step" markdown="1" data-pt-step="7" id="step-7-launch-the-game">
<summary>
<span class="pt-step-label">
<input type="checkbox" class="pt-step-check" data-pt-step-check aria-label="Mark Step 7 complete">
<span class="pt-step-title">Step 7: Launch Cyberpunk 2077</span>
</span>
</summary>

Launch Cyberpunk 2077 normally. Once you're in-game, press **HOME / POS1** to
open the ReShade overlay.

The first time you open ReShade, you may be presented with its tutorial. You
can follow the tutorial or skip it.

</details>

<details class="pt-step" markdown="1" data-pt-step="8" id="step-8-select-your-preset">
<summary>
<span class="pt-step-label">
<input type="checkbox" class="pt-step-check" data-pt-step-check aria-label="Mark Step 8 complete">
<span class="pt-step-title">Step 8: Select your preset</span>
</span>
</summary>

1. Open the ReShade overlay with **HOME / POS1**.
2. At the top of the ReShade interface, find the preset selection menu.
3. Select your desired `.ini` preset. ReShade will load the effects defined by
   that preset.
4. Close the overlay by pressing **HOME / POS1**.

Your preset should now be active.

</details>

<details class="pt-step" markdown="1" data-pt-step="9" id="step-9-check-reshade-is-working">
<summary>
<span class="pt-step-label">
<input type="checkbox" class="pt-step-check" data-pt-step-check aria-label="Mark Step 9 complete">
<span class="pt-step-title">Step 9: Check ReShade is working</span>
</span>
</summary>

The easiest way to check ReShade is working is to open the overlay again and
look at the effects listed in the preset. You can also temporarily disable
ReShade to compare the game with and without the preset, which is useful if
you're unsure whether the preset is actually being applied.

!!! tip
    Take a screenshot with ReShade enabled and disabled. The difference can be
    much easier to see when comparing the two images side by side.

</details>

</div>

## Troubleshooting

??? failure "ReShade doesn't appear"
    If pressing **HOME / POS1** does nothing, first check that ReShade was
    installed to the correct executable:
    `Cyberpunk 2077\bin\x64\Cyberpunk2077.exe`. Also make sure you selected
    **DirectX 10/11/12** during installation.

    If ReShade still doesn't appear, verify that another program or injector
    isn't interfering with ReShade.

??? failure "My preset appears, but effects are missing"
    The required shaders may not have been installed. This can happen if:

    - The preset was installed without its shader packages
    - A shader package was skipped during ReShade installation
    - The preset was created using shaders that aren't currently installed

    Reinstalling or adding the shader packages required by the preset should
    resolve the issue. If you installed **all shaders**, this particular problem
    is much less likely.

??? failure "My preset isn't showing up"
    Make sure the `.ini` preset file is in a location ReShade can access. Open
    the ReShade overlay and check **Settings → Preset**. You can use the preset
    browser to locate the `.ini` file manually if necessary.

??? failure "The preset loads but looks different from screenshots"
    ReShade only controls the effects included in the preset. The final
    appearance can also be affected by:

    - Your Cyberpunk graphics settings
    - HDR/SDR settings
    - Other visual mods
    - Lighting mods
    - Weather
    - Time of day
    - Your monitor/display settings

    A preset may therefore look slightly different from screenshots taken by its
    author.

## Uninstalling ReShade

If you decide you no longer want ReShade, you can run the ReShade installer
again, select your Cyberpunk 2077 installation and use ReShade's uninstall
option where available.

!!! danger "Be careful when deleting files from `bin\x64`"
    You can also remove ReShade manually, but Cyberpunk 2077 mods can also place
    files in this directory, so **do not simply delete every `.dll` or
    configuration file you find there**. Only remove files belonging to ReShade.

## TL;DR

If you already know what you're doing, the entire process is essentially:

1. Download ReShade
2. Select `Cyberpunk2077.exe` from `bin\x64`
3. Select **DirectX 10/11/12**
4. Either install a preset and let ReShade install its required shaders, **or**
   install all available shaders
5. Finish installation
6. Place/select your `.ini` preset
7. Launch Cyberpunk 2077
8. Press **HOME / POS1**
9. Select your preset
10. Happy gaming!
