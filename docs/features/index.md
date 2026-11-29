---
title: Features
description: A showcase of the standout features and mods in the Preem Team collection.
hide:
  - toc
---

# FEATURES // NIGHT CITY, UPGRADED

> `> RENDERING SHOWCASE FEED...`
> `> STAND BY FOR VISUAL CONFIRMATION...`

A handful of the collection's headline mods, in motion. This isn't the
full mod list, just the stuff that changes how Night City feels the moment
you boot in.

!!! info "Curious to what's included?"
    Click on any mod below for a full breakdown of what it does. Use the
    search box to find a specific mod or feature, and expand or collapse
    each category to keep things tidy.

<!--
  HOW THIS PAGE IS BUILT
  ----------------------
  Each category is a <details class="pt-mod-group">. Add `open` to have it
  expanded by default. Inside its grid, every mod is a card <button> plus
  a matching <dialog> (linked by data-pt-feature-open="<dialog id>").

  Inside a dialog, every <section class="pt-mod-tab" data-label="..."> is
  one tab in the popup (Overview, What it adds, Config, ...). A dialog with
  only one section shows no tab bar. Images use data-src (not src) so they
  only download when their tab is actually viewed.

  The card's data-tags attribute is extra search keywords that aren't in
  the visible text. The search also looks inside the popup's text.
-->

<div class="pt-mods" data-pt-mods markdown="1">

<div class="pt-mods-toolbar">
<input type="search" class="pt-mods-search" data-pt-mods-search placeholder="Search mods and features..." aria-label="Search mods">
<button type="button" class="pt-mods-toggle-all" data-pt-mods-expand>Expand all</button>
<button type="button" class="pt-mods-toggle-all" data-pt-mods-collapse>Collapse all</button>
</div>

<p class="pt-mods-empty" data-pt-mods-empty hidden>No mods match that search. Try a different keyword.</p>

<!-- ===================================================================== -->
<details class="pt-mod-group" open markdown="1">
<summary><span class="pt-mod-group-icon">🛡️</span><span class="pt-mod-group-name">Survival & Immersion</span><span class="pt-mod-group-count" data-pt-group-count></span></summary>
<div class="pt-mod-grid" markdown="1">

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-darkfuture" data-tags="survival hunger thirst fatigue addiction needs nerve injury fast travel drink anywhere smoking cigarettes alcohol">
<span class="pt-mod-card-name">Dark Future</span>
<span class="pt-mod-card-tagline">Hunger, thirst, fatigue and real survival stakes.</span>
</button>

<dialog class="pt-feature-modal" id="mod-darkfuture" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Dark Future</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">
<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/survival_darkfuture_statuses.avif" alt="Dark Future survival systems in action">
</div>
<div class="pt-feature-modal-text" markdown="1">

Night City stops being a theme park and starts being a place you have to
survive. Dark Future is a full urban survival overhaul: V has to keep their
head straight, stay fed, watered and rested, and keep coming home to one of
their apartments to recover.

It's built to feel like part of the base game, and it scales both ways.
Survival fans can crank it up, and anyone who just wants a bit more
immersion can dial it back. Almost every system can be tuned or switched
off in Mod Settings.

</div>
</div>

<div class="pt-mod-videos">
<iframe data-src="https://www.youtube-nocookie.com/embed/N-9NoC5yjKY" title="Dark Future 2.0 Trailer" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
<iframe data-src="https://www.youtube-nocookie.com/embed/gAnK3IIIdgc" title="Dark Future overview by JuiceHead" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</div>

There's a lot going on: Nerve, Basic Needs, Injury, Addiction and a
rebalance of almost every consumable. You don't need to learn it all up
front. In-game tutorials pop up as each system becomes relevant, so you can
pick it up as you play.

