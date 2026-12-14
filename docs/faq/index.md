---
title: FAQ
description: Frequently asked questions about the Preem Team collection.
---

# FAQ // FREQUENTLY REQUESTED DATA

> `> QUERY DATABASE...`
> `> RETURNING TOP RESULTS...`

Answers to the questions the Discord gets asked most. Click a question to
expand it. If yours isn't here, ask in the support channel before opening a
[GitHub Issue](https://github.com/mquiny/Preem-Team/issues),
someone's probably already answered it.

## General

??? question "What is Preem Team, exactly?"
    Preem Team are a bunch of experienced Cyberpunk ethusiasts, looking to make the best collection in Night City. With years of experience with curating collections, 
	we want to bring the best modding experience possible to all. See the [Home page](../index.md)
    for the full philosophy behind it.

??? question "Is this an official CD Projekt Red project?"
    No. Preem Team is a fan-made, community-run collection. It is not
    affiliated with, endorsed by, or associated with CD Projekt Red in any
    way.

??? question "Which game version does the collection support?"
    The one shown on the current Preem Edition card in the
    [Changelog](../changelog/index.md). Stay on that version, even if a newer
    patch is out, until the Changelog lists the new one. See
    [How to Downgrade](../guides/downgrading.md) if you've already updated.

??? question "Is Preem Team free?"
    Yes. The only cost is how you install it, as a Nexus mods free member, or upgrade to a nexus premium user, to enjoy faster download times, and near one click installations.

## Installation & Setup

??? question "Do I need to know how to mod already?"
    No. [Installation](../installation/index.md) is written assuming zero
    prior modding experience, and is very easy to follow. If you do get stuck, we're always on hand to help in our [Discord](https://discord.gg/QvYzYZFmnE)

??? question "Vortex or manual install, which is better?"
    Vortex is recommended for this collection, given we have over 1100 mods, manually installing all of them will be a giant pain in the backside, Vortex is easier to use, and it manages the mods and conflicts automatically.

??? question "Can I merge Preem Edition with another collection"
    We generally recommend you don't, as this is a more advanced and in-depth thing to attempt. For most major collections, such as WTNC or NCR, you will run into a ton of issues with duplicated mods, or mods that clash with ours. So we advise against merging Preem Edition with WTNC.

    There are some collections "Such as preset or graphics collections" which can be merged with Preem Edition, however make sure to again double check no mods inside that collection is a duplicated of a mod we already include


    !!! example "Merging collections"
        As a quick example, lets say you installed Preem Edition, which has all the latest versions of the mods. You now attempt to merge it with WTNC, which has mods that's 1 version behind Preem Edition, vortex will then install all mods together. So you will have for example. Red4ext v1.1 (Preem Edition), and also Red4ext v1.0 (WTNC), and this is where your issue will appear, your game will not run with 2 versions of Red4ext installed. And vortex might not flag this up as a conflict. So you might not straight away find the issue. And this is an example of 1 mod, now picture that happening to over 30 mods, you will be spending hours trying to find each conflicting mod. So again, we recommend you don't merge multiple collections.


??? question "Is installation newbie friendly?"
    - [ ] This guide assumes you have **NEVER** used a previous collection, or installed any mods through Vortex, or manually adding the zip files to your game directories
    - [ ] If this is not the case, then please perform a [Clean Install](../guides/clean_install.md) before attempting installation. This will help ensure no previous modding attempt interfere with this collection install

??? question "Do I need a load order?"
    - [ ] Cyberpunk does not require a load order, any load ordering is handled by renaming .archive files using ASCII-alphabetical ordering. Load order generally only matters for texture mods, since other types of mods should never be conflicting or overwriting the same files.

??? question "Do I need RedMOD?"
    - [ ] This collection, similar to many other collection, does not require RedMOD to be installed, so leave this uninstalled in your game launcher and leave "Enable mods" unticked in the RedLauncher (This setting does not effect non-RedMod mods).

## Collection Questions

??? question "Can I make changes to the collection"
    You can yes, however make sure you are aware of any potential conflicts you may introduce if a similar mod is already in the collection, if for example you attempt to add the Angel Body Mod, without disabling Preem Editions included EVB (Enhanced Vanilla Breasts) mod, you will have conflicting body mods competing.

    It's important to also make sure any dependencies your "manual" mod might require to function will also need to be checked and installed if they're not included in Preem Edition. So if your mod depends on RedGraph, make sure RedGraph is also installed.

    We have a handy guide [here](https://preem.team/guides/adding_personal_mods/), which can help run you through installing your own mods.


??? question "Do I require a new save file"
    - [ ] Typically no. However this can depend on if you have used a collection/mods prior to installing Preem Edition. And the contents of the mods you installed. So if you installed a collection and it had a mod such as "New Game Plus - Native", which adds a hard-requirement to your save file. Then you would either have to make sure that mod is always enabled, or start a new save file
    - [ ] Preem Edition is built to avoid mods that "soft-lock/hard-lock" your save file to depend on it. So the long and short is, no, you do not need to start a new save
    - [ ] If you are experiencing issues with your previous save when moving to Preem Edition, it could be because of a mod you've had previously. So you will have to go back and enable mods you've had previously to see if your save file loads.

## Troubleshooting

??? question "The game crashes on launch after installing. What do I do?"
    Check [Common Problems](../troubleshooting/common_problems.md) first,
    most launch crashes are covered there. If yours isn't, follow the steps
    on the [Troubleshooting](../troubleshooting/index.md) see if your issue has been covered already.
	
	If you are crashing to desktop after doing a [Clean Install](../guides/clean_install.md) (Flatline Error), simply restart your PC.

??? question "CET console won't open. Is something broken?"
    Usually not, it's most often a keybind conflict. See the
    [CET setup guide](../guides/cet_setup.md#opening-the-console) for
    the fix.

??? question "I updated the collection and now nothing works. Help?"
    You likely have left-over mods from a previous revision, or you have a dirty install, we recommend you perform a [Clean Install](../guides/clean_install.md), as this fixes most issues that can occur after a collection update.

??? question "I keep crashing/get poor performance on the latest graphics drivers"
    This is a difficult one to diagnose, but sometimes you can just randomly crash, during combat, when cruising around, or when taking a smoke break. Unfortunately these are very difficult to pin down, but typically reports of latest graphics drivers from Nvidia/AMD causing poor performance or crashes compared to previous versions are reported by multiple people. So if you have ruled out most 'typical' diagnosis steps, a faulty graphics driver can also be the culprit, and require a driver rollback

---

<div class="pt-flavor">
"Ask a question in the Discord and you'll get five answers. Ask it here and you'll get one." - FAQ maintainers
</div>
