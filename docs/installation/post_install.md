---
title: Post Install
description: What to do after you install the collection.
---

# POST INSTALL // WHAT DO I DO NOW?

> `> loading directory....`
> `> what do i do now chief?`

<div class="pt-mascot" markdown="1">
![Judy Alvarez](../guides/assets/judy3.png)
</div>

Hey, choom. It's Judy, so I see you've got yourself a Preem collection, let me walk you through what you should expect when you first load up this raw BD.

<p class="pt-judy-quote">"A raw BD, whaddya think, ever taken a dip before?" <cite>Judy Alvarez</cite></p>

!!! info "What this guide is for"
    For anyone wondering how to check mods work, or just general things to check and configure, this is the place

!!! tip "Credit"
    This guide was written by **mquiny**, thank you for putting it together!
	
!!! danger "Careful adding your own gameplay mods"
    Preem Edition already includes gameplay overhaul mods, and adding your
    own on top can clash with them and break your game. Be very careful
    with anything that affects core systems, such as:

    - AI
    - Damage
    - Difficulty
    - Needs and survival
    - Camera

    Check the [mod menus](#check_mod_menus) first, what you want to change
    may already be there. If you still want to add mods, follow
    [Adding Personal Mods to Preem Edition](../guides/adding_personal_mods.md).

## Before you start

!!! tip
    Below are a list of things you will need to do to activate some of the mods in this collection.

<div class="pt-steps" markdown="1" data-pt-steps>

<details class="pt-step" markdown="1" data-pt-step="1" id="set_cet_binds">
<summary>
<span class="pt-step-label">
<span class="pt-step-title">Set CET Keybinds</span>
</span>
</summary>
- If all mods are installed properly and the collection is finished when you first boot the game up it will ask you to set a CET (Cyber Engine Tweaks) keybind, set this to whatever key you want to open the menu.

- Disclaimer - Have you forgotten what keybind you set to open the CET (Cyber Engine Tweaks) menu.

- If you have never set any keybinds in the CET menu, go to the directory below and delete bindings.json

- If you have previously set keybinds and don't want to lose them, open up bindings.json in the directory below, search for "overlay_key", and set the value after the : to 0"

??? example "📷 Show me"
    ![CET Key Bind](../guides/assets/cetsetbind.png){ width="500" }

</details>

<details class="pt-step" markdown="1" data-pt-step="2" id="open_cet_menu">
<summary>
<span class="pt-step-label">
<span class="pt-step-title">Open the CET Menu</span>
</span>
</summary>
- Once you have set your keybind open up the CET (Cyber Engine Tweaks) menu with your set bind and the screen that pops up will have additional mods you can tweak.

!!! info
    Many mods will not be editable until you load a save up, so if you want access to change all the settings in CET menu load a save file and then open it up

??? example "📷 Show me"
    ![CET Menu](../guides/assets/checkcetmenu.png){ width="500" }
	
</details>

<details class="pt-step" markdown="1" data-pt-step="3" id="using_cet_menu">
<summary>
<span class="pt-step-label">
<span class="pt-step-title">Using the CET Console</span>
</span>
</summary>
- A useful feature of the CET mod is the console bundled with it, here you can enter commands found from the internet and paste them here. Examples of which are money codes/item codes/spawn commands/location commands etc.

!!! info "Example commands"
    Click the copy icon in the top-right of any block below to copy that command.

    Gives 10,000 eurodollars:

    ```lua
    Game.AddToInventory("Items.money", 10000)
    ```

    Get in-game co-ords:

    ```lua
    print(Game.GetPlayer():GetWorldPosition())
    ```

    Sets character level to 60:

    ```lua
    Game.SetLevel("Level", 60, 1)
    ```
	
??? example "📷 Show me"
    ![Using CET Menu](../guides/assets/using_cet_menu.png){ width="500" }
	
</details>

<details class="pt-step" markdown="1" data-pt-step="4" id="check_mod_menus">
<summary>
<span class="pt-step-label">
<span class="pt-step-title">Review the Three Mod Menus</span>
</span>
</summary>

Before you start a game, or decide to add a mod of your own, have a look
through the three mod menus on the main menu:

- **Mods**
- **Mod Settings**
- **Configure Mods**

Just about anything you could want to tweak is already in there, whether
that's increasing or reducing damage, changing carry limits, or adjusting
survival meter degradation rates.

!!! warning "Preem Config updates overwrite your settings"
    Any time Preem Config is updated, it will overwrite settings you've
    changed manually. Make a note of your changes, as you'll need to
    re-apply them after the update.

!!! info "Not every mod has settings"
    Not every mod in the collection has configurable settings, so not all of
    them will show up in these menus. You can typically expect to find around
    20-30 mods listed. Others might have config files to change (check the mod
    page), or require specific mod versions that will need swapping out.

??? example "📷 Show me"
    ![Main Menu Mods Options](../guides/assets/main_menu_mods.png){ width="500" }
	
??? example "📷 Show me"
    ![Mods Menu](../guides/assets/mod_menu.png){ width="500" }
	
??? example "📷 Show me"
    ![Mods Settings Menu](../guides/assets/mod_settings_menu.png){ width="500" }
	
</details>

<details class="pt-step" markdown="1" data-pt-step="5" id="flashlight_night_vision">
<summary>
<span class="pt-step-label">
<span class="pt-step-title">Flashlight, Night Vision and Dark Scenes</span>
</span>
</summary>

Yes, choom, a flashlight and night vision are both built into the
collection.

| Keybind | What it does |
|---|---|
| ++ctrl+f++ | Flashlight |
| ++ctrl+shift+f++ | Blinding flashlight |
| ++p++ | Night vision |

!!! info "Night vision needs the right eyes"
    Night vision requires optics cyberware that has the feature, such as
    Kiroshi optics.

### Still too dark?

If the flashlight and night vision aren't cutting it, you can brighten the
shadows with Nova Optics:

1. Open the CET menu and select **Nova Optics**.
2. Expand **Exposure Overrides**.
3. Tick **Override**.
4. Raise the **Shadow boost amount** slider (the lower one) a little at a time.

!!! tip "Less is more"
    Use the smallest value you can get away with, so the visuals aren't harmed
    and the flashlight and night vision still have a purpose. Around `1.0` is
    a good reference.

??? example "🎬 Watch: Nova Optics shadow boost"
    Only the **Exposure Overrides** part (roughly the first 27 seconds) is
    needed, you can ignore the settings changed after that.

    <iframe src="https://streamable.com/e/5b2daj" title="Nova Optics shadow boost demo" loading="lazy" allow="fullscreen" allowfullscreen style="width:100%;aspect-ratio:16/9;border:0"></iframe>

    Video not loading? [Watch it on Streamable](https://streamable.com/5b2daj).
    Thanks to **Cyanide** for letting us use it as an example!

</details>

<details class="pt-step" markdown="1" data-pt-step="6" id="vs_apartment">
<summary>
<span class="pt-step-label">
<span class="pt-step-title">Enter Vs Apartment</span>
</span>
</summary>	

- Entering Vs apartment will be a trigger for many mods (mainly deceptious core), simply enter Vs apartment and a popup and a few text messages will come up with confirmation.

??? example "📷 Show me"
    ![Enter Vs Apartment](../guides/assets/enter_vs_apartment.png){ width="500" }
	
??? example "📷 Show me"
    ![Deceptious Text Messages](../guides/assets/decep_confirm.png){ width="500" }	

</details>

<details class="pt-step" markdown="1" data-pt-step="7" id="interact_apartment_tv">
<summary>
<span class="pt-step-label">
<span class="pt-step-title">Interact with Vs TV</span>
</span>
</summary>
- Interacting with Vs TV whilst your at their apartment will also trigger mod activation. You will get a pop-up confirming this. 

!!! info
    - This might not trigger if no mods are activated this way, so if you do switch on the TV and nothing appears this is normal. As no mods that require TV activation are present

??? example "📷 Show me"
    ![Interacting Vs TV](../guides/assets/apartment_tv.png){ width="500" }	
	
</details>

!!! tip pt-invite "Come and hang out"
    All set up? Bring your first screenshots to our Discord and come and chat with the rest of the crew.

    [Join our Discord](https://discord.gg/QvYzYZFmnE){ .md-button .pt-invite-button target="_blank" rel="noopener" }

## Moving your save away from Preem Edition

Saves made while Preem Edition is installed can depend on **Nova City 2**, the
custom weather and lighting mod in the collection. If you want to take your
save to a different collection, or play without Preem Edition, it will **not
load properly** unless you follow the steps below first.

!!! warning "Saves made during one of Nova City's weathers crash on load without it"
    If you're removing Nova City, install the **Nova City Uninstall** file in
    its place (and keep RED4ext) so those saves load as sunny instead.

1. Download **Nova City Uninstall** from the
   [Nova City files page](https://www.nexusmods.com/cyberpunk2077/mods/12490?tab=files).
2. Install it **in place of** Nova City 2 (remove Nova City 2 first).
3. Keep **RED4ext** installed.
4. Load your save once to confirm it opens (the weather will be sunny).
   After that, you can move it to your other collection.