- **Official wiki** (full documentation): [wiki.darkfuture2077.com](https://wiki.darkfuture2077.com)
- **Mod page:** [Dark Future on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/16300)
- **Source code:** [DarkFortuneTeller/DarkFuture on GitHub](https://github.com/DarkFortuneTeller/DarkFuture)

<span class="pt-feature-caption">Heads up: Dark Future deals with themes of addiction and anxiety. Those systems can be disabled in Mod Settings.</span>

</section>

<section class="pt-mod-tab" data-label="What it adds" markdown="1">

<span class="pt-feature-caption">A condensed summary by the Preem Team. For every number and detail, see the [Dark Future wiki](https://wiki.darkfuture2077.com) and the [Nexus page](https://www.nexusmods.com/cyberpunk2077/mods/16300).</span>

### Nerve

Nerve is the core mechanic, a measure of how composed V is.

- **Low Nerve:** heavy breathing, shaky aim, and slower Stamina recovery.
- **Very low Nerve:** V is too nauseous to eat or drink and too wound up to sleep.
- **Zero Nerve:** a fatal heart attack. It's the only need that can kill you, and death can be turned off.
- **Drains fast** in combat and while being traced by quickhacks, and slowly whenever your other needs aren't met.
- **Restored by** relaxing (showering, sleeping, dancing, time with a romantic partner and more), or by alcohol, cigarettes and narcotics, all of which are addictive.

With Fast Travel off and vehicle summoning limited, there's a constant
choice between heading home to recover and pushing your luck out in the city.

### Basic Needs

Four meters sit under the Health and Stamina bars and hide themselves when
everything's fine. Each runs from 100 down, with harsher penalties at 85,
75, 50 and 25. Spoken lines and visual cues tell you when something changes,
and everything pauses during important scenes.

| Need | Drains from | Restored by | When low | Penalties (85 / 75 / 50 / 25) |
|---|---|---|---|---|
| **Nerve** | Combat, being traced, unmet needs | Relaxing, certain substances | Worse aim, eating, drinking, sleeping and Stamina recovery | On Edge, Anxious, Distressed, Desperate |
| **Hydration** | Time | Non-alcoholic drinks | Lower Stamina regen, sprinting and jumping cost Stamina | Slightly Thirsty, Thirsty, Parched, Dehydrated |
| **Nutrition** | Time | Food | Lower max Health and regen, slower melee swings | Slightly Hungry, Hungry, Famished, Starving |
| **Energy** | Time | Sleep (or briefly caffeine and narcotics) | Lower max Stamina, RAM recovery and reload speed | Drained, Tired, Fatigued, Exhausted |

Meter colour, size, position and behaviour are all configurable.

### Hideouts and world interactions

- The healthiest way to recover is back at one of V's hideouts. Consumables can only top up Energy a limited number of times a day, so you'll need to sleep eventually, and only V's own beds work.
- Interactions out in the world count too, like dancing in a club to restore Nerve.
- Interactions that involve consuming something give the same effects as the matching item. V's coffee machine works like a coffee, and drinking at a bar or smoking at home counts toward addiction.

### Checking your status

Hold the Weapon Wheel button (**Alt** / **Y** / **Triangle** by default) to
see your needs meters and every active status effect. The meters also show
in the Inventory and Skip Time screens. Experienced players can turn on
*Hide Persistent Status Icons* for a cleaner HUD.

### Addiction

Everything that restores Nerve is addictive. Occasional use is fine, since
built-up addiction fades over time, but a message tells you when you've
crossed the line.

- **Alcohol:** moderate Nerve, lower Mitigation Strength and reload speed. Stacking it grants *Numbed* (bonus Armor). Hard to get hooked on.
- **Nicotine:** lots of Nerve, but lower max Stamina, and sprinting and jumping cost Stamina. Fairly easy to get hooked on. Old junk cigarette packs are now usable, and Vargas Black Label is finally buyable.
- **Narcotics:** big Energy and Nerve boosts and strong combat buffs, at the cost of max Health. Very easy to get hooked on. Mr. Whitey is now a narcotic, and the new *Glitter* slows time.

Once addicted, **Withdrawal** caps how much Nerve you can recover, shown as
a shaded section of the Nerve meter. Using again clears the withdrawal but
makes the addiction worse and resets your progress. Severity goes
*Early-Stage → Advanced → Severe → Dependency*. Time is the only cure: ride
out the withdrawals and the final *Cessation* stage, with **Addiquit** from
Medpoint vendors to take the edge off.

### Injury

Taking damage eventually gives V stacks of **Injury**, which weaken healing
items and Health regen. Health Boosters are now **Trauma Kits**, which also
clear a stack. Injury can be tuned or disabled.

### Consumables

- Consumables weigh more, and by default they can't be stored in V's stash, so use it or lose it.
- Items usable mid-fight are labelled **Combat Consumable**.
- **New items:** Addiquit (ignore withdrawal, costs Energy), Emergency Cardioregulator (an emergency Nerve boost in combat), Endotrisine (less Nerve lost in combat), Glitter, and new cigarette brands.
- **Food and drink** restore Nutrition and Hydration. Cheap vending-machine stuff costs a little Nerve, while quality vendor food grants the Nourishment and Hydrated bonuses. Caffeine gives temporary Energy.
- Boosters have been rebalanced to fit the new systems.

### Cyberware

Two new cyberware are sold at most Ripperdocs from level 17, starting at
Tier 3 and upgradable to Tier 5++:

- **Syn-Lungs:** cut from the base game, now back.
- **Endorphin Regulator:** a new implant.

**Second Heart** has also been updated to help protect you from a Nerve
heart attack.

### Getting around

- **Fast Travel** at DataTerms and metro gates is off by default. Map markers stay so you can still find your bearings. You can turn it back on, or keep using your own fast travel mod.
- **Vehicle summoning** now uses *Summon Credits* that recharge over time, a bit like healing item charges, so you'll be riding the metro and stealing cars more often.
- **Sleeping in vehicles:** hold **X** (keyboard) or **D-Pad Right** in a parked, enclosed vehicle that's off the road. It's less restful than a bed, and gangs might ambush you.

### Crafting, perks and other changes

- Crafting only works near one of V's stashes, so the menu option and hotkey are removed elsewhere.
- Several perks have been tweaked or reworded to fit the new systems.
- Lower carry capacity and adjusted Stamina recovery time (both configurable).
- **Smoking** effects (visual and sound) that don't lock up movement, so V can light up whenever they like.
- **Drinking** at bars and in certain hideouts, with the same effects as drinking from your inventory.
- Plenty of base-game bug fixes, all listed on the [wiki](https://wiki.darkfuture2077.com).

</section>

<section class="pt-mod-tab" data-label="Config" markdown="1">

Almost everything in Dark Future can be tuned or switched off from the
in-game **Mod Settings** menu. Some of the bigger switches:

- **Nerve:** how fast it drains, and whether hitting 0 kills you.
- **Needs HUD:** meter colour, size, position and behaviour, plus *Hide Persistent Status Icons*.
- **Addiction and Injury:** tune or disable each one.
- **Disable Fast Travel:** on by default. Turn it off if you use another fast travel mod.
- **Stash:** whether consumables can be stored.
- **Limit Crafting to Stash:** on by default.
- **Sleeping in vehicles:** turn it and gang ambushes on or off.
- **Carry capacity** and **Stamina recovery time**.

The full list of settings is on the
[Dark Future wiki](https://wiki.darkfuture2077.com).

</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-weeee" data-tags="h10 exit apartment megabuilding garbage chute slide deceptious">
<span class="pt-mod-card-name">Weeee</span>
<span class="pt-mod-card-tagline">A new, stylish(ish) way out of H10.</span>
</button>

<dialog class="pt-feature-modal" id="mod-weeee" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Weeee (New H10 Exit)</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">
<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/immersion_weeeee.avif" alt="Weeee mod in action">
</div>
<div class="pt-feature-modal-text" markdown="1">

Leave the H10 apartment block in...style? Yeah you land in a heap of
garbage, guess Night City always has the last laugh.

Weeee adds a garbage chute slide down the north side of Megabuilding H10,
which is a lot quicker (and a lot more fun) than waiting for the elevator.

**How to use it:** head to the top of the chute near Coach Fred and use the
interaction. If you haven't visited V's H10 apartment since installing,
stop by there first so the mod can switch itself on.

- **Mod page:** [Weeee (New H10 Exit) on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/22334), by Deceptious

</div>
</div>
</section>

<section class="pt-mod-tab" data-label="What it does" markdown="1">

### What it changes

- Opens up a section of window and wall near Coach Fred.
- Adds a full-length garbage chute, with supports, to slide down.
- Adds a garbage pile at the bottom for V to land on.
- Adds a ladder from the garbage pile down to the street. You can also just drop down without taking fatal damage.
- Adds a repeatable scene, so you can ride the chute as often as you like.

### Good to know

- The collision around the garbage pile is approximate, so walking or climbing on it can feel a bit off.
- Right after *The Rescue*, the first meeting with Jackie plays more smoothly if you leave H10 the normal way. Using the chute then doesn't seem to break anything.
- If the chute ever stops working, [Deceptious Quest Core Utilities and Settings](https://www.nexusmods.com/cyberpunk2077/mods/24404) has a reset button in its settings menu. After resetting, revisit V's H10 apartment to switch it back on.

<span class="pt-feature-caption">Requires [ArchiveXL](https://www.nexusmods.com/cyberpunk2077/mods/4198) and [Deceptious Quest Core](https://www.nexusmods.com/cyberpunk2077/mods/7831), both already included in the collection. Phantom Liberty isn't needed.</span>

</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-truenightvision" data-tags="night vision thermal heat vision kiroshi optics eyes cyberware">
<span class="pt-mod-card-name">True Night Vision</span>
<span class="pt-mod-card-tagline">Night and thermal vision from your Kiroshis, coloured by your chrome.</span>
</button>

<dialog class="pt-feature-modal" id="mod-truenightvision" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">True Night Vision</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

Got good enough Kiroshis? Tap a key and the night lights up. Eye
cyberware of a high enough tier gives V **night vision**, and top-end
optics add **thermal imaging** too. Each manufacturer has its own colour,
like classic green Kiroshi, cold blue Advanced Kiroshi or red Raptor
optics, so your chrome decides the look.

- **Mod page:** [True Night Vision on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/28627), by DigitalVixen

</section>

<section class="pt-mod-tab" data-label="What it adds" markdown="1">

<span class="pt-feature-caption">A condensed summary by the Preem Team. See the [Nexus page](https://www.nexusmods.com/cyberpunk2077/mods/28627) for the full details.</span>

- **Night vision** from tier 3 eye cyberware and above (by default).
- **Thermal vision** from tier 5 (by default). Hover over your eye implant in the cyberware screen to see what it supports and which hotkeys it uses.
- **A colour per manufacturer:** Kiroshi green, Advanced and Hiruko cold blue, Futodama amber, Cyphire cyan, Raito blue, Raptor red and Omnitech warm white. Anything else is violet.
- **An optional battery,** shared by night and thermal vision. It drains while in use and recharges when off, better chrome lasts longer, and thermal drains it faster.
- **Works with helmets and visors too:** any gear can be tagged to grant night or heat vision with the DigitalVixen item editor.
- **Immersive Cyberware support (optional):** buy colour lenses, extended batteries and a thermal lens module from ripperdocs.

</section>

<section class="pt-mod-tab" data-label="Config" markdown="1">

The hotkeys live in **Redscript Config Framework → DigitalVixen Hotkeys**.
Everything else opens with the mod's own hotkey (**F8** by default):

- **Minimum cyberware tier** for night vision (default 3) and for thermal (default 5).
- **Enable Battery:** turn the power limit on or off.
- **Unlock NV Tuning:** pick your own colour per type of optics, add night vision to unrecognised modded eyes, and tweak exposure, bloom and the battery bar.

</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-antitheft" data-tags="car theft vehicle stealing hotwire alarm breach hacking minigame">
<span class="pt-mod-card-name">Anti-Theft Measures</span>
<span class="pt-mod-card-tagline">Stealing cars gets risky: alarms, locked brakes, counter-hacks and car bombs.</span>
</button>

<dialog class="pt-feature-modal" id="mod-antitheft" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Anti-Theft Measures</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

Jacking a ride in Night City isn't free any more. Once V hotwires a
stolen car, its security system kicks in as a hacking minigame, and
you only get one shot at it. Fail, and the car fights back.

<div class="pt-mod-videos">
<iframe data-src="https://www.youtube-nocookie.com/embed/7U4ZYOBzEEs" title="Anti-Theft Measures" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</div>

- **Mod page:** [Anti-Theft Measures on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/27229), by NightlyNow

</section>

<section class="pt-mod-tab" data-label="What it adds" markdown="1">

<span class="pt-feature-caption">A condensed summary by the Preem Team. See the [Nexus page](https://www.nexusmods.com/cyberpunk2077/mods/27229) for the full details.</span>

### What a failed breach can trigger

- **Alarm:** a blaring siren and flashing lights that nearby NPCs react to.
- **Brake lock:** the car still moves, but badly, until the lock gives out. A budget option.
- **Tyre deflation:** a common and effective deterrent.
- **Car bomb:** instant or delayed detonation, so floor it or bail out.
- **NCPD alert:** for owners with cops on the payroll.
- **Private security:** three levels of armed response, found on premium rides.
- **Eddie drain:** the car hacks your account and pays its owner.
- **Optics and audio glitch:** partial blindness and deafness while you try to escape. Luxury cars only.
- **Silent reboot:** even after a successful breach, a luxury car's system can quietly come back and hack you later, unless you destroy the car.

### How it scales

- Cheap cars have cheap security, and expensive cars get the nasty stuff.
- **Dark Future integration:** a botched theft costs V Nerve.

</section>

<section class="pt-mod-tab" data-label="Config" markdown="1">

Highly configurable from the in-game **Mod Settings**, including the odds
of each countermeasure, so every theft can still surprise you.

</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-stealthrunner" data-tags="stealth ghost pacifist no-touch shadow hero perks pickpocket objectives">
<span class="pt-mod-card-name">Stealthrunner</span>
<span class="pt-mod-card-tagline">Stealth challenges on every quest and gig, with rewards and a new perk tree.</span>
</button>

<dialog class="pt-feature-modal" id="mod-stealthrunner" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Stealthrunner</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

Play quiet and get paid for it. Stealthrunner adds optional stealth
challenges to almost every quest, gig and NCPD hustle, including Phantom
Liberty. Pull them off and you earn XP, Street Cred, eddies and recipes,
and you work toward a new stealth perk tree with abilities like
**pickpocketing**.

<div class="pt-mod-videos">
<iframe data-src="https://www.youtube-nocookie.com/embed/NfckQKKiuo0" title="Stealthrunner" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</div>

- **Mod page:** [Stealthrunner on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/7616), by rmk1234

</section>

<section class="pt-mod-tab" data-label="What it adds" markdown="1">

<span class="pt-feature-caption">A condensed summary by the Preem Team. See the [Nexus page](https://www.nexusmods.com/cyberpunk2077/mods/7616) for the full details.</span>

### Objectives

| Objective | Goal | Reward |
|---|---|---|
| **Ghost** | Never get detected | Eddies, Headhunter XP |
| **Shadow** | Don't arouse any suspicion | Eddies, Headhunter XP |
| **Pacifist** | Don't kill any humans | XP, Street Cred |
| **No-Touch** | Don't attack anyone | XP, Street Cred, Headhunter XP |
| **Hero** | Save every civilian at risk | Eddies, weapon recipe |

They're shown under your normal quest objectives, and not every mission
has all of them.

### Rewards and the perk tree

- A new **Stealthrunner page** in the Hub tracks your progress and stats.
- Milestones unlock perk points, new ripperdoc cyberware (Lurker and Parasitic camo, a Smart Weapon Jammer, Guardian optics) and the silent *Wind* Ashura.
- A new perk tree of **abilities, not stat boosts**, including Pickpocket, Socket Spy, Jack In (take over cameras without a cyberdeck), Audio Disruption, Console Cowboy, Cyberninja, Energy Shield and Code Injection.
- Starting partway through a playthrough? Reward goals scale down based on your level, so you can still earn most of it.

</section>

<section class="pt-mod-tab" data-label="Config" markdown="1">

Under **Mods → Stealthrunner** you can toggle its HUD elements, tune the
rewards, add extra stealth difficulty, and adjust the values of its perks.

</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-trueflashlight" data-tags="flashlight torch light tactical battery blind dark">
<span class="pt-mod-card-name">True Flashlight</span>
<span class="pt-mod-card-tagline">A weapon-mounted tactical light with batteries, glare and enemies who spot it.</span>
</button>

<dialog class="pt-feature-modal" id="mod-trueflashlight" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">True Flashlight</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

Your flashlight becomes real tactical gear. The beam follows your gun
barrel rather than floating with the camera, enemies in hostile areas
can spot it in the dark, and a high-output tactical mode can blind
anyone caught in it at close range. Just keep an eye on the battery.

- **Mod page:** [True Flashlight on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/28873), by ApoKrytia

</section>

<section class="pt-mod-tab" data-label="What it adds" markdown="1">

<span class="pt-feature-caption">A condensed summary by the Preem Team. See the [Nexus page](https://www.nexusmods.com/cyberpunk2077/mods/28873) for the full details.</span>

### A light on your weapon
- The beam follows your muzzle through reloads, sprinting and sway, spreading and dimming as it goes.
- An optional mode only lets the flashlight work with a supported scope or helmet, or with buyable weapon mods (a flashlight module, a bigger battery and a faster capacitor).

### Enemies can see it
- In restricted and dangerous areas, NPCs in or near the beam can spot you, but walls and terrain block it.
- The click of the switch can be heard.
- Detection range drops in daylight and in rain, and elites and MaxTac spot lights from further away.

### Tactical mode
- 10x brightness, optionally only while aiming down sights.
- Blinds enemies at close range in the dark, perfect for breaching a room.

### Power
- A **battery** runs the normal beam and flickers and dims as it runs low.
- A separate **capacitor** runs tactical mode. It drains fast and overheats if overused.
- Both recharge while the light is off, much faster inside a vehicle.
- Bigger guns carry bigger batteries. Tech and smart weapons cost extra power.
- EMP hits and weapon malfunctions knock the light out.

</section>

<section class="pt-mod-tab" data-label="Config" markdown="1">

Everything is in the **Redscript Configuration Framework** hub:

- **Battery presets:** Entertainment, Balanced, Realistic (no auto-recharge) or fully Custom.
- **Light:** brightness, range, beam width, edge softness, 10 colour presets or custom RGB, and the switch sound.
- **Detection:** how visible the light makes you, detection ranges, and how crouching, rain and time of day affect it.
- **Controls:** keyboard and controller modifier keys.

</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-judyconversations" data-tags="judy alvarez romance conversations dialogue">
<span class="pt-mod-card-name">Judy Conversations Addon</span>
<span class="pt-mod-card-tagline">More conversations with Judy Alvarez.</span>
</button>

<dialog class="pt-feature-modal" id="mod-judyconversations" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Judy Conversations Addon</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

More time with Judy Alvarez: new conversations that add to her story
and your relationship with her.

- **Mod page:** [Judy Conversations Addon on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/31463)

</section>

</div>
</div>
</dialog>

</div>
</details>

<!-- ===================================================================== -->
<details class="pt-mod-group" open markdown="1">
<summary><span class="pt-mod-group-icon">🎥</span><span class="pt-mod-group-name">Camera & Exploration</span><span class="pt-mod-group-count" data-pt-group-count></span></summary>
<div class="pt-mod-grid" markdown="1">

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-thirdperson" data-tags="3rd person camera tpp">
<span class="pt-mod-card-name">Third Person</span>
<span class="pt-mod-card-tagline">Full third-person camera for walking, driving and combat.</span>
</button>

<dialog class="pt-feature-modal" id="mod-thirdperson" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Third Person</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">
<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/3rdperson.avif" alt="Third person camera mode while exploring Night City">
</div>
<div class="pt-feature-modal-text" markdown="1">

A full third-person camera for walking, driving, and combat,
so every cyberware sculpt, outfit, and paint job you've agonized over
actually gets seen, not just glimpsed in a mirror or a menu preview.
Switches back to first person instantly whenever you want it in the CET Menu.

<span class="pt-feature-caption">This mod is currently very new, so expect bugs and issues to occur while this mod matures.</span>

</div>
</div>
</section>

</div>
</div>
</dialog>

</div>
</details>

<!-- ===================================================================== -->
<details class="pt-mod-group" open markdown="1">
<summary><span class="pt-mod-group-icon">🚗</span><span class="pt-mod-group-name">Vehicles</span><span class="pt-mod-group-count" data-pt-group-count></span></summary>
<div class="pt-mod-grid" markdown="1">

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-supra" data-tags="car toyota tuner">
<span class="pt-mod-card-name">Toyota Supra Mk3</span>
<span class="pt-mod-card-tagline">A street-tuner icon, in world spawns and on V's computer.</span>
</button>

<dialog class="pt-feature-modal" id="mod-supra" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Toyota Supra Mk3</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">
<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/vehicle_supra.avif" alt="Toyota Supra Mk3 added to Night City">
</div>
<div class="pt-feature-modal-text" markdown="1">

New rides keep getting added straight into world spawns and available to
purchase on V's computer, from the everyday to the absurd. First up: a proper
street-tuner icon straight out of Night City's underground racing scene.
Cruise around the City of Dreams in style.

</div>
</div>
</section>

</div>
</div>
</dialog>

</div>
</details>

<!-- ===================================================================== -->
<details class="pt-mod-group" open markdown="1">
<summary><span class="pt-mod-group-icon">⚡</span><span class="pt-mod-group-name">Cyberware</span><span class="pt-mod-group-count" data-pt-group-count></span></summary>
<div class="pt-mod-grid" markdown="1">

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-cyberwareex" data-tags="cyberware slots ripperdoc sandevistan berserk cyberdeck operating system overclock">
<span class="pt-mod-card-name">Cyberware-EX</span>
<span class="pt-mod-card-tagline">Extra cyberware slots, so you can run Cyberdeck, Sandevistan and Berserk together.</span>
</button>

<dialog class="pt-feature-modal" id="mod-cyberwareex" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Cyberware-EX</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

Why choose? Cyberware-EX adds extra cyberware slots, so you can stack
implants that the base game won't let you combine. That includes running
a **Cyberdeck, Sandevistan and Berserk at the same time**.

- **Mod page:** [Cyberware-EX on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/9429), by psiberx

</section>

<section class="pt-mod-tab" data-label="What it adds" markdown="1">

<span class="pt-feature-caption">A condensed summary by the Preem Team. See the [Nexus page](https://www.nexusmods.com/cyberpunk2077/mods/9429) for the full details.</span>

- **New cyberware slots** in the operating system, eyes, arms and legs areas.
- **New combinations:** Cyberdeck + Sandevistan + Berserk, Projectile Launcher + melee cyberarms, and Charged Jump + Double Jump.
- **Two ways to get slots:**
    - *Expansion mode:* slots unlock as you invest in the matching perks. Hover over a slot to see which one.
    - *Override mode:* buy extra slots from ripperdocs for eddies.
- Built into the ripperdoc and Hub cyberware screens.

### Using multiple operating systems
- **Sandevistan:** the ability key (while not blocking, if you also have Berserk).
- **Berserk:** the ability key while blocking, if you also have a Sandevistan.
- **Overclock:** hold the ability key (or press the left stick while scanning on a controller).

</section>

</div>
</div>
</dialog>

</div>
</details>

<!-- ===================================================================== -->
<details class="pt-mod-group" open markdown="1">
<summary><span class="pt-mod-group-icon">⚔️</span><span class="pt-mod-group-name">Combat</span><span class="pt-mod-group-count" data-pt-group-count></span></summary>
<div class="pt-mod-grid" markdown="1">

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-muchbetterai" data-tags="enhanced ai enemies npc flanking cover stealth squad fireteam netrunner grenades mbai">
<span class="pt-mod-card-name">Much Better AI</span>
<span class="pt-mod-card-tagline">Enemies that flank, coordinate, hunt you down and fight like their faction.</span>
</button>

<dialog class="pt-feature-modal" id="mod-muchbetterai" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Much Better AI</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">
<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/balloon_fight.avif" alt="Much Better AI enemy combat in action">
</div>
<div class="pt-feature-modal-text" markdown="1">

No more gonks standing in the open trading shots. Much Better AI rebuilds
how enemies aim, move, search and work together. Hide behind cover and
they'll find a new angle. Duck out of sight and they'll come looking where
they last saw or heard you.

Squads flank, suppress and throw grenades with a purpose. Enemies use
their own cyberware, netrunners buff their allies, and every faction
fights in its own style. An Animals brawl plays nothing like an Arasaka
firefight.

- **Mod page:** [Much Better AI on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/31402), by 0nlyQ

<span class="pt-feature-caption">Placeholder preview, final capture coming soon.</span>

</div>
</div>
</section>

<section class="pt-mod-tab" data-label="What it adds" markdown="1">

<span class="pt-feature-caption">A condensed summary by the Preem Team. See the [Nexus page](https://www.nexusmods.com/cyberpunk2077/mods/31402) for the full breakdown.</span>

### Marksmanship

- Range and weapon matter. Pistols and shotguns fall off at distance, and precision weapons get better with time to aim.
- How fast enemies aim, take their first shot and recover between bursts depends on weapon, distance, rank and faction.
- Keep moving. Strafing, changing direction, dodging and driving all throw off their aim, and they're less accurate while moving themselves.
- Only the part of V that's peeking out of cover can be hit. If the shot is blocked, they'll move rather than shoot the wall.
- Smoke, blindness and Optical Camo hurt their accuracy. Enemies with a Sandevistan or Kerenzikov can shoot your grenades out of the air.

### Footwork

- Cover isn't a safe spot any more. Enemies look for an angle on you, and Tech weapons still shoot through it.
- They chase you through doors, up and down floors, and out past the edge of their area.
- Roofs and platforms aren't safe either, because enemies can jump and climb up to you.
- Shotgunners push in close, while long-range fighters back off to keep their distance.
- They strafe, dodge when you hold your aim on them, and spread out instead of piling into the same doorway.

### Enemy abilities

- **Melee fighters** block, parry, counter and break your guard. Brute-force gangs swing heavy, while trained fighters parry and counter.
- **Sandevistan:** dodge, dash in for a shot, sprint to cover, or close in for a melee attack.
- **Charge Jump:** melee enemies leap in to close the gap.
- **Kerenzikov:** sidestep melee swings and gunfire.
- **Berserk:** some heavy melee enemies get double damage for 30 seconds at half health, or when a squadmate dies.
- **Optical Camo:** cloak on approach, or to reposition and reload.
- **Tech weapons:** charge shots when you duck behind cover.
- **Grapples:** tougher enemies break free sooner. Gorilla Arms let V hold weaker enemies indefinitely, and Body helps against stronger ones.

### More enemies in melee

More enemies can swing at once instead of taking turns. The Animals have no
limit, Tyger Claws and Scavengers allow four, Maelstrom, Valentinos and
Wraiths allow three, and everyone else two per squad. Any number can still
close in on you.

### Stealth

- Guards investigate at **25%** detection and go on alert at **50%**. Once alerted, even a split-second glimpse sets them off.
- Crouching and cover slow detection, and smoke and Optical Camo help hide you. Higher ranks can see further.
- After losing you, guards check where they last saw you and spread out to search.
- A body only gets found if a guard or camera actually sees it, which puts the whole camp on alert.
- A suppressed shot that doesn't kill makes the camp take cover, and someone throws a recon grenade that can reveal you.
- Cameras send a guard to check at 25% and raise the alarm at 50%. Destroy one near a netrunner on the same network and they'll notice it go offline.

### Noise

Running, jumping, landing, climbing, vaulting, dodging, opening doors,
reloading, swapping weapons, dropping or dumping bodies, and breaking
things all make noise. Quiet sounds send a guard to check, and loud ones
put everyone nearby on alert. Suppressed shots carry less far.

### Environment

- Gunners shoot explosive hazards near you.
- Netrunners can overload electronics with EMP, set off traps and blow up empty vehicles.
- Hold a grenade too long and an enemy netrunner can hack it to blow up in your hand. You get a warning, so throw it fast.
- **Optional, off by default:** netrunners take over cars to run V down.

### Enemy rank and temperament

Rank decides how good an enemy is: aim, tracking, fire rate, dodges, sight
range and how fast they break free of grapples. It runs from **Trash**,
**Weak**, **Normal**, **Rare**, **Officer** and **Elite** up to **Boss**
and **MaxTac**.

Temperament decides how they play:

- **Cautious** and **Defensive** enemies keep their distance and stay in cover.
- **Balanced** enemies hold the middle of their weapon's range.
- **Aggressive** and **Reckless** enemies rush you and take risks.

### Fireteam (squad tactics)

| Role | What they do |
|---|---|
| **Flanker** | Works around your cover to hit you from a new angle. |
| **Grenadier** | Punishes camping, reloading, healing and close pushes, and covers advancing allies. |
| **Netrunner** | Hacks V to set up a teammate's play. A support icon shows who they're helping. |
| **Suppressor** | Pins down a lane with automatic fire. Their reload is your chance to move. |
| **Protector** | Guards a netrunner while they back away from threats. |

**Support netrunners** can upload buffs to their allies instead of hacking
you: faster Tech charging, better aim, stagger immunity, a short cloak, or
a speed boost. Look for the cyan link.

**Grenades** are chosen for the situation: frag to flush you out, incendiary
to force you to move, flashbangs and smoke to cover a push, and more.
Squads armed with SMGs and shotguns also carry smoke, and rifle and LMG
squads carry cutting grenades.

### Faction styles

Every faction fights differently: how much they use cover, how far away
they stay, how they flank, which grenades they throw and how their
netrunners help.

- **Corporations and military:** Militech and NUSA suppress and flank wide, Arasaka sticks to rifles and side angles, Barghest pushes with grenades, Kang Tao fights from long range, and NetWatch, MaxTac and Trauma Team guard their netrunners closely.
- **Gangs:** the Animals charge in with shotguns and fists, Maelstrom pushes hard with EMP grenades, the Tyger Claws flank wide with pistols and SMGs, the Voodoo Boys protect their netrunners, 6th Street suppresses from range, and the Wraiths flank with rifles and shotguns.

</section>

<section class="pt-mod-tab" data-label="Config" markdown="1">

Everything lives in-game under **Mods → Much Better AI**. Each section of
the mod can be switched off on its own, and most have extra sliders:

- **Marksmanship:** enemy accuracy, aiming speed, burst timing, how much your movement throws off their aim, and grenade interception.
- **Footwork:** repositioning, chasing you, strafing, dodging, faction movement styles, and how much they use cover.
- **Enemy Abilities:** melee styles, grapple escapes, and Sandevistan, Charge Jump, Kerenzikov, Berserk, Optical Camo and Tech charge use, plus support netrunners.
- **Aggression:** how many enemies can melee you at once.
- **Stealth:** rank-based vision, detection speed, investigations, searching, camp alerts, body discovery, silent hits and cameras.
- **Player Acoustics:** which sounds enemies can hear (footsteps, jumps, doors, reloads, bodies, gunfire) and how far each one carries.
- **Environment:** hazard shots, netrunner device hacks, held-grenade hacks, car takeover (off by default) and how often they happen.
- **Fireteam:** flankers, grenadiers, support netrunners, suppressors and protectors, how often they flank, and the gap between grenades.

<span class="pt-feature-caption">Some options depend on others. Flankers, Suppressors and Protectors need Footwork, and support netrunners need Fireteam.</span>

</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-bramido" data-tags="jackie machete iconic weapon melee">
<span class="pt-mod-card-name">Weapon - Bramido</span>
<span class="pt-mod-card-tagline">Jackie's iconic machete.</span>
</button>

<dialog class="pt-feature-modal" id="mod-bramido" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Weapon - Bramido</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">
<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/weapon-jackiesmachete.avif" alt="Wield Jackie's Machete">
</div>
<div class="pt-feature-modal-text" markdown="1">

Run around Night City with Jackie's iconic weapon, 'Bramido'.

<span class="pt-feature-caption">Feature of the [Jackie's Machete - New Iconic Weapon](https://www.nexusmods.com/cyberpunk2077/mods/19608) mod.</span>

</div>
</div>
</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-militechsights" data-tags="scope sight night vision militech optics">
<span class="pt-mod-card-name">New Scopes - Militech Sight Pack</span>
<span class="pt-mod-card-tagline">New sights, including a night vision scope.</span>
</button>

<dialog class="pt-feature-modal" id="mod-militechsights" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">New Scopes - Militech Sight Pack</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">
<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/new-scopes.avif" alt="Militech Sight Pack night vision scope">
</div>
<div class="pt-feature-modal-text" markdown="1">

Level up your sights, and see everything through a different lens,
featuring the Militech Sight Pack - Night Vision scope.

<span class="pt-feature-caption">Feature of the [Militech Sight Pack](https://www.nexusmods.com/cyberpunk2077/mods/25490) mod.</span>

</div>
</div>
</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-tdo" data-tags="tdo sandevistan kerenzikov time dilation slow motion operating system rewind teleport">
<span class="pt-mod-card-name">Time Dilation Overhaul</span>
<span class="pt-mod-card-tagline">Reworked Sandevistans, smarter enemy time dilation and wild new operating systems.</span>
</button>

<dialog class="pt-feature-modal" id="mod-tdo" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Time Dilation Overhaul</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

Time dilation, done properly. Time Dilation Overhaul rebuilds the
Sandevistan so it suits every playstyle, from aggressive gunplay to
defensive melee, with abilities like **rewind**, **teleportation** and
**ricochet volleys**. Enemies get their own time dilation tricks to keep
up with you, and there's a whole set of brand new operating systems to
try.

- **Mod page:** [Time Dilation Overhaul on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/4931), by TeslaCoiled

</section>

<section class="pt-mod-tab" data-label="What it adds" markdown="1">

<span class="pt-feature-caption">A condensed summary by the Preem Team. See the [Nexus page](https://www.nexusmods.com/cyberpunk2077/mods/4931) for the full details.</span>

### The core changes
- **Enemy time dilation:** enemies get different Sandevistan tiers and use them tactically: to match yours, to push you, or to survive at low health.
- **Scanner slow-mo** is no longer unlimited, and how much you get scales with Intelligence.
- **Vehicles:** better handling in slow-mo, and some operating system abilities work while driving.
- Bug fixes and quality-of-life tweaks.

### Operating systems

| Operating system | Style | What it does |
|---|---|---|
| **Zetatech Shrike** | Ranged | Tag targets, then snap your aim from one to the next automatically. |
| **Fuyutsuki Kurosawa** | Melee | Your strikes slow enemies down, and kills heal you and recharge the system. |
| **QianT Warp Dancer** | Time | Freeze time, act, then snap back to where you started as everything happens at once. |
| **MoorE Quantum** | Space | Plan a destination, teleport there, and freeze nearby enemies on arrival. |
| **Militech Apogee** | Momentum | Time freezes while you stand still, but standing still drains your health. |
| **Militech Falcon** | Ranged | Ricocheting bullets, EMP Tech shots, or one volley at every marked Smart target. |
| **Raven Fusillade** | Ranged | Absurd fire rate, absurd recoil. |
| **Dynalar Tanto** | Melee | Parries and crits store charges, which you spend to warp behind a target for a guaranteed crit. |
| **Arasaka Watchdog** | Stealth | When an enemy spots you, it hacks their optics and turns on your Optical Camo. |
| **Anvil Juggernaut** | Defence | Lock in place, take no damage, then release it all as a shockwave. |
| **Wraith Pyrolith** | Tech | Explosive rounds, cluster grenades and much faster grenade cooldowns. |

</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-reinforcements" data-tags="backup reinforcements heat bounty gangs police artillery trauma team">
<span class="pt-mod-card-name">Reinforcements System</span>
<span class="pt-mod-card-tagline">Gangs and corps call for backup, and the longer you fight, the bigger it gets.</span>
</button>

<dialog class="pt-feature-modal" id="mod-reinforcements" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Reinforcements System</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

Start a fight with a gang, Arasaka or Militech and they can **call for
backup**. Watch for the phone icon over someone's head. Let the call go
through and more of them come for you, and every call makes the next
wave bigger.

- **Mod page:** [Reinforcements System on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/21532), by Phoenicia4

</section>

<section class="pt-mod-tab" data-label="What it adds" markdown="1">

<span class="pt-feature-caption">A condensed summary by the Preem Team. See the [Nexus page](https://www.nexusmods.com/cyberpunk2077/mods/21532) for the full details.</span>

### How it works
- After a short grace period, enemies can make a call that takes about 20 seconds. Stop the caller and stop the backup.
- Backup heads straight for you, and enemies can call again about a minute later.
- **Heat** decides how big the response is, from a lone biker up to a full elite squad. Each call raises it.
- Your **Street Cred**, fighting on a gang's turf, and your hidden **bounty** with that faction all make the first wave bigger.

### Every faction has a twist
- **Animals:** always start one heat level higher.
- **Maelstrom:** a 30% chance their backup is much stronger.
- **6th Street:** heat climbs twice as fast on their turf.
- **Voodoo Boys:** send mercs who can't call backup themselves, but start hotter on their turf.
- **Tyger Claws:** vengeful, so their bounty builds three times as fast.
- **Scavengers:** weaker backup, but lots more of it.
- **Arasaka:** some calls go through much faster, and they can bring in AVs.
- **Barghest:** faster calls, with a chance of bringing in their own security forces too.
- **Militech:** in the Badlands, a successful call also brings the police.

### Special enemy abilities
- **Fire Support:** calls an artillery strike on your position. Get indoors.
- **Biomonitor:** downing this enemy alerts their friends (EMP can stop it).
- **Rapid Response:** calls backup much faster.
- **Trauma Team Coverage:** some bosses get rescued by Trauma Team unless you're quick.

</section>

<section class="pt-mod-tab" data-label="Config" markdown="1">

Most of the faction behaviours can be adjusted in the mod's settings.

</section>

</div>
</div>
</dialog>

</div>
</details>

<!-- ===================================================================== -->
<details class="pt-mod-group" open markdown="1">
<summary><span class="pt-mod-group-icon">🧑</span><span class="pt-mod-group-name">Character Creator</span><span class="pt-mod-group-count" data-pt-group-count></span></summary>
<div class="pt-mod-grid" markdown="1">

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-charactercreator" data-tags="cc body hair tattoos makeup skin">
<span class="pt-mod-card-name">New Character Creator Options</span>
<span class="pt-mod-card-tagline">More bodies, hair, tattoos and detail than base-game V.</span>
</button>

<dialog class="pt-feature-modal" id="mod-charactercreator" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">New Character Creator Options</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">
<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/overcharged_unleashed.avif" alt="Expanded character creator options">
</div>
<div class="pt-feature-modal-text" markdown="1">

A huge expansion to character creation, more body options, skin and makeup
detail, tattoos, hairstyles, and cyberware variants than base-game V ever
had. The result is a lot more of *your* V and a lot less "everyone in Night
City looks the same."

<span class="pt-feature-caption">Censor mode enabled for this capture, placeholder preview, final capture coming soon.</span>

</div>
</div>
</section>

</div>
</div>
</dialog>

</div>
</details>

<!-- ===================================================================== -->
<details class="pt-mod-group" open markdown="1">
<summary><span class="pt-mod-group-icon">📸</span><span class="pt-mod-group-name">Photomode</span><span class="pt-mod-group-count" data-pt-group-count></span></summary>
<div class="pt-mod-grid" markdown="1">

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-photomodenpcs" data-tags="photo mode screenshots poses">
<span class="pt-mod-card-name">New Photomode NPCs</span>
<span class="pt-mod-card-tagline">A roster of new posable NPCs for scene building.</span>
</button>

<dialog class="pt-feature-modal" id="mod-photomodenpcs" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">New Photomode NPCs</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">
<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/photmode_ExtendedNPCs.avif" alt="New Photomode NPCs available for posing">
</div>
<div class="pt-feature-modal-text" markdown="1">

A roster of new, posable NPCs added specifically for Photomode, proper
scene-building material for the collection's screenshot crowd, not just
whatever happened to be walking past. Check the
[Showcase](../showcase/index.md) for what the community's already done with
them.

</div>
</div>
</section>

</div>
</div>
</dialog>

</div>
</details>

<!-- ===================================================================== -->
<details class="pt-mod-group" open markdown="1">
<summary><span class="pt-mod-group-icon">🏙️</span><span class="pt-mod-group-name">World & NPCs</span><span class="pt-mod-group-count" data-pt-group-count></span></summary>
<div class="pt-mod-grid" markdown="1">

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-h10vendors" data-tags="food stall coffee megabuilding energized">
<span class="pt-mod-card-name">H10 Food Vendors</span>
<span class="pt-mod-card-tagline">A food stall and free coffee outside H10.</span>
</button>

<dialog class="pt-feature-modal" id="mod-h10vendors" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">H10 Food Vendors</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">
<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/h10_food_vendors.avif" alt="H10 Food Vendors mod adding street food stalls to Night City">
</div>
<div class="pt-feature-modal-text" markdown="1">

Interact more around the H10 apartment, with the H10 Food Vendor mod. Adds a
food stall outside Megabuilding H10 with a selection of food, drink and
consumables and a free coffee machine, with Energized buff.

</div>
</div>
</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-immersivevdialogue" data-tags="voice lines talking johnny silverhand banter dialogue mute">
<span class="pt-mod-card-name">Immersive V Dialogue Expanded</span>
<span class="pt-mod-card-tagline">V finally talks: in combat, behind the wheel, looting and more.</span>
</button>

<dialog class="pt-feature-modal" id="mod-immersivevdialogue" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Immersive V Dialogue Expanded</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

No more silent protagonist. V now reacts out loud during open-world play,
using more than 300 voice lines from the base game. V talks in fights,
behind the wheel, after a crash, while looting, when hurt, when hacking,
and even after a shower or a nap. And since the Relic doesn't come free,
Johnny chimes in from time to time with his own opinion, whether you
asked for it or not.

<div class="pt-mod-videos">
<iframe data-src="https://www.youtube-nocookie.com/embed/iaLYqukzg4M" title="Immersive V Dialogue Expanded showcase" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
<iframe data-src="https://www.youtube-nocookie.com/embed/rEWTUCBfrEA" title="Immersive V Dialogue Expanded showcase 2" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</div>

Works with both female and male V.

- **Mod page:** [Immersive V Dialogue Expanded on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/24377), by skyrayfox

</section>

<section class="pt-mod-tab" data-label="What it adds" markdown="1">

<span class="pt-feature-caption">A condensed summary by the Preem Team. See the [Nexus page](https://www.nexusmods.com/cyberpunk2077/mods/24377) for the full details.</span>

- **300+ voice lines** from the base game, now used during open-world play.
- **V comments on** combat, driving, crashing, looting, taking damage, hacking, sleeping, showering, leaving combat and more.
- **Johnny Silverhand** occasionally shares his thoughts out in the world.
- **Dark Future support:** V speaks up when hungry, thirsty, tired or stressed.
- **Native Interaction Framework support:** lines for dancing, meditating, playing guitar, brewing coffee and more.
- **Equipment-EX support:** V comments when you change weapons or outfits in the inventory or wardrobe.
- Written in redscript with performance in mind, so there are no CET frame drops.

</section>

<section class="pt-mod-tab" data-label="Config" markdown="1">

Everything is in the in-game **Mods** menu. You can switch off any
category of voice lines, or turn down how often V (and Johnny) speak up.

</section>

</div>
</div>
</dialog>

</div>
</details>

</div>

<div class="pt-flavor">
"A screenshot tells you what the collection looks like. This page tells you what it *does*." - Preem Team crew
</div>
