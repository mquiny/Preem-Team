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

    **Page feeling slow or choppy?** Make sure hardware acceleration is turned
    on in your browser's settings, then restart the browser. In Chrome and
    Edge it's called "Use graphics acceleration when available".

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

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-simplexp" data-tags="xp experience level street cred skills progression multiplier slower levelling config">
<span class="pt-mod-card-name">Simple XP Multiplier</span>
<span class="pt-mod-card-tagline">Slower levelling in Preem Edition, adjustable to taste.</span>
</button>

<dialog class="pt-feature-modal" id="mod-simplexp" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Simple XP Multiplier</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

Sets how fast you earn each type of XP. A multiplier of **1.0** is the same as
the unmodded game, and **2.0** doubles it. Preem Edition turns it down so you
level up more slowly.

### Preem Edition's values
| XP type | Multiplier |
| --- | --- |
| Level | **0.6×** |
| Street Cred | **0.3×** |
| Headhunter, Netrunner, Shinobi, Solo and Engineer skills | **0.6×** |

<span class="pt-feature-caption">Set by the PE Config Mod.</span>

- **Mod page:** [Simple XP Multiplier on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/3136), by [rmk1234](https://www.nexusmods.com/cyberpunk2077/users/84555803)

</section>

<section class="pt-mod-tab" data-label="Changing it" markdown="1">
<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/simple_xp_multiplier.webp" alt="Simple XP Multiplier sliders under the RMK Mods tab">
</div>
<div class="pt-feature-modal-text" markdown="1">

Open the **Mods** menu and look under the **RMK** or **RMK MODS** tab. You can
change the values at any time, even mid-game.

- **Combat XP** is rounded down on every hit, so weapons that do lots of small
  hits (shotguns, for example) won't change as much.

<span class="pt-feature-caption">Image by [rmk1234](https://www.nexusmods.com/cyberpunk2077/users/84555803), from the mod page. The values in it are an example, not Preem Edition's.</span>

</div>
</div>
</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-saysomething" data-tags="v voice dialogue thank you goodbye vendors manners immersion">
<span class="pt-mod-card-name">Say Something Damn It</span>
<span class="pt-mod-card-tagline">V finally says thanks and goodbye.</span>
</button>

<dialog class="pt-feature-modal" id="mod-saysomething" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Say Something Damn It</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/say_something_title.webp" alt="V saying "Thank you" after dealing with a vendor">
</div>
<div class="pt-feature-modal-text" markdown="1">

No more silent walk-offs. V says a short, natural line after doing business or
leaving someone's place, using the game's own voice lines in every spoken
language.

- **Vendors:** V says thanks when you close their menu, and may say goodbye as
  you leave.
- **Friends and others:** V may say bye to Judy, Misty, Kerry, River, Panam and
  the Aldecaldos, fixers and more.
- **Mod page:** [Say Something Damn It on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/22228), by [anygoodname](https://www.nexusmods.com/cyberpunk2077/users/105393778)

</div>
</div>

</section>

<section class="pt-mod-tab" data-label="Turning it on" markdown="1">

<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/say_something_settings.webp" alt="Say Something Damn It options in the Mods menu">
</div>
<div class="pt-feature-modal-text" markdown="1">

The mod needs activating once per playthrough. It happens by itself when you
visit one of V's Night City apartments (the Dogtown hideout doesn't count), or
you can call Regina Jones and hang up.

- The settings menu shows **Talking Support is Active** once it's on.
- Loading a save from before that means activating it again.

<span class="pt-feature-caption">Images by [anygoodname](https://www.nexusmods.com/cyberpunk2077/users/105393778), from the mod page.</span>

</div>
</div>

</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-noncanonromances" data-tags="romance panam judy kerry river fem v masc v relationships sun ending">
<span class="pt-mod-card-name">Non-Canon Romances Enhanced</span>
<span class="pt-mod-card-tagline">Opens up romances the base game locks to one V.</span>
</button>

<dialog class="pt-feature-modal" id="mod-noncanonromances" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Non-Canon Romances Enhanced</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/noncanon_romances_title.webp" alt="Non-Canon Romances Enhanced title image showing Panam">
</div>
<div class="pt-feature-modal-text" markdown="1">

Adds animation support for non-canon romances in several scenes, and an easy
menu to turn them on. Canon romances aren't affected.

- **Endings:** all four partners' penthouse scenes in The Sun ending work with
  either V, as does holding Judy in The Star ending for masc V.
- **Panam:** fem V gets a separate version of her romance scene.
- **Mod page:** [Non-Canon Romances Enhanced on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/20466), by [Deceptious](https://www.nexusmods.com/cyberpunk2077/users/4035601)

</div>
</div>

</section>

<section class="pt-mod-tab" data-label="Turning it on" markdown="1">

<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/noncanon_romances_settings.webp" alt="Partner settings with a toggle to let masc V romance River">
</div>
<div class="pt-feature-modal-text" markdown="1">

Load a save, open **Non-Canon Romances Enhanced** in the Mods menu and switch on
the partners you want. All are off by default, and the choice is stored per save.

- In-game text isn't rewritten, so some messages may use the wrong pronouns for
  V.

<span class="pt-feature-caption">Images by [Deceptious](https://www.nexusmods.com/cyberpunk2077/users/4035601), from the mod page.</span>

</div>
</div>

</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-hangoutromances" data-tags="hangout romance partner apartment date panam judy river kerry make love">
<span class="pt-mod-card-name">Hangout Romances</span>
<span class="pt-mod-card-tagline">Adds a romantic option to apartment hangouts with your partner.</span>
</button>

<dialog class="pt-feature-modal" id="mod-hangoutromances" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Hangout Romances</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/hangout_romances_option.webp" style="width: auto; max-width: 100%; display: block; margin-inline: auto;" alt="The Make love option during an apartment hangout">
</div>
<div class="pt-feature-modal-text" markdown="1">

Adds a romance option to hangouts, so you can enjoy intimate moments with your
partner again.

1. Invite your partner to your apartment. The mod is on automatically.
2. Take a shower and cuddle with your partner.
3. Choose **Make love** when the option appears.

</div>
</div>

<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/hangout_romances_balcony.webp" style="width: auto; max-width: 100%; display: block; margin-inline: auto;" alt="Judy at the apartment railing during a hangout">
</div>
<div class="pt-feature-modal-text" markdown="1">

The scene counts as sleeping: afterwards you wake up in bed, which ends the
date.

- **Mod page:** [Hangout Romances on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/18972), by [sfasvafvadevrtar](https://www.nexusmods.com/cyberpunk2077/users/137133258) (Nexus asks you to verify your age to view it)

<span class="pt-feature-caption">Images by [sfasvafvadevrtar](https://www.nexusmods.com/cyberpunk2077/users/137133258), from the mod page.</span>

</div>
</div>

</section>

<section class="pt-mod-tab" data-label="Settings" markdown="1">

Optional. Enter any of these into the **CET console**.

**Shorter scenes**, with some parts cut:

```lua
Game.GetQuestsSystem():SetFactStr("a3_hangout_romances_short", 1)
```

**Turn off moaning** in the Joytoy scenes:

```lua
Game.GetQuestsSystem():SetFactStr("a3_hangout_romances_moans", 1)
```

**Joytoy animations:** `1` for male, `2` for female, `0` to follow your V:

```lua
Game.GetQuestsSystem():SetFactStr("a3_hangout_romances_anim_type", 1)
```

**Shorter ending for Panam**, without the cigarette:

```lua
Game.GetQuestsSystem():SetFactStr("a3_hangout_romances_panam_shorter", 1)
```

**No time skip prompt** after the scene:

```lua
Game.GetQuestsSystem():SetFactStr("a3_hangout_romances_time", 1)
```

**No extra scene lights:**

```lua
Game.GetQuestsSystem():SetFactStr("a3_hangout_romances_lights", 1)
```

</section>

<section class="pt-mod-tab" data-label="Troubleshooting" markdown="1">

If **Make love** doesn't appear, run this in the CET console during a hangout:

```lua
print(Game.GetQuestsSystem():GetFactStr("a3_hangout_romances_running"))
```

| Result | Meaning |
| --- | --- |
| `0` | The mod hasn't run, or the scene has ended |
| `1` | Active, waiting for the scene to launch and a hangout partner |
| `2` | Active, waiting for the hangout conditions |

For every condition and whether you've met it:

```lua
Game.HangoutsRomancesDebug()
```

</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-nx41194" data-tags="equipment-ex outfit wardrobe clothes mirror trunk towel helmet" data-nexus="41194">
<span class="pt-mod-card-name">ThreadSwap</span>
<span class="pt-mod-card-tagline">Change outfits where it makes sense.</span>
</button>

<dialog class="pt-feature-modal" id="mod-nx41194" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">ThreadSwap</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/mod_41194.webp" alt="ThreadSwap">
</div>

Change V's clothes at an apartment wardrobe, beside a mirror or from the open trunk of V's car, without opening the wardrobe editor. It works with your saved Equipment-EX outfits.

- **Activity outfits:** name outfits with keywords (shower, bed, mission, night out and more) and ThreadSwap rotates through the matching ones.
- **Extras:** towels at mirrors, temporary motorcycle helmets, an optional fade to black and clothing sounds.

- **Mod page:** [ThreadSwap on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/41194), by [djoole](https://www.nexusmods.com/cyberpunk2077/users/186548016)

<span class="pt-feature-caption">Image by [djoole](https://www.nexusmods.com/cyberpunk2077/users/186548016), from the mod page.</span>

</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-nx40440" data-tags="door kick knock hand animation" data-nexus="40440">
<span class="pt-mod-card-name">Immersive Door Opening</span>
<span class="pt-mod-card-tagline">V opens doors herself.</span>
</button>

<dialog class="pt-feature-modal" id="mod-nx40440" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Immersive Door Opening</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/mod_40440.webp" alt="Immersive Door Opening">
</div>

Press or hold **F** at a door and V opens it herself, instead of the door just obeying.

- **Kick** hinged doors open, or put a hand on sliding doors.
- **Tech doors:** with enough Technical Ability, sparks run over V's hand and the door takes an EMP glitch.
- **Pick your moves** and the effects that go with them.

- **Mod page:** [Immersive Door Opening on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/40440), by [dnbnhlp](https://www.nexusmods.com/cyberpunk2077/users/92073158)

<span class="pt-feature-caption">Image by [dnbnhlp](https://www.nexusmods.com/cyberpunk2077/users/92073158), from the mod page.</span>

</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-nx41122" data-tags="vending machines ads food drinks" data-nexus="41122">
<span class="pt-mod-card-name">Immersive Vending Machines</span>
<span class="pt-mod-card-tagline">Animated ads, and food that matches them.</span>
</button>

<dialog class="pt-feature-modal" id="mod-nx41122" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Immersive Vending Machines</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/mod_41122.webp" alt="Immersive Vending Machines">
</div>

Night City's vending machines get animated ads, and many of them sell food and drinks that match what they advertise.

- **Moving ads** for 13 brands across more than 7,000 machines.
- **Own menus:** NiCola, Leelou Beans, Moonchies, Mr. Whitey and others sell their own picks.
- A few immersion-breaking vending issues are fixed too.

- **Mod page:** [Immersive Vending Machines on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/41122), by [dnbnhlp](https://www.nexusmods.com/cyberpunk2077/users/92073158)

<span class="pt-feature-caption">Image by [dnbnhlp](https://www.nexusmods.com/cyberpunk2077/users/92073158), from the mod page.</span>

</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-nx11077" data-tags="braindance bd lizzies bar romance companion relax" data-nexus="11077">
<span class="pt-mod-card-name">Lizzie's Braindances</span>
<span class="pt-mod-card-tagline">A braindance catalogue at Lizzie's Bar.</span>
</button>

<dialog class="pt-feature-modal" id="mod-nx11077" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Lizzie's Braindances</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/mod_11077.webp" alt="Lizzie&#x27;s Braindances">
</div>

Adds a braindance catalogue to Lizzie's Bar. Pick a braindance with your favourite characters to romance or hang out with them, or unwind in a relaxing one.

- **Locations** include Konpeki Plaza, Arasaka Estate and private braindances at V's apartments.
- **Mature content:** the mod page is marked adult. The mod is safe for work by default, and explicit content is only enabled after it asks you.

- **Mod page:** [Lizzie's Braindances on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/11077), by [sfasvafvadevrtar](https://www.nexusmods.com/cyberpunk2077/users/137133258)

<span class="pt-feature-caption">Image by [sfasvafvadevrtar](https://www.nexusmods.com/cyberpunk2077/users/137133258), from the mod page.</span>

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

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-thirdperson" data-tags="3rd person camera tpp" data-nexus="32203">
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

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-autodriveenhanced" data-tags="auto drive autodrive vehicle car passenger back seat switch seats window shooting driving">
<span class="pt-mod-card-name">Auto Drive Enhanced</span>
<span class="pt-mod-card-tagline">Ride in any seat and let the car do the driving.</span>
</button>

<dialog class="pt-feature-modal" id="mod-autodriveenhanced" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Auto Drive Enhanced</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">
<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/auto_drive_enhanced.webp" alt="Riding in the passenger seat while Auto Drive is in free roam">
</div>
<div class="pt-feature-modal-text" markdown="1">

- **Switch seats** with ++v++ (controller: press ++"X / Square"++ and
  ++"A / Cross"++ together).
- **Get in the back** by interacting with your vehicle's rear door.
- **Lean out of the window** by drawing a weapon in a passenger or back seat.
- **Start Auto Drive** from a passenger or back seat.
- **Scanner friendly:** accelerating or braking while scanning no longer turns
  Auto Drive off.
- **Mod Settings:** lift some of Auto Drive's restrictions (combat, player
  vehicles only, vehicle health, valid lane) or try a different driving AI
  (experimental).
- **Mod page:** [Auto Drive Enhanced on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/23157), by [noborudesu](https://www.nexusmods.com/cyberpunk2077/users/3659521)

<span class="pt-feature-caption">Image by [noborudesu](https://www.nexusmods.com/cyberpunk2077/users/3659521), from the mod page.</span>

</div>
</div>
</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-nx41322" data-tags="skydive glide landing fall damage parkour ghost in the shell" data-nexus="41322">
<span class="pt-mod-card-name">Skyfall Dive</span>
<span class="pt-mod-card-tagline">Dive, glide and land from great heights.</span>
</button>

<dialog class="pt-feature-modal" id="mod-nx41322" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Skyfall Dive</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/skyfall_dive.avif" style="width: auto; max-width: min(100%, 340px); display: block; margin-inline: auto;" alt="V diving from a rooftop and landing in a shower of sparks">
</div>

Fall from 20 metres or more and V goes into a skydive inspired by Ghost in the Shell, then flips into a heavy landing.

- **Needs tier 5 leg cyberware.** Preem Edition also includes the mod's **Immersive Requirements** file, so V needs tier 5 or higher leg cyberware to dive. Without it there's no dive, and fall damage applies as normal.
- **A custom key** can start the dive instead of it triggering on its own.
- **Also needs** Immersive Third Person or Complete Third-Person Overhaul. It works in first person too.

- **Mod page:** [Skyfall Dive on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/41322), by [MilkshakeRoom](https://www.nexusmods.com/cyberpunk2077/users/4151350)

<span class="pt-feature-caption">Clip by [MilkshakeRoom](https://www.nexusmods.com/cyberpunk2077/users/4151350), from the mod page.</span>

</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-nx40718" data-tags="slide air dash jump movement parkour momentum" data-nexus="40718">
<span class="pt-mod-card-name">Aerial Slide</span>
<span class="pt-mod-card-tagline">Start a slide in mid-air and keep your speed.</span>
</button>

<dialog class="pt-feature-modal" id="mod-nx40718" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Aerial Slide</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/mod_40718.webp" alt="Aerial Slide">
</div>

Press **Crouch** in the air and V slides before touching the ground, then lands in the slide at full speed.

- Works after a jump, double jump or air dash.
- Air dash out of the slide, and get the dash back when the slide touches the ground.
- Weapons stay ready while you slide.

- **Mod page:** [Aerial Slide on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/40718), by [kaporli](https://www.nexusmods.com/cyberpunk2077/users/37646835)

<span class="pt-feature-caption">Image by [kaporli](https://www.nexusmods.com/cyberpunk2077/users/37646835), from the mod page.</span>

</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-nx41902" data-tags="pacifica ferris wheel ride johnny" data-nexus="41902">
<span class="pt-mod-card-name">Ferris Wheel Enhanced</span>
<span class="pt-mod-card-tagline">Ride the Pacifica Ferris Wheel.</span>
</button>

<dialog class="pt-feature-modal" id="mod-nx41902" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Ferris Wheel Enhanced</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/mod_41902.webp" alt="Ferris Wheel Enhanced">
</div>

Once the NCPD activity around the Pacifica Ferris Wheel is dealt with, V can ride it.

- One full rotation takes about 200 seconds. Sit, or walk around the cabin.
- **Johnny rides along** and has something to say at the start and at the top.
- V's pocket radio works for the whole ride.

- **Mod page:** [Ferris Wheel Enhanced on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/41902), by [deceptious](https://www.nexusmods.com/cyberpunk2077/users/4035601)

<span class="pt-feature-caption">Image by [deceptious](https://www.nexusmods.com/cyberpunk2077/users/4035601), from the mod page.</span>

</section>

</div>
</div>
</dialog>

</div>
</details>

<!-- ===================================================================== -->
<details class="pt-mod-group" open markdown="1">
<summary><span class="pt-mod-group-icon">🚗</span><span class="pt-mod-group-name">Vehicles & Driving</span><span class="pt-mod-group-count" data-pt-group-count></span></summary>
<div class="pt-mod-grid" markdown="1">

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-supra" data-tags="car toyota tuner" data-nexus="27955">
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

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-gpsimprovements" data-tags="gps navigation route pathfinding highway driving map minimap">
<span class="pt-mod-card-name">GPS Improvements</span>
<span class="pt-mod-card-tagline">Routes that take the faster road, not just the shortest one.</span>
</button>

<dialog class="pt-feature-modal" id="mod-gpsimprovements" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">GPS Improvements</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">
<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/gps_improvements.webp" alt="A red car on a Night City highway heading towards City Center">
</div>
<div class="pt-feature-modal-text" markdown="1">

Sick of the GPS sending you zig-zagging down every side street? The base game
always picks the shortest route, no matter what. This mod makes it favour
highways and large roads instead, so you get where you're going faster.

- **Driving only:** it changes your vehicle's navigation. Walking routes are
  left alone.
- **Tweakable:** the route weighting can be edited in `GPSImprovements.ini`.
- **Mod page:** [GPS improvements - Faster not shorter navigation on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/40659), by [KanarieWilfried](https://www.nexusmods.com/cyberpunk2077/users/5912278)

<span class="pt-feature-caption">Image by [KanarieWilfried](https://www.nexusmods.com/cyberpunk2077/users/5912278), from the mod page.</span>

</div>
</div>
</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-ncto" data-tags="traffic ncto vehicles gangs ncpd taxi delamain bus districts modded cars streets">
<span class="pt-mod-card-name">Night City Traffic Overhaul</span>
<span class="pt-mod-card-tagline">Shape what drives the streets, district by district.</span>
</button>

<dialog class="pt-feature-modal" id="mod-ncto" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Night City Traffic Overhaul</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

Model your own vision of Night City's streets, with every district tuned to
your taste. Fill them with dangerous gangers, step up the NCPD presence for an
oppressive feel, add public transport and utility vehicles for a calmer,
prettier city, or all of it at once.

<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/ncto_districts.webp" alt="A busy Night City road full of varied cars and buses">
</div>

<span class="pt-feature-caption">Image by [cradilyex](https://www.nexusmods.com/cyberpunk2077/users/185475933), from the mod page.</span>

- **Mod page:** [Night City Traffic Overhaul on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/25552), by [cradilyex](https://www.nexusmods.com/cyberpunk2077/users/185475933)

</section>

<section class="pt-mod-tab" data-label="Customisation" markdown="1">

Each district has a slider for every kind of vehicle that can spawn there:
gang vehicles on their turf, NCPD patrols, taxi cabs, Delamains, buses,
utility vehicles and your modded vehicles.

- **1** is very rare and **20** is very common. Set a gang to 20 and driving
  through their turf becomes a nightmare.
- Each value is that vehicle's weight in the street's spawn pool.
- Apply your settings, then **load a save** for them to take effect.

<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/ncto_settings.webp" alt="Mod settings showing vehicle sliders for the Japantown district">
</div>

<span class="pt-feature-caption">Image by [cradilyex](https://www.nexusmods.com/cyberpunk2077/users/185475933), from the mod page.</span>

</section>

<section class="pt-mod-tab" data-label="Modded vehicles" markdown="1">

You can put your own modded vehicles into traffic, district by district.

1. Open `r6/scripts/NightCityTrafficOverhaul/NCTOmoddedVehicles.reds`.
2. Add the vehicle's entity name (for example
   `Vehicle.oranje3_militech_legatus`) to the district lists, keeping the
   format that's there.
3. Adjust the Modded Vehicles sliders for each district in the mod settings.

The author's full instructions are in the sticky post on the Nexus page.

<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/ncto_modded.webp" alt="A modded Militech vehicle driving through the Badlands">
</div>

<span class="pt-feature-caption">Image by [cradilyex](https://www.nexusmods.com/cyberpunk2077/users/185475933), from the mod page.</span>

</section>

<section class="pt-mod-tab" data-label="Performance" markdown="1">

- The performance impact is negligible.
- Vehicles are added each time the game loads, so there's no cost while you play.
- Some modded vehicles can affect performance on their own.
- Heavy traffic with lots of occupied vehicles and street fights needs more
  from your PC. If your system handles the base game, you should be fine.

</section>

<section class="pt-mod-tab" data-label="Credits" markdown="1">

By [cradilyex](https://www.nexusmods.com/cyberpunk2077/users/185475933). The mod repurposes the traffic replacement system from **Taxi
Work in Night City** by RollermineC, shared with permission, and the author
gives them full credit for that stable, smooth base.

The author also thanks Katane1991 and TheRealGibbon for their support,
Roms8313 for knowledge and tools that helped shape the traffic, and the
RedMod Wiki, WolvenKit and Red Hot Tools.

</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-reacttohorn" data-tags="horn honk pedestrians traffic dodge vehicles driving get out of my way">
<span class="pt-mod-card-name">React To Horn</span>
<span class="pt-mod-card-tagline">Honk, and Night City gets out of your way.</span>
</button>

<dialog class="pt-feature-modal" id="mod-reacttohorn" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">React To Horn</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/react_to_horn.webp" alt="Pedestrians moving aside from a car on the pavement">
</div>
<div class="pt-feature-modal-text" markdown="1">

- **On the pavement:** honk and pedestrians dodge out of the way.
- **Off the pavement:** they walk off, run or have words with you.
- **Other drivers:** they panic, honk back or shout.
- **Mod page:** [React To Horn - Get out of my way NPC on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/16965), by [CozmiNU](https://www.nexusmods.com/cyberpunk2077/users/25354714)

<span class="pt-feature-caption">Image by [CozmiNU](https://www.nexusmods.com/cyberpunk2077/users/25354714), from the mod page (cropped).</span>

</div>
</div>

</section>

<section class="pt-mod-tab" data-label="Settings" markdown="1">

<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/react_to_horn_settings.webp" alt="React To Horn options in the Mods menu">
</div>
<div class="pt-feature-modal-text" markdown="1">

Radius, intensity, type of reaction and how likely it is can all be set in the
**Mods** menu.

- There are also joke options, such as exploding things with your horn. The
  author warns that popping tyres might crash your game.

<span class="pt-feature-caption">Image by [CozmiNU](https://www.nexusmods.com/cyberpunk2077/users/25354714), from the mod page.</span>

</div>
</div>

</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-nx41034" data-tags="twintone paint crystalcoat vehicle colours" data-nexus="41034">
<span class="pt-mod-card-name">TwinTone Expanded</span>
<span class="pt-mod-card-tagline">Far more room for your paint schemes.</span>
</button>

<dialog class="pt-feature-modal" id="mod-nx41034" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">TwinTone Expanded</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/mod_41034.webp" style="width: auto; max-width: min(100%, 360px); display: block; margin-inline: auto;" alt="TwinTone Expanded">
</div>

Vanilla TwinTone fills up fast. This expands the collection while keeping the original scanning, buying and customising.

- **64 generic** paint schemes, up from 8.
- **32 unique** schemes per vehicle model, up from 4.
- Scroll through them with the mouse wheel inside CrystalCoat.

- **Mod page:** [TwinTone Expanded on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/41034), by [thisisvanda](https://www.nexusmods.com/cyberpunk2077/users/37671540)

<span class="pt-feature-caption">Image by [thisisvanda](https://www.nexusmods.com/cyberpunk2077/users/37671540), from the mod page.</span>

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

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-quickhackloadouts" data-tags="quickhacks netrunner cyberdeck loadouts presets save load stealth combat quality of life">
<span class="pt-mod-card-name">Quickhack Loadouts</span>
<span class="pt-mod-card-tagline">Swap your whole set of quickhacks in one click.</span>
</button>

<dialog class="pt-feature-modal" id="mod-quickhackloadouts" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Quickhack Loadouts</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">
<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/quickhack_loadouts_demo.webp" alt="Saving and loading sets of quickhacks from the loadout list">
</div>
<div class="pt-feature-modal-text" markdown="1">

No more changing quickhacks one at a time every time you want to switch from
combat to stealth. Save each set as a loadout and swap in one click.

- **6 loadout slots:** click a slot's title and type to rename it. On a
  controller, turn on the preset-name dropdowns in **Mod Settings** instead.
  The animation shows the first release, which had 5 slots.
- **Save:** stores your equipped quickhacks and the slot's name. You can
  overwrite a slot at any time.

</div>
</div>

<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/quickhack_loadouts_tooltip.webp" style="width: auto; max-width: 100%; display: block; margin-inline: auto;" alt="Tooltip over a Load button listing the quickhacks in the Stealth loadout">
</div>
<div class="pt-feature-modal-text" markdown="1">

- **Load:** equips that set in the order you saved it. Hover over the button to
  see what's in it first.
- **Unequip All:** removes every equipped quickhack.
- **Loot notifications:** a stack of them in the bottom right while swapping is
  normal. The base game does the same, one at a time.
- **Mod page:** [Quickhack Loadouts on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/11682), by [rmk1234](https://www.nexusmods.com/cyberpunk2077/users/84555803)

<span class="pt-feature-caption">Images by [rmk1234](https://www.nexusmods.com/cyberpunk2077/users/84555803), from the mod page.</span>

</div>
</div>
</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-nx8326" data-tags="night vision optics kiroshi nvg cyberware" data-nexus="8326">
<span class="pt-mod-card-name">Kiroshi Night Vision</span>
<span class="pt-mod-card-tagline">A night vision mode for your optics.</span>
</button>

<dialog class="pt-feature-modal" id="mod-nx8326" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Kiroshi Night Vision</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/mod_8326.webp" alt="Kiroshi Night Vision">
</div>

Adds a toggleable night vision mode to Kiroshi optics from tier 3 and up.

- Buy a tier 3 or higher implant from any Ripperdoc, or upgrade the one you have.
- Set your own keyboard or controller bind under **Night Vision CW** in the Mods menu.

- **Mod page:** [Kiroshi Night Vision on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/8326), by [NexusGuy999](https://www.nexusmods.com/cyberpunk2077/users/77476393)

<span class="pt-feature-caption">Image by [NexusGuy999](https://www.nexusmods.com/cyberpunk2077/users/77476393), from the mod page.</span>

</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-nx41653" data-tags="quickhack netrunner devices hacks stealth vending screens" data-nexus="41653">
<span class="pt-mod-card-name">Device Quickhack Unlocked</span>
<span class="pt-mod-card-tagline">Turn the devices around you into weapons.</span>
</button>

<dialog class="pt-feature-modal" id="mod-nx41653" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Device Quickhack Unlocked</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/mod_41653.webp" alt="Device Quickhack Unlocked">
</div>

Makes almost every device in Night City worth hacking: 21 kinds of devices and 8 tactical hacks.

- **Lure** enemies to a screen, then blind them, jam their weapon or worse.
- Stun a room with a speaker, or blind a street with a traffic light.
- **A better cyberdeck** gives you more of the hacks.

- **Mod page:** [Device Quickhack Unlocked on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/41653), by [dnbnhlp](https://www.nexusmods.com/cyberpunk2077/users/92073158)

<span class="pt-feature-caption">Image by [dnbnhlp](https://www.nexusmods.com/cyberpunk2077/users/92073158), from the mod page.</span>

</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-nx41576" data-tags="quickhack netrunner preview blast radius contagion" data-nexus="41576">
<span class="pt-mod-card-name">Quickhack Target Preview</span>
<span class="pt-mod-card-tagline">See who your quickhack hits before you spend the RAM.</span>
</button>

<dialog class="pt-feature-modal" id="mod-nx41576" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Quickhack Target Preview</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/mod_41576.webp" alt="Quickhack Target Preview">
</div>

Hover a hack in the quickhack menu to see what it will do.

- **Blasts** show a ring at the real size, and light up everyone inside.
- **Spreading hacks** mark the enemy they jump to next.
- **Lures and backup calls** show who will come.
- Pick the colour of the ring, outline and line, or hide them.

- **Mod page:** [Quickhack Target Preview on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/41576), by [dnbnhlp](https://www.nexusmods.com/cyberpunk2077/users/92073158)

<span class="pt-feature-caption">Image by [dnbnhlp](https://www.nexusmods.com/cyberpunk2077/users/92073158), from the mod page.</span>

</section>

</div>
</div>
</dialog>

</div>
</details>

<!-- ===================================================================== -->
<details class="pt-mod-group" open markdown="1">
<summary><span class="pt-mod-group-icon">📊</span><span class="pt-mod-group-name">Interface & HUD</span><span class="pt-mod-group-count" data-pt-group-count></span></summary>
<div class="pt-mod-grid" markdown="1">

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-statsscreen" data-tags="stats character screen build quickhacks netrunner cyberware sandevistan damage armor health crit ui">
<span class="pt-mod-card-name">Stats Screen Unlocked</span>
<span class="pt-mod-card-tagline">See what your build really does, with two new tabs of stats.</span>
</button>

<dialog class="pt-feature-modal" id="mod-statsscreen" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Stats Screen Unlocked</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

The base game's Stats screen has 31 stats on 4 tabs. None of them cover your
Operating System cyberware, there isn't enough to work out whether a stealth
hit will kill, and your netrunner numbers are nowhere to be seen. Stats
Screen Unlocked adds **2 new tabs and 100 more rows**.

- **Works with:** Cyberware-EX and its extra OS slots, and [Cyberware Bonus Stats Fix](https://www.nexusmods.com/cyberpunk2077/mods/39119). Both are in the collection.
- **Mod page:** [Stats Screen Unlocked on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/40222), by [dnbnhlp](https://www.nexusmods.com/cyberpunk2077/users/92073158)

</section>

<section class="pt-mod-tab" data-label="Quickhacks" markdown="1">

RAM, RAM recovery, quickhack slots, max queue, spread range and trace time,
plus Overclock duration and cooldown, quickhack damage and crits, durations,
upload times and RAM costs.

<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/stats_screen_quickhacks.webp" alt="The new Quickhacks tab on the character stats screen">
</div>

<span class="pt-feature-caption">Image by [dnbnhlp](https://www.nexusmods.com/cyberpunk2077/users/92073158), from the mod page.</span>

</section>

<section class="pt-mod-tab" data-label="Cyberware" markdown="1">

Sandevistan, Berserk, Kerenzikov, Optical Camo, Second Heart and Projectile
Launcher: duration, cooldown, time slow and charges. Each implant only shows
while it's equipped.

<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/stats_screen_cyberware.webp" alt="The new Cyberware tab on the character stats screen">
</div>

<span class="pt-feature-caption">Image by [dnbnhlp](https://www.nexusmods.com/cyberpunk2077/users/92073158), from the mod page.</span>

</section>

<section class="pt-mod-tab" data-label="More stats" markdown="1">

### Fuller Damage, Armor, Health and Other tabs

- **Damage:** weakspot, elemental, damage over time, grenade and vehicle damage.
- **Defence:** damage reduction per type, Pain Editor, and how much of each hit your armor blocks.
- **Everything else:** health item charges, regen, reload, recoil and vendor prices.

Key stats like mitigation and armor reduction always show. Bonus rows appear
once you have the bonus.

### Your weapon, counted right

Crit Chance and Crit Damage show your own numbers, with a second row adding
the weapon in your hands.

</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-dynamicwantedstars" data-tags="wanted stars police ncpd barghest badlands dogtown hud minimap colour color">
<span class="pt-mod-card-name">Dynamic Wanted Stars</span>
<span class="pt-mod-card-tagline">Your wanted stars change colour with who's coming after you.</span>
</button>

<dialog class="pt-feature-modal" id="mod-dynamicwantedstars" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Dynamic Wanted Stars</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">
<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/dynamic_wanted_stars_title.webp" alt="Dynamic Wanted Stars title card showing green, blue and yellow wanted stars">
</div>
<div class="pt-feature-modal-text" markdown="1">

Wanted stars change colour as you move around, based on who responds in that
area.

</div>
</div>

<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/dynamic_wanted_stars_areas.webp" alt="Wanted stars next to the minimap: green in Dogtown, blue in Night City, yellow in the Badlands">
</div>
<div class="pt-feature-modal-text" markdown="1">

- **Dogtown:** green
- **Night City:** blue
- **Badlands:** yellow
- **Mod page:** [Dynamic Wanted Stars on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/15449), by [MisterChedda](https://www.nexusmods.com/cyberpunk2077/users/185259609)

<span class="pt-feature-caption">Images by [MisterChedda](https://www.nexusmods.com/cyberpunk2077/users/185259609), from the mod page.</span>

</div>
</div>
</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-scannablestash" data-tags="stash weapons wall scan iconic apartment collection checklist">
<span class="pt-mod-card-name">Scannable Stash</span>
<span class="pt-mod-card-tagline">Scan your weapon wall to see what's there and what's missing.</span>
</button>

<dialog class="pt-feature-modal" id="mod-scannablestash" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Scannable Stash</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/scannable_stash_rifle.webp" alt="Scanning the Psalm 11:6 assault rifle on the stash wall">
</div>
<div class="pt-feature-modal-text" markdown="1">

Scan the weapons displayed in any of V's stashes: H10, the motel, Japantown,
Corpo Plaza and The Glen.

</div>
</div>

<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/scannable_stash_pistol.webp" alt="Scanning La Chingona Dorada, Jackie's pistol">
</div>
<div class="pt-feature-modal-text" markdown="1">

- **Weapons you have:** show their name, type and iconic description.
- **Empty slots:** show the name of the weapon that belongs there, so you know
  what you're still missing.
- **Languages:** uses the game's own text, so every language works.
- **Mod page:** [Scannable Stash on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/31128), by [Deceptious](https://www.nexusmods.com/cyberpunk2077/users/4035601)

<span class="pt-feature-caption">Images by [Deceptious](https://www.nexusmods.com/cyberpunk2077/users/4035601), from the mod page.</span>

</div>
</div>

</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-examineanything" data-tags="examine inspect loot props rotate zoom items clothing weapons junk">
<span class="pt-mod-card-name">Examine Anything</span>
<span class="pt-mod-card-tagline">Pick things up with your eyes: rotate and zoom on almost anything.</span>
</button>

<dialog class="pt-feature-modal" id="mod-examineanything" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Examine Anything</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

Pulls an item into a clean, focused view you can rotate with the mouse and
zoom with the scroll wheel. Nothing in the world is moved or changed.

<div class="pt-mod-videos">
<iframe data-src="https://www.youtube-nocookie.com/embed/x27zlfBM4Us" title="Examine Anything" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</div>

- **Mod page:** [Examine Anything on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/32335), by [MisterChedda](https://www.nexusmods.com/cyberpunk2077/users/185259609)

</section>

<section class="pt-mod-tab" data-label="How to use" markdown="1">

<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/examine_anything_prompt.webp" alt="Examine prompt next to Take and Eat on a burrito">
</div>
<div class="pt-feature-modal-text" markdown="1">

**Loot** (clothing, weapons, food, junk): press ++g++ (controller: ++"L3"++) on
the new **Examine** prompt next to Take or Equip.

</div>
</div>

<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/examine_anything_prop.webp" alt="Rotating a small dragon sculpture picked from a shop display">
</div>
<div class="pt-feature-modal-text" markdown="1">

**Decorations you can't pick up:** hold zoom (right mouse button, or
++"LT"++) on one until the Examine prompt appears.

- The list of props is picked by hand, so not everything offers it.
- Keys and options can be changed in **Mod Settings**.

<span class="pt-feature-caption">Images by [MisterChedda](https://www.nexusmods.com/cyberpunk2077/users/185259609), from the mod page.</span>

</div>
</div>

</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-nx31789" data-tags="shards reader text font conversation" data-nexus="31789">
<span class="pt-mod-card-name">Readable Shards</span>
<span class="pt-mod-card-tagline">Shards that are easier to read.</span>
</button>

<dialog class="pt-feature-modal" id="mod-nx31789" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Readable Shards</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/mod_31789.webp" alt="Readable Shards">
</div>

Restyles the shard reader while respecting the format.

- **Conversations read like dialogue,** with a column and colour for each speaker.
- Adjust font size, line height, text width and paragraph spacing.
- Adjust the background opacity and resize the reader.

- **Mod page:** [Readable Shards on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/31789), by [MisterChedda](https://www.nexusmods.com/cyberpunk2077/users/185259609)

<span class="pt-feature-caption">Image by [MisterChedda](https://www.nexusmods.com/cyberpunk2077/users/185259609), from the mod page.</span>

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

No more gonks standing in the open trading shots. Much Better AI rebuilds
how enemies aim, move, search and work together. Hide behind cover and
they'll find a new angle. Duck out of sight and they'll come looking where
they last saw or heard you.

Squads flank, suppress and throw grenades with a purpose. Enemies use
their own cyberware, netrunners buff their allies, and every faction
fights in its own style. An Animals brawl plays nothing like an Arasaka
firefight.

- **Mod page:** [Much Better AI on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/31402), by 0nlyQ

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

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-grenadebounce" data-tags="grenades physics surfaces sound audio throwing">
<span class="pt-mod-card-name">Immersive Grenade Bounce</span>
<span class="pt-mod-card-tagline">Every surface gives your grenade its own bounce and sound.</span>
</button>

<dialog class="pt-feature-modal" id="mod-grenadebounce" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Immersive Grenade Bounce</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

In the base game, grenades treat every surface the same: metal, concrete,
grass or trash bags, they all bounce the same height and distance. This mod
gives different surfaces their own bounce and their own sound.

<div class="pt-mod-videos">
<iframe data-src="https://www.youtube-nocookie.com/embed/WZLkfV_mmkQ" title="Immersive Grenade Bounce video by dnbnhlp" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</div>

- **Pairs with:** [Grenade Trajectory Preview Fix](https://www.nexusmods.com/cyberpunk2077/mods/40560), also in the collection, so the aim line follows these bounces off walls.
- **Mod page:** [Immersive Grenade Bounce on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/40651), by [dnbnhlp](https://www.nexusmods.com/cyberpunk2077/users/92073158)

<span class="pt-feature-caption">Videos and images by [dnbnhlp](https://www.nexusmods.com/cyberpunk2077/users/92073158), from the mod page.</span>

</section>

<section class="pt-mod-tab" data-label="Bounce" markdown="1">

### Hard and springy

Car tyres and rubber bounce the most, then metal and glass. Concrete, stone,
tiles and asphalt keep a solid bounce. Wood, plastic and wet floors are a
little softer.

### Soft and sticky

Dirt, sand, grass and leaves take the bounce out. Mud stops a grenade almost
dead. Carpet, trash bags, cardboard and padded furniture catch it too.

### Enemy grenades too

Grenades thrown by NPCs bounce and sound by the same rules.

### Before and after

Drag across each image to compare.

<p class="pt-compare-title">Throwing onto sand</p>
<div class="pt-compare">
<img class="pt-feature-modal-img" data-src="assets/grenade_bounce_sand_after.webp" alt="A grenade aimed across sand, with the mod">
<img class="pt-feature-modal-img pt-compare-before" data-src="assets/grenade_bounce_sand_before.webp" alt="A grenade aimed across sand, without the mod">
<span class="pt-compare-tag pt-compare-tag--before">Before</span>
<span class="pt-compare-tag pt-compare-tag--after">After</span>
<input type="range" min="0" max="100" value="50" data-pt-compare-range aria-label="Throwing onto sand: drag to compare before and after">
</div>

<p class="pt-compare-title">Throwing into wetland</p>
<div class="pt-compare">
<img class="pt-feature-modal-img" data-src="assets/grenade_bounce_wetland_after.webp" alt="A grenade aimed over wetland, with the mod">
<img class="pt-feature-modal-img pt-compare-before" data-src="assets/grenade_bounce_wetland_before.webp" alt="A grenade aimed over wetland, without the mod">
<span class="pt-compare-tag pt-compare-tag--before">Before</span>
<span class="pt-compare-tag pt-compare-tag--after">After</span>
<input type="range" min="0" max="100" value="50" data-pt-compare-range aria-label="Throwing into wetland: drag to compare before and after">
</div>

<span class="pt-feature-caption">Images by [dnbnhlp](https://www.nexusmods.com/cyberpunk2077/users/92073158), from the mod page.</span>

</section>

<section class="pt-mod-tab" data-label="Sound" markdown="1">

Different surfaces each make their own sound when a grenade hits them. These
are sounds CD Projekt Red designed for the game but doesn't use here.

<div class="pt-mod-videos">
<iframe data-src="https://www.youtube-nocookie.com/embed/3W2h4wLazgM" title="Immersive Grenade Bounce surface sounds by dnbnhlp" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</div>

<span class="pt-feature-caption">Video by [dnbnhlp](https://www.nexusmods.com/cyberpunk2077/users/92073158), from the mod page.</span>

</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-holdtoinspect" data-tags="weapon gun inspect animation holster reload gamepad">
<span class="pt-mod-card-name">Hold To Inspect</span>
<span class="pt-mod-card-tagline">Hold a key and V inspects the gun, any time you want.</span>
</button>

<dialog class="pt-feature-modal" id="mod-holdtoinspect" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Hold To Inspect</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">
<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/hold_to_inspect.webp" alt="V holding a rifle on a Night City rooftop">
</div>
<div class="pt-feature-modal-text" markdown="1">

In the base game, V only inspects a gun after standing still for 30 seconds,
and in public areas your weapon is lowered after 15, so you never get to see
it. This mod lets you trigger the animation yourself.

- **Hold to inspect:** hold **Holster**, or hold the **Select Weapon** key for
  the gun in your hands. On a gamepad, hold **Reload**. Tapping the key still
  works as normal.
- **Holstered weapon:** holding draws it with the first equip animation. Hold
  again to inspect.
- **Lowered weapon:** holding brings it up, inspects it, and stops the game
  lowering it partway through.
- **Your key:** the inspect key can be changed in Mod Settings.
- **Works with:** [Always First Equip](https://www.nexusmods.com/cyberpunk2077/mods/2557), also in the collection.
- **Mod page:** [Hold To Inspect on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/40410), by [dnbnhlp](https://www.nexusmods.com/cyberpunk2077/users/92073158)

<span class="pt-feature-caption">Image by [dnbnhlp](https://www.nexusmods.com/cyberpunk2077/users/92073158), from the mod page.</span>

</div>
</div>
</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-muchbetterammo" data-tags="ammo ammunition pistol revolver smg rifle machine gun sniper shotgun crafting loot capacity limit">
<span class="pt-mod-card-name">Much Better Ammo</span>
<span class="pt-mod-card-tagline">Eight separate ammo reserves, each with its own limit.</span>
</button>

<dialog class="pt-feature-modal" id="mod-muchbetterammo" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Much Better Ammo</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

The base game makes pistols and revolvers share ammo, lumps assault rifles,
SMGs and machine guns together, and does the same with sniper and precision
rifles. Much Better Ammo splits them into **eight reserves**: Pistol,
Revolver, SMG, Assault Rifle, Machine Gun, Precision Rifle, Sniper and
Shotgun.

- Hard carry limits for each type.
- Its own crafting yield for each type.
- Loot that scales with your capacity.
- Modded weapons work automatically when they use a base game ammo type.

<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/much_better_ammo_vendor.webp" alt="A gun vendor selling separate ammo types, including revolver ammo">
</div>

<span class="pt-feature-caption">Image by [0nlyQ](https://www.nexusmods.com/cyberpunk2077/users/24453889), from the mod page.</span>

- **Mod page:** [Much Better Ammo on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/32447), by [0nlyQ](https://www.nexusmods.com/cyberpunk2077/users/24453889)

</section>

<section class="pt-mod-tab" data-label="Settings" markdown="1">

Open **Mods → Much Better Ammo**. Changes apply straight away, and lowering a
limit also trims what you're already carrying.

- **Ammo Limits:** a hard capacity for each of the eight types.
- **Loot Drops:** how much drops from combat and ammo caches.
- **Crafting:** the component cost and yield for each type.
- **Debug:** logging for troubleshooting.

<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/much_better_ammo_crafting.webp" alt="Crafting shotgun ammo">
</div>

<span class="pt-feature-caption">Image by [0nlyQ](https://www.nexusmods.com/cyberpunk2077/users/24453889), from the mod page.</span>

<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/much_better_ammo_limit.webp" alt="Crafting revolver ammo blocked because the maximum has been reached">
</div>

<span class="pt-feature-caption">Image by [0nlyQ](https://www.nexusmods.com/cyberpunk2077/users/24453889), from the mod page.</span>

</section>

<section class="pt-mod-tab" data-label="Good to know" markdown="1">

- **Dark Future** still controls ammo weight, crafting visibility and the Ammo Handicap Drops choice.
- **Don't add Ammo Limiter.** Use one ammo limit system, not both.
- **Before uninstalling,** use up or discard all Revolver, SMG, Machine Gun and Precision Rifle ammo. Those four belong to this mod and aren't converted back to base game ammo.

<span class="pt-feature-caption">By [0nlyQ](https://www.nexusmods.com/cyberpunk2077/users/24453889), inspired by Ammo Limiter. Russian translation by k0sh09.</span>

</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-immersiveexplosions" data-tags="explosions grenades frag launcher barrels cars blast radius damage falloff cover knockdown">
<span class="pt-mod-card-name">Immersive Explosions</span>
<span class="pt-mod-card-tagline">Bigger blasts, real falloff, no more curb immunity.</span>
</button>

<dialog class="pt-feature-modal" id="mod-immersiveexplosions" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Immersive Explosions</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">
<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/immersive_explosions.webp" alt="Diagram of the base game's blast: full damage at the centre, 45% at the rim, none just outside it, and none behind a low piece of cover">
</div>
<div class="pt-feature-modal-text" markdown="1">

<span class="pt-feature-caption">The base game's problem, as drawn by [dnbnhlp](https://www.nexusmods.com/cyberpunk2077/users/92073158) on the mod page.</span>

Land a grenade at a ganger's feet and they can walk away thanks to a curb. Stand
at the very edge of a blast and you still take a big chunk of its damage. This
mod ends both, and makes blasts bigger.

- **Mod page:** [Immersive Explosions on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/31624), by [dnbnhlp](https://www.nexusmods.com/cyberpunk2077/users/92073158)

</div>
</div>
</section>

<section class="pt-mod-tab" data-label="What changes" markdown="1">

### Bigger, deadlier blasts
| Explosion | Base game | With the mod |
| --- | --- | --- |
| Frag grenades (yours and theirs) | about 5m | about 8.5m |
| Launchers | 5m, 7.5m charged | 8.5m, 9.7m charged |
| Exploding cars | 3.7m | 7m |
| Explosive barrels | 4m | 8m |

Explosions from bullets are improved too.

### Real damage falloff
The base game does full damage out to about a third of the radius, and still
about 45% at the rim. Now it's a smooth curve: **100% at the core, about 45% at
half radius, nothing at the edge**, so the bigger radius isn't a death zone.

### No more curb immunity
The base game only checks whether the blast can see an NPC's feet, so a
knee-high prop blocks everything. Blocked targets now get a second check at the
chest. An exposed torso takes proper damage, and full cover still protects.

### Bodies react
Knockdown now scales with the blast radius, and low-tier grenades and launcher
blasts throw bodies too.

</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-damagescaling" data-tags="damage difficulty level scaling enemies tougher presets balance multipliers">
<span class="pt-mod-card-name">Damage Scaling and Balance</span>
<span class="pt-mod-card-tagline">Shape your own difficulty curve.</span>
</button>

<dialog class="pt-feature-modal" id="mod-damagescaling" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Damage Scaling and Balance</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

Make enemies easier or harder to kill, or V easier or harder to kill, with
multipliers that change as levels rise.

### Preem Edition's setting
The PE Config Mod uses the **RMK Balanced** preset for enemies. This is how much
of your damage gets through, by level:

| Level | 1 | 10 | 20 | 30 | 40 | 50 | 60 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Damage to enemies | 1.00× | 1.00× | 0.85× | 0.72× | 0.60× | 0.50× | 0.40× |

So enemies get tougher as the levels climb.

- **Mod page:** [Damage Scaling and Balance on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/1712), by [rmk1234](https://www.nexusmods.com/cyberpunk2077/users/84555803)

</section>

<section class="pt-mod-tab" data-label="Changing it" markdown="1">

<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/damage_scaling_level.webp" alt="Damage to NPC multiplier by level, set to RMK Balanced">
</div>
<div class="pt-feature-modal-text" markdown="1">

Go to **Mods**, then **Dmg. Scaling**.

- **By level:** separate curves for damage to enemies and damage to V, with
  presets, and it remembers your custom values.

</div>
</div>

<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/damage_scaling_tier.webp" alt="Damage to NPC multipliers by enemy tier">
</div>
<div class="pt-feature-modal-text" markdown="1">

- **By enemy tier** and by damage type, such as headshots, quickhacks, grenades
  and melee.
- **Extras:** vehicle damage and V's stamina costs.

<span class="pt-feature-caption">Images by [rmk1234](https://www.nexusmods.com/cyberpunk2077/users/84555803), from the mod page.</span>

</div>
</div>

</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-easiercounter" data-tags="melee block parry perfect counter attack timing beat on the brat">
<span class="pt-mod-card-name">Easier Counter Attack</span>
<span class="pt-mod-card-tagline">A perfect block window you can actually hit.</span>
</button>

<dialog class="pt-feature-modal" id="mod-easiercounter" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Easier Counter Attack</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

The base game gives you 0.2 seconds to land a perfect block. Blink and it's
gone.

- **Wider timing:** the perfect block and counter attack window goes from 0.2s
  to 0.6s.
- **Always Counter Attack:** an option that makes every block a counter, even
  while holding the button. Handy for **Beat on the Brat**.
- **Mod Settings:** set the window, or turn either feature off.

- **Mod page:** [Easier Counter Attack on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/21923), by [dnbnhlp](https://www.nexusmods.com/cyberpunk2077/users/92073158)

</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-enemymeleemoves" data-tags="enemy melee combos kicks mantis blades gorilla arms bats animations">
<span class="pt-mod-card-name">Enemy Melee Moves Unlocked</span>
<span class="pt-mod-card-tagline">Enemies get their missing melee moves back.</span>
</button>

<dialog class="pt-feature-modal" id="mod-enemymeleemoves" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Enemy Melee Moves Unlocked</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

Plenty of attack animations exist that almost no enemy uses: a Maelstrom elite
with Mantis Blades has exactly two attacks. This gives enemies the moves they
seem to have been meant to have.

<div class="pt-mod-videos">
<iframe data-src="https://www.youtube-nocookie.com/embed/lemyCjvgyJI" title="Enemy Melee Moves Unlocked" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</div>

- **25 attacks and combos restored,** including kicks, charge attacks and a
  leap attack.
- **12 weapon types,** from fists, Gorilla Arms and Mantis Blades to bats,
  machetes and sledgehammers.
- **444 enemy types,** almost 90% of Night City's melee enemies.

- **Mod page:** [Enemy Melee Moves Unlocked on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/34153), by [dnbnhlp](https://www.nexusmods.com/cyberpunk2077/users/92073158)

</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-nx40275" data-tags="recoil gunplay shooting tactical spray" data-nexus="40275">
<span class="pt-mod-card-name">Hardcore Recoil</span>
<span class="pt-mod-card-tagline">A tactical, controllable spray pattern.</span>
</button>

<dialog class="pt-feature-modal" id="mod-nx40275" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Hardcore Recoil</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/mod_40275.webp" alt="Hardcore Recoil">
</div>

Overhauls gunplay so firefights feel tense and rewarding, with a punishing but controllable recoil pattern.

- The first shot of a burst is the softest and steadiest.
- A good pick if you want your aim to matter.

- **Mod page:** [Hardcore Recoil on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/40275), by [OGunblade](https://www.nexusmods.com/cyberpunk2077/users/2496325)

<span class="pt-feature-caption">Image by [OGunblade](https://www.nexusmods.com/cyberpunk2077/users/2496325), from the mod page.</span>

</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-nx34164" data-tags="iconic weapons valentinos fogosa quasar senkoh testera" data-nexus="34164">
<span class="pt-mod-card-name">Valentinos Cache</span>
<span class="pt-mod-card-tagline">New iconic weapons with a Valentinos story.</span>
</button>

<dialog class="pt-feature-modal" id="mod-nx34164" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Valentinos Cache</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/mod_34164.webp" alt="Valentinos Cache">
</div>

New Valentinos-themed iconic weapons, each with its own look, effects and place in the world.

- **Fogosa** (Quasar): rapid hits can set weakened targets alight.
- **Fogosita** (Senkoh LX) and **Tiro Loco** (Testera).
- Start with Padre's gig **Bring Me the Head of Gustavo Orta** in Vista del Rey.

- **Mod page:** [Valentinos Cache on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/34164), by [ogMisoru](https://www.nexusmods.com/cyberpunk2077/users/2047584)

<span class="pt-feature-caption">Image by [ogMisoru](https://www.nexusmods.com/cyberpunk2077/users/2047584), from the mod page.</span>

</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-nx34192" data-tags="aug steyr bullpup assault rifle wwcm weapon gun" data-nexus="34192">
<span class="pt-mod-card-name">Steyr AUG</span>
<span class="pt-mod-card-tagline">A bullpup rifle with its own sound and animations.</span>
</button>

<dialog class="pt-feature-modal" id="mod-nx34192" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Steyr AUG</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/mod_34192.webp" alt="Steyr AUG">
</div>

A Steyr AUG A3-inspired assault rifle with its own model, sounds, reloads and inspect animation.

- Switch between full-auto and semi-auto.
- Part of the WWCM weapons, sold through the WWCM Virtual Atelier store among other ways.

- **Mod page:** [Steyr AUG on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/34192), by [whatmynickname](https://www.nexusmods.com/cyberpunk2077/users/111790628)

<span class="pt-feature-caption">Image by [whatmynickname](https://www.nexusmods.com/cyberpunk2077/users/111790628), from the mod page.</span>

</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-nx34194" data-tags="deagle pistol handgun wwcm weapon gun" data-nexus="34194">
<span class="pt-mod-card-name">Desert Eagle</span>
<span class="pt-mod-card-tagline">A hand cannon with its own sound and animations.</span>
</button>

<dialog class="pt-feature-modal" id="mod-nx34194" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Desert Eagle</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/mod_34194.webp" alt="Desert Eagle">
</div>

A Desert Eagle Mark XIX-inspired pistol with its own model, sounds, reloads and inspect animation.

- **Buy it** at 2nd Amendment in Megabuilding H10, or from the WWCM Virtual Atelier store.

- **Mod page:** [Desert Eagle on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/34194), by [whatmynickname](https://www.nexusmods.com/cyberpunk2077/users/111790628)

<span class="pt-feature-caption">Image by [whatmynickname](https://www.nexusmods.com/cyberpunk2077/users/111790628), from the mod page.</span>

</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-nx41959" data-tags="wz55 machine pistol akimbo dual wield wwcm weapon gun" data-nexus="41959">
<span class="pt-mod-card-name">WZ.55</span>
<span class="pt-mod-card-tagline">A compact machine pistol you can run akimbo.</span>
</button>

<dialog class="pt-feature-modal" id="mod-nx41959" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">WZ.55</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/mod_41959.webp" alt="WZ.55">
</div>

A full-auto 9mm machine pistol with a 25-round magazine, its own model, sounds and animations.

- **Akimbo:** equip one in each hand for the WZ.55's own two-gun animations.

- **Mod page:** [WZ.55 on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/41959), by [whatmynickname](https://www.nexusmods.com/cyberpunk2077/users/111790628)

<span class="pt-feature-caption">Image by [whatmynickname](https://www.nexusmods.com/cyberpunk2077/users/111790628), from the mod page.</span>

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

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-ecc" data-tags="ecc extended character creation creator looks presets body face sliders shape npc editor" data-nexus="39232">
<span class="pt-mod-card-name">Extended Character Creation (ECC)</span>
<span class="pt-mod-card-tagline">A new character creator: shape V past the presets.</span>
</button>

<dialog class="pt-feature-modal" id="mod-ecc" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Extended Character Creation (ECC)</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Description" markdown="1">

**Every body has a story, tell yours.** Extended Character Creation (ECC) takes
the game's character creation past its presets: broader shoulders, a slimmer
waist, a sharper jaw, fuller lips, stronger hands, all shaped by you on a
creator screen built for it.

- **Mod page:** [Extended Character Creation on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/39232)

<span class="pt-feature-caption">A condensed summary by the Preem Team. See the mod page for full details.</span>

</section>

<section class="pt-mod-tab" data-label="What it does" markdown="1">

ECC is the whole character creator now, not a tab inside the game's menu. V
stands in the middle, the parts are on the left, and the options for the part
you open sit on a shelf at the bottom. Everything the game offers is still
there (skin, hair, eyes, tattoos, makeup, cyberware), with shaping on top.

### Picture tiles

Every option shows a picture of your own V wearing it, so you pick by looking
instead of clicking through numbers. Modded options get pictures too.

### Shape

- **Rings on V** mark what you can edit. Drag a ring or use the sliders to move, size and turn a part.
- **Face, body, hands, breasts and genitals,** sorted by body part, with separate left and right controls and a symmetry switch.
- **Detail level:** Simple for whole parts, Medium for their pieces, Advanced for single bones.
- **Lock, multi-select, smoothing** and a reset on every part.

### Freeze and T-pose

One click stops V's idle animation, breathing and blinking included, for fine
work. T-pose puts V in a neutral stance for body edits.

### Camera and stage

- Scroll to zoom, hold the middle button to pan, and drag on V to turn the character and tilt the view.
- The Camera menu has Front, Left, Right, and Focus on body or face.
- Stage changes the background, brightness and light, and can hide the interface.

### Clothing fit

- Shape clothes separately from the body in 11 areas, from head to calves.
- **Follow body** sets how much of your body edits the clothes take, so thin arms can keep normal sleeves. **Looser** adds width to the clothes only.
- **Preview clothes** shows an outfit while you edit. With Equipment-EX installed, your outfits show on V in the creator.

### NPC editor

- The same screen edits named characters: Panam, Judy, Misty, Johnny and more.
- Pick a character and one of their looks, then shape body and face with V's tools.
- Change their hair style and colour, including modded hairs. A hair the character can't wear is greyed out and says so.
- Each of a character's looks follows the main edits or keeps its own. NPCs keep their own clothes.
- The edits show in the world and in photo mode.

### Settings, languages and other mods

- **Soft limits** keep every slider where the skin still looks right. Switch them off and a multiplier stretches every range, but past the limits the mesh tears and folds.
- The interface is translated into the game's languages. The translations are machine made, and corrections from native speakers are welcome.
- Other mods can ask ECC to shape their own characters with an ECC code, without either mod requiring the other.

</section>

<section class="pt-mod-tab" data-label="Looks (Presets)" markdown="1">

<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="../assets/ecc_character_looks_preset.avif" alt="Using the Looks button in the ECC character creator to load a premade V">
</div>

The **Looks** button in the creator lets you enable premade Vs: pick one and
it's applied to your character.

- **Save your own:** the whole character goes under a name, both the ECC shape and every game option, from skin and hair to tattoos and makeup.
- **Apply** all of a look, only the face or only the body.
- **Share** a look as a file, or as a code you copy and paste. Look packs install with Vortex.
- **Randomize** rolls a new character for you.
- **Export as mod** turns a look into a pack other players can install.

Your saved looks live in `red4ext/plugins/ECCNative/presets`.

</section>

<section class="pt-mod-tab" data-label="Customization" markdown="1">

Open any box in the creator and pick from the options on the shelf, with a
picture of your own V wearing each one.

<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="../assets/ecc_hairstyles.avif" alt="Changing V's hairstyle in the ECC character creator">
</div>

<span class="pt-feature-caption">Hairstyles, including modded ones, picked from the shelf.</span>

<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="../assets/ecc_eye_changes.avif" alt="Changing V's eyes in the ECC character creator">
</div>

<span class="pt-feature-caption">Eye types and colours.</span>

### Face and features

- **Voice**
- **Hair:** style and colour
- **Brows:** style and colour
- **Eyes:** type and colour
- **Ears, nose, cheeks, mouth and jaw**

### Skin and style

- **Skin:** type and colour
- **Makeup:** style and colour
- **Piercings:** style and colour
- **Cyberware**
- **Face ink**

### Added by mods

Options from mods are marked **MOD** in the creator. With the matching mods
installed, these include **Heterochromia**, **Cyberware 2**, **Berry Head
Cyberware** and its colour, and **PSI Chestware**.

There are more under the **More** box at the bottom of the list.

</section>

<section class="pt-mod-tab" data-label="Saves" markdown="1">

- Your shape is stored in each save, so every playthrough keeps its own V.
- Old saves load fine. Remove the mod and V goes back to vanilla; reinstall it and your shape comes back.
- Saves and presets from older versions of ECC keep their shape in this one.

</section>

<section class="pt-mod-tab" data-label="Compatibility" markdown="1">

### Compatible

- Immersive First Person
- New Game Plus
- Appearance Menu Mod (a spawned V keeps the edits)
- NPC Full Body Physics
- Unique V Body Shape (and the body shapes made for it)
- Appearance Change Unlocker
- Photo Mode UI Improvements
- Cyber Sight
- Boneware
- Equipment-EX
- Any body and skin replacers
- Modded hairs, eyes, tattoos and other creator options added with ArchiveXL

### Not compatible

Mods that replace the character creation screen. ECC is the character creator
now and doesn't run beside another one.

A V saved as an NPC with Appearance Creator or AMM comes out without the ECC
shape.

</section>

<section class="pt-mod-tab" data-label="Known Limits" markdown="1">

- **Hair:** a hairstyle's scalp cap follows the head only, so strong forehead, cheek, jaw or ear changes can make it clip. Pick another hairstyle or ease the edit off a little.
- **Blinking:** after big eye or eyelid changes, the lids may not close all the way.
- **Male genitals:** the sliders shape the **Penis 2** option. Penis 1 isn't built on the bones they move.
- **Modded hairs on NPCs:** a hair that needs bones the character doesn't have stays greyed out. On a slow or busy PC, a hair that takes too long to load can be greyed out until the next game start.
- **NPC lists:** the NPC hair and look lists show names, without pictures.
- **Editing** happens in character creation, at mirrors and at ripperdocs.

</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-evb" data-tags="body mod evb enhanced vanilla fem v character creator">
<span class="pt-mod-card-name">Enhanced Vanilla Body (EVB)</span>
<span class="pt-mod-card-tagline">Preem Edition's body mod of choice.</span>
</button>

<dialog class="pt-feature-modal" id="mod-evb" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Enhanced Vanilla Body (EVB)</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/evb_body.webp" style="width: auto; max-width: min(100%, 420px); display: block; margin-inline: auto;" alt="Fem V in a black top and skirt, showing the EVB body shape">
</div>
<div class="pt-feature-modal-text" markdown="1">

**Enhanced Vanilla Body (EVB)** is the body mod Preem Edition uses.

Its mod page contains adult material, so we don't show it here. If you want to
know more, view it yourself on Nexus Mods, which asks you to verify your age.

- **Mod page:** [Enhanced Vanilla Body on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/11489)
- **Prefer another body?** See [Changing Your Body Mod](../guides/changing_body_mod.md).

</div>
</div>

</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-ccxlcyberware" data-tags="character creator head face cyberware two slots ccxl fem v masc v">
<span class="pt-mod-card-name">CCXL - More Cyberware</span>
<span class="pt-mod-card-tagline">Wear two head cyberware options at once.</span>
</button>

<dialog class="pt-feature-modal" id="mod-ccxlcyberware" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">CCXL - More Cyberware</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/ccxl_cyberware_banner.webp" alt="Three V characters showing different face cyberware">
</div>
<div class="pt-feature-modal-text" markdown="1">

Adds a second head cyberware category to the character creator, so you can use
two options at the same time. Works for both fem and masc V.

</div>
</div>

<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/ccxl_cyberware_portrait.webp" alt="Portrait of a V with layered face cyberware">
</div>
<div class="pt-feature-modal-text" markdown="1">

- **Mix and match** two designs for combinations the base game can't do.
- **Mod page:** [CCXL - More Cyberware on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/21935), by [rockergirlfriend](https://www.nexusmods.com/cyberpunk2077/users/128581808)

<span class="pt-feature-caption">Images by [rockergirlfriend](https://www.nexusmods.com/cyberpunk2077/users/128581808), from the mod page.</span>

</div>
</div>

</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-customizationanywhere" data-tags="character creator appearance change hotkey anytime hair mirror cet">
<span class="pt-mod-card-name">Character Customization Anywhere</span>
<span class="pt-mod-card-tagline">Change V's look at any time with a hotkey.</span>
</button>

<dialog class="pt-feature-modal" id="mod-customizationanywhere" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Character Customization Anywhere</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/customization_anywhere.webp" alt="Opening the appearance screen and changing V's hairstyle">
</div>
<div class="pt-feature-modal-text" markdown="1">

Opens the character customisation screen at any point in the game.

1. Open the **CET** overlay and go to **Bindings**.
2. Give the mod a hotkey.
3. Press it whenever you fancy a new look.
- **Mod page:** [Character Customization Anywhere on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/3930), by [NexusGuy999](https://www.nexusmods.com/cyberpunk2077/users/77476393)

<span class="pt-feature-caption">Image by [NexusGuy999](https://www.nexusmods.com/cyberpunk2077/users/77476393), from the mod page.</span>

</div>
</div>

</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-haircolorprofiles" data-tags="hair colour color eyebrow eyelash beard dye ccxl character creator">
<span class="pt-mod-card-name">Hair Color Profiles CCXL</span>
<span class="pt-mod-card-tagline">45 new colours for hair, brows, lashes and beards.</span>
</button>

<dialog class="pt-feature-modal" id="mod-haircolorprofiles" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Hair Color Profiles CCXL</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/hair_profiles_banner.webp" alt="Hair Profiles CCXL banner showing a V with purple hair and the new swatches">
</div>
<div class="pt-feature-modal-text" markdown="1">

Adds **45 new hair, eyelash, eyebrow and beard colours** for both V, in the
character creator, at mirrors and at ripperdocs.

- Works with every base game hairstyle, hats included.
- Replaces no game files.
- **Mod page:** [Hair Color Profiles CCXL on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/19115), by [IslandDancer](https://www.nexusmods.com/cyberpunk2077/users/116639838)

</div>
</div>

</section>

<section class="pt-mod-tab" data-label="Good to know" markdown="1">

<div class="pt-mod-videos">
<iframe data-src="https://www.youtube-nocookie.com/embed/81AEO6A2Jso" title="Hair Color Profiles CCXL" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</div>

<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/hair_profiles_swatches.webp" alt="The grid of new hair colour swatches with their names">
</div>
<div class="pt-feature-modal-text" markdown="1">

- **Modded hair:** works with CCXL hairstyles. Older ones that replace a base
  game style may turn black, white or invisible.
- **Removing it:** a new colour you've selected will leave that hair invisible
  until you pick another at a mirror or ripperdoc.

<span class="pt-feature-caption">Images by [IslandDancer](https://www.nexusmods.com/cyberpunk2077/users/116639838), from the mod page.</span>

</div>
</div>

</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-heterochromia" data-tags="eyes heterochromia two colours color character creator ccxl">
<span class="pt-mod-card-name">Heterochromia Eyes - CCXL</span>
<span class="pt-mod-card-tagline">A different colour for each eye.</span>
</button>

<dialog class="pt-feature-modal" id="mod-heterochromia" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Heterochromia Eyes - CCXL</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/heterochromia_title.webp" alt="Close-up of a V with one violet eye and one blue eye">
</div>
<div class="pt-feature-modal-text" markdown="1">

Adds a heterochromia switcher to character creation, with every base game eye
colour available: over 4800 combinations.

</div>
</div>

<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/heterochromia_portrait.webp" alt="A V with one grey eye and one amber eye">
</div>
<div class="pt-feature-modal-text" markdown="1">

- **Off or complete:** toggle it as you like.
- **Both V,** and CCXL eye colours work too.
- **Mod page:** [Heterochromia Eyes - CCXL on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/20349), by [icxrus](https://www.nexusmods.com/cyberpunk2077/users/103603868)

<span class="pt-feature-caption">Images by [icxrus](https://www.nexusmods.com/cyberpunk2077/users/103603868), from the mod page.</span>

</div>
</div>

</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-piercingcolours" data-tags="piercings colours colors earrings tunnel metal wood plastic prc">
<span class="pt-mod-card-name">CCXL Piercing Colours</span>
<span class="pt-mod-card-tagline">14 new finishes for your piercings.</span>
</button>

<dialog class="pt-feature-modal" id="mod-piercingcolours" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">CCXL Piercing Colours</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/piercing_colours_banner.webp" alt="Three V characters wearing piercings in different finishes">
</div>
<div class="pt-feature-modal-text" markdown="1">

Adds **14 new piercing colours**, from oak and walnut through coloured steels,
gold and brushed steel to black and white plastic.

</div>
</div>

<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/piercing_colours_closeup.webp" alt="Close-up of a V with several dark facial piercings">
</div>
<div class="pt-feature-modal-text" markdown="1">

- Works with PRC piercings and Tunnel Earrings.
- The new colours **don't appear** on vanilla piercing 12 (fem V) or 14
  (masc V).
- **Mod page:** [CCXL Piercing Colours on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/27914), by [visages](https://www.nexusmods.com/cyberpunk2077/users/1597021)

<span class="pt-feature-caption">Images by [visages](https://www.nexusmods.com/cyberpunk2077/users/1597021), from the mod page.</span>

</div>
</div>

</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-beautifuleyebrows" data-tags="eyebrows brows hand drawn realistic character creator ccxl">
<span class="pt-mod-card-name">Beautiful Eyebrows</span>
<span class="pt-mod-card-tagline">40 hand-drawn, realistic eyebrows.</span>
</button>

<dialog class="pt-feature-modal" id="mod-beautifuleyebrows" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Beautiful Eyebrows</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/eyebrows_title.webp" alt="Beautiful Eyebrows title image">
</div>
<div class="pt-feature-modal-text" markdown="1">

**40 new hand-drawn eyebrows** for both V, added as extra options in the
character creator. They work with base game and CCXL hair colours.

- Their shape depends on your V's gender and eye preset.
- If you remove the mod, pick another eyebrow in the character creator.
- **Mod page:** [Beautiful EYEBROWS - CCXL on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/18783), by [Arkhe0](https://www.nexusmods.com/cyberpunk2077/users/2500197)

</div>
</div>

</section>

<section class="pt-mod-tab" data-label="Two styles" markdown="1">

<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/eyebrows_default.webp" alt="The default, natural eyebrow style">
</div>
<div class="pt-feature-modal-text" markdown="1">

**Default:** a natural look.

</div>
</div>

<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/eyebrows_fuller.webp" alt="The fuller eyebrow style">
</div>
<div class="pt-feature-modal-text" markdown="1">

**Fuller:** like eyebrow pencil. The mod uses one style or the other, not both.

<span class="pt-feature-caption">Images by [Arkhe0](https://www.nexusmods.com/cyberpunk2077/users/2500197), from the mod page.</span>

</div>
</div>

</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-nailspack" data-tags="nails square short long hands mantis blades gorilla arms monowire cyberware">
<span class="pt-mod-card-name">Enhanced Morph Nails Pack</span>
<span class="pt-mod-card-tagline">Realistic square nails, short or long.</span>
</button>

<dialog class="pt-feature-modal" id="mod-nailspack" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Enhanced Morph Nails Pack</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/nails_pack_title.webp" alt="Enhanced Nails Pack title image showing long square nails">
</div>
<div class="pt-feature-modal-text" markdown="1">

Replaces the original nails with square-shaped ones in short and long versions,
following the natural shape of the nail.

</div>
</div>

<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/nails_pack_black.webp" alt="Long square nails in black">
</div>
<div class="pt-feature-modal-text" markdown="1">

- **Hand cyberware** (Mantis Blades, Projectile Launch System, Monowire) gets
  matching nails.
- **Mod page:** [CC Cyberpunk. Enhanced Morph. Nails Pack on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/34868), by [BenedictClarkson](https://www.nexusmods.com/cyberpunk2077/users/103089408)

</div>
</div>

<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/nails_pack_gorilla.webp" alt="The redesigned Gorilla Arms claws">
</div>
<div class="pt-feature-modal-text" markdown="1">

**Gorilla Arms** are revamped too, with slimmer claws made for fem V.

<span class="pt-feature-caption">Images by [BenedictClarkson](https://www.nexusmods.com/cyberpunk2077/users/103089408), from the mod page.</span>

</div>
</div>

</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-beautifulfreckles" data-tags="freckles cheek makeup face skin metallic character creator">
<span class="pt-mod-card-name">Beautiful Freckles</span>
<span class="pt-mod-card-tagline">Hand-drawn freckles, subtle or bold.</span>
</button>

<dialog class="pt-feature-modal" id="mod-beautifulfreckles" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Beautiful Freckles</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/freckles_title.webp" alt="Beautiful Freckles title image">
</div>
<div class="pt-feature-modal-text" markdown="1">

**Hand-drawn freckles** for both V, found under **Cheek Makeup** in the
character creator. They don't change any NPC's makeup.

- The mod offers 27 designs in three sets of nine, with one set installed at a
  time.
- **Mod page:** [Beautiful FRECKLES on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/18979), by [Arkhe0](https://www.nexusmods.com/cyberpunk2077/users/2500197)

</div>
</div>

</section>

<section class="pt-mod-tab" data-label="Variations" markdown="1">

<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/freckles_strength.webp" alt="The same freckles at 100, 80, 60, 40 and 20 percent strength">
</div>
<div class="pt-feature-modal-text" markdown="1">

**Strength:** optional files set them anywhere from 100% down to 20%. What looks
right depends on skin tone.

</div>
</div>

<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/freckles_metallic.webp" alt="Metallic freckles in black, white, gold and silver">
</div>
<div class="pt-feature-modal-text" markdown="1">

**Metallic:** optional files swap one cheek makeup colour for metallic shades.

<span class="pt-feature-caption">Images by [Arkhe0](https://www.nexusmods.com/cyberpunk2077/users/2500197), from the mod page.</span>

</div>
</div>

</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-universalskintone" data-tags="skin tone textures complexion realistic fem v body face character creator">
<span class="pt-mod-card-name">Universal Skin Tone Remaster</span>
<span class="pt-mod-card-tagline">Ultra-realistic skin for fem V, in hundreds of tones.</span>
</button>

<dialog class="pt-feature-modal" id="mod-universalskintone" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Universal Skin Tone Remaster</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/universal_skin_tone_title.webp" alt="Universal Skin Tone Remaster title image">
</div>
<div class="pt-feature-modal-text" markdown="1">

An ultra-realistic overhaul of all of fem V's skin textures, with hundreds of
skin tone variations covering a broad range of natural complexions.

</div>
</div>

<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/universal_skin_tone_closeup.webp" alt="Close-ups of fem V's face showing the skin detail">
</div>
<div class="pt-feature-modal-text" markdown="1">

- **Mod page:** [Universal Skin Tone Remaster on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/32693) (Nexus asks you to verify your age to view it)

<span class="pt-feature-caption">Images from the mod page.</span>

</div>
</div>

</section>

<section class="pt-mod-tab" data-label="What changes" markdown="1">

### Reworked textures
Every colour, normal, micro-detail and roughness map has been redone, for a more
natural, physically convincing surface without obvious repetition.

### Better skin tone blending
An optional file reworks how skin tone tints are applied, so areas such as palms
and soles keep their natural contrast, and darker tones look less uniform. It
gives lighter results in the character creator, which is why it's optional.

### Fixes
- Corrects file paths that could cause texture mismatches with the VTK and UV
  frameworks.
- With UV Framework, the micro-detail is now unique to V and no longer affects
  NPCs.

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

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-photomodenpcs" data-tags="photo mode screenshots poses" data-nexus="18837 29799">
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

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-naturalposes" data-tags="photomode poses natural fem v masc v npcs retarget">
<span class="pt-mod-card-name">Natural Poses Unlocked</span>
<span class="pt-mod-card-tagline">The game's Natural poses, for everyone.</span>
</button>

<dialog class="pt-feature-modal" id="mod-naturalposes" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Natural Poses Unlocked</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/natural_poses_title.webp" alt="Natural Photo Mode Category Unlocked title image">
</div>
<div class="pt-feature-modal-text" markdown="1">

Patch 2.3 added a **Natural** pose category to Photo Mode, with some poses for
fem and others for masc. This shares them both ways and tweaks a few.

- Works for both V and average-build Photo Mode NPCs.
- Some poses gain props, such as a cigarette or a phone.
- **Mod page:** [Natural Poses Unlocked on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/22839), by [rockergirlfriend](https://www.nexusmods.com/cyberpunk2077/users/128581808)

</div>
</div>

</section>

<section class="pt-mod-tab" data-label="The poses" markdown="1">

<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/natural_poses_fem.webp" alt="A grid of the Natural poses on a fem character">
</div>
<div class="pt-feature-modal-text" markdown="1">

The poses on a fem character.

</div>
</div>

<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/natural_poses_masc.webp" alt="A grid of the Natural poses on a masc character">
</div>
<div class="pt-feature-modal-text" markdown="1">

The poses on a masc character.

<span class="pt-feature-caption">Images by [rockergirlfriend](https://www.nexusmods.com/cyberpunk2077/users/128581808), from the mod page.</span>

</div>
</div>

</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-tacticalposes" data-tags="photomode poses tactical weapons soldier military amm both v">
<span class="pt-mod-card-name">Assorted Tactical Poses</span>
<span class="pt-mod-card-tagline">20 military-style poses for both V.</span>
</button>

<dialog class="pt-feature-modal" id="mod-tacticalposes" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Assorted Tactical Poses</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/tactical_poses_title.webp" alt="Assorted Tactical Poses: both Vs, 20 poses">
</div>
<div class="pt-feature-modal-text" markdown="1">

**20 tactical poses** for both V, usable in Photo Mode and AMM.

</div>
</div>

<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/tactical_poses_squad.webp" alt="A Militech squad posed together with their gear">
</div>
<div class="pt-feature-modal-text" markdown="1">

- Includes weapon props you can place with AMM.
- **Mod page:** [Assorted Tactical Poses on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/23006), by [Grovac](https://www.nexusmods.com/cyberpunk2077/users/3488936)

<span class="pt-feature-caption">Images by [Grovac](https://www.nexusmods.com/cyberpunk2077/users/3488936), from the mod page.</span>

</div>
</div>

</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-solovol8" data-tags="photomode poses solo fem amm npcs">
<span class="pt-mod-card-name">SOLO Vol.8 Pose Pack</span>
<span class="pt-mod-card-tagline">60 solo poses for fem characters.</span>
</button>

<dialog class="pt-feature-modal" id="mod-solovol8" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">SOLO Vol.8 Pose Pack</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/solo_vol8_title.webp" alt="SOLO Vol.8 pose pack title image">
</div>
<div class="pt-feature-modal-text" markdown="1">

**60 poses** for fem characters, for AMM and Photo Mode NPCs.

</div>
</div>

<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/solo_vol8_poses.webp" alt="Three example poses from the pack">
</div>
<div class="pt-feature-modal-text" markdown="1">

- Some poses may clip with clothes, body or face shape.
- Couches, beds and cars sit at different heights, so adjust as needed.
- **Mod page:** [SOLO Vol.8 pose pack on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/24029), by [yuyu69](https://www.nexusmods.com/cyberpunk2077/users/89231058)

<span class="pt-feature-caption">Images by [yuyu69](https://www.nexusmods.com/cyberpunk2077/users/89231058), from the mod page.</span>

</div>
</div>

</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-skateboardposes" data-tags="photomode poses skateboard hoverboard tricks duo amm props">
<span class="pt-mod-card-name">RxD Edge of Speed Skateboard Poses</span>
<span class="pt-mod-card-tagline">Skateboard and hoverboard poses, solo or duo.</span>
</button>

<dialog class="pt-feature-modal" id="mod-skateboardposes" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">RxD Edge of Speed Skateboard Poses</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/skateboard_poses_title.webp" alt="RxD Edge of Speed pose pack title image">
</div>
<div class="pt-feature-modal-text" markdown="1">

**26 poses plus 2 duo sets** for fem and masc characters, for Photo Mode and AMM.

</div>
</div>

<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/skateboard_poses_tricks.webp" alt="A character posed mid-trick on a skateboard">
</div>
<div class="pt-feature-modal-text" markdown="1">

- **Props:** uses a skateboard or hoverboard prop. The author recommends Photo
  Mode.
- **Footwear:** shoes with thin soles look best.
- **Mod page:** [RxD Edge of Speed skateboard pose pack on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/20731), by [yuyu69](https://www.nexusmods.com/cyberpunk2077/users/89231058)

<span class="pt-feature-caption">Images by [yuyu69](https://www.nexusmods.com/cyberpunk2077/users/89231058), from the mod page.</span>

</div>
</div>

</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-sittingcollection" data-tags="photomode poses sitting seated group fem v masc v jackie river reed amm">
<span class="pt-mod-card-name">The Sitting Collection Part 7</span>
<span class="pt-mod-card-tagline">30 sitting poses, including for the big lads.</span>
</button>

<dialog class="pt-feature-modal" id="mod-sittingcollection" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">The Sitting Collection Part 7</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/sitting_collection_title.webp" alt="The Sitting Collection Part 7 title image">
</div>
<div class="pt-feature-modal-text" markdown="1">

**30 sitting poses** for fem V, masc V and the larger masc build (Jackie, Reed,
River and so on), for Photo Mode and AMM.

</div>
</div>

<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/sitting_collection_sheet.webp" alt="A sheet of example sitting poses for three characters">
</div>
<div class="pt-feature-modal-text" markdown="1">

- **Props aren't included,** drinks too, so you can choose your own with AMM or
  World Builder.
- Some clipping with clothes can happen.
- **Mod page:** [The Sitting Collection Part 7 on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/25167), by [DeavenExe](https://www.nexusmods.com/cyberpunk2077/users/76661073)

<span class="pt-feature-caption">Images by [DeavenExe](https://www.nexusmods.com/cyberpunk2077/users/76661073), from the mod page.</span>

</div>
</div>

</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-rideordie" data-tags="photomode poses duo friends amm">
<span class="pt-mod-card-name">Ride or Die - Besties Pose Pack</span>
<span class="pt-mod-card-tagline">12 duo poses for V and a best friend.</span>
</button>

<dialog class="pt-feature-modal" id="mod-rideordie" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Ride or Die - Besties Pose Pack</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/ride_or_die_title.webp" alt="Ride or Die Pose Pack title image">
</div>
<div class="pt-feature-modal-text" markdown="1">

**12 best-friend themed duo poses** for FF, FM, MM and MBF pairings, for Photo
Mode and AMM. MBM isn't supported.

- The props for *Friend Date* and *Just Friend Things* are included
- *Friend Date* comes with and without coffee cups, so you can swap in your own
  drink

- **Mod page:** [Ride or Die on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/29095), by [DeavenExe](https://www.nexusmods.com/cyberpunk2077/users/76661073), from an idea by Breezypunk

</div>
</div>

<img class="pt-feature-modal-img" data-src="assets/ride_or_die_page_1.webp" alt="Scrapbook page of duo pose screenshots by Breezypunk">

<img class="pt-feature-modal-img" data-src="assets/ride_or_die_page_2.webp" alt="Scrapbook page of duo pose screenshots by NightCitySteve">

<img class="pt-feature-modal-img" data-src="assets/ride_or_die_page_3.webp" alt="Scrapbook page of duo pose screenshots by DeavenExe">

<span class="pt-feature-caption">Images from the mod page. Each scrapbook page names who took its screenshots.</span>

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

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-rippersdogtown" data-tags="ripperdoc ripper chair clinic dogtown phantom liberty cyberware farida">
<span class="pt-mod-card-name">Immersive Rippers - Dogtown</span>
<span class="pt-mod-card-tagline">Take a seat in the chair when Dogtown's rippers get to work.</span>
</button>

<dialog class="pt-feature-modal" id="mod-rippersdogtown" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Immersive Rippers - Dogtown</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">
<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/immersive_rippers_dogtown.webp" alt="Talking to Farida, a Dogtown ripperdoc, with the option to stand up from the chair">
</div>
<div class="pt-feature-modal-text" markdown="1">

Dogtown's ripperdocs no longer swap your chrome while you stand around. You
sit down in their chair to get the work done.

- **How to use it:** visit a Dogtown ripper and talk to them about getting some
  work done. The lines are all from the base game, so they match your language.
- **First visit:** a ripper may still be in their old spot. They move when you
  first sit down, and stay put after that.
- **Night City rippers:** covered by [Immersive Rippers](https://www.nexusmods.com/cyberpunk2077/mods/7064), also in the collection.
- **Mod page:** [Immersive Rippers - Dogtown on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/10255), by [Deceptious](https://www.nexusmods.com/cyberpunk2077/users/4035601)

<span class="pt-feature-caption">Image by [Deceptious](https://www.nexusmods.com/cyberpunk2077/users/4035601), from the mod page.</span>

</div>
</div>
</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-respectyourweapon" data-tags="weapon gun melee aim holster crowd civilians gangs ncpd police guards reactions surrender panic immersion">
<span class="pt-mod-card-name">Respect Your Weapon 2.0</span>
<span class="pt-mod-card-tagline">Draw it, point it, aim it. Night City reacts.</span>
</button>

<dialog class="pt-feature-modal" id="mod-respectyourweapon" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Respect Your Weapon 2.0</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

In the base game you can wave a gun at a gang and get nothing, and aiming at the
NCPD earns a polite request to calm down. With this mod Night City reacts to your
weapon, and it turns into a fight if you don't holster in time.

<div class="pt-mod-videos">
<iframe data-src="https://www.youtube-nocookie.com/embed/7faZ6TgPmgY" title="Respect Your Weapon 2.0" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</div>

- **Weapon out, tension up:** gangs, guards and cops get tense, faster if you
  point or aim at them. Guns are noticed at 20m and feel dangerous at 10m; melee
  weapons at 10m and 5m. Blocking with a melee weapon isn't treated as a threat.
- **A warning first:** NCPD, gangs and guards tell you to holster, and only
  attack if you don't do it in time.
- **Not everyone is patient:** faction and rank decide how long you get.
  Scavengers, Wraiths, Barghest, MaxTac and high ranks give far less than the
  Mox, the Aldecaldos or low-rank grunts. At full tension, some dangerous
  high-rank types may open fire on the spot.
- **Crowds panic:** civilians drift away uneasily at range and flee up close,
  and the panic spreads. Aim down sights and your target surrenders and begs.
- **Fair play:** only NPCs who could actually see the weapon react. Hostages and
  quest, gig and NCPD hustle characters ignore it, and there are no reactions in
  safe zones, scenes or (by default) once you're already in combat.
- **Mod page:** [Respect Your Weapon 2.0 on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/27287), by [dnbnhlp](https://www.nexusmods.com/cyberpunk2077/users/92073158)

</section>

<section class="pt-mod-tab" data-label="Settings" markdown="1">
<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/respect_your_weapon_settings.webp" alt="Respect Your Weapon options in the Mod Settings menu">
</div>
<div class="pt-feature-modal-text" markdown="1">

Every multiplier, range, angle and timer can be changed in **Mod Settings**,
including how long you get to holster and whether crowds react at all.

<span class="pt-feature-caption">Image by [dnbnhlp](https://www.nexusmods.com/cyberpunk2077/users/92073158), from the mod page.</span>

</div>
</div>
</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-auroreromanced" data-tags="aurore romance lady marmalade quest black sapphire phantom liberty dogtown">
<span class="pt-mod-card-name">Aurore Romanced (Lady Marmalade)</span>
<span class="pt-mod-card-tagline">A small quest to romance Aurore after the Black Sapphire.</span>
</button>

<dialog class="pt-feature-modal" id="mod-auroreromanced" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Aurore Romanced (Lady Marmalade)</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">
<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/aurore_romanced.webp" alt="Aurore Romanced (Lady Marmalade) title image">
</div>
<div class="pt-feature-modal-text" markdown="1">

Adds an opportunity to "romance" Aurore after the events at the Black Sapphire,
through a very small quest called **Lady Marmalade**.

- **Who it works for:** both masc and fem V, though it works better with fem V
  because of the animations and scenes used.
- **Mod page:** [Aurore Romanced (Lady Marmalade) on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/11097), by [Deceptious](https://www.nexusmods.com/cyberpunk2077/users/4035601) (Nexus asks you to verify your age to view it)

<span class="pt-feature-caption">Image by [Deceptious](https://www.nexusmods.com/cyberpunk2077/users/4035601), from the mod page.</span>

</div>
</div>
</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-gangvsgang" data-tags="gangs backup reinforcements turf ncpd militech barghest arasaka street fights">
<span class="pt-mod-card-name">Reinforcements - Gang Vs Gang</span>
<span class="pt-mod-card-tagline">Gangs call for backup when they fight each other.</span>
</button>

<dialog class="pt-feature-modal" id="mod-gangvsgang" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Reinforcements - Gang Vs Gang</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

Gangs can now call for backup in fights with each other. It sits alongside
**Reinforcements System** (see Combat), which covers enemies calling for help
against *you*.

<div class="pt-mod-videos">
<iframe data-src="https://www.youtube-nocookie.com/embed/yeontv8li7o" title="Reinforcements - Gang Vs Gang" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</div>

- **Mod page:** [Reinforcements - Gang Vs Gang on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/24243), by [TheRealGibbon](https://www.nexusmods.com/cyberpunk2077/users/57481911)

</section>

<section class="pt-mod-tab" data-label="How it works" markdown="1">

<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/gang_vs_gang_brawl.webp" alt="Two gang members brawling on a street">
</div>
<div class="pt-feature-modal-text" markdown="1">

- **Heat:** each call raises a gang's heat, bringing more and tougher backup.
- **Home turf:** calls from a gang's own turf are far more likely to be
  answered.
- **Cooldowns:** gangs must wait between calls, and longer after several, so
  fights don't run forever.

</div>
</div>

<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/gang_vs_gang_street.webp" alt="A shootout between gangs across a wide junction">
</div>
<div class="pt-feature-modal-text" markdown="1">

- **The law may show up:** big fights can draw NCPD, Militech, Barghest,
  Arasaka or Kang Tao instead, depending on whose turf it is. This can be turned
  off.
- **NCPD counts as a gang,** and sends heavily armed units at high heat.

<span class="pt-feature-caption">Images by [TheRealGibbon](https://www.nexusmods.com/cyberpunk2077/users/57481911), from the mod page.</span>

</div>
</div>

</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-nightcityallies" data-tags="companions allies mercenaries squad followers contracts fixer panam judy">
<span class="pt-mod-card-name">Night City Allies</span>
<span class="pt-mod-card-tagline">Bring companions and hired mercs along anywhere in Night City.</span>
</button>

<dialog class="pt-feature-modal" id="mod-nightcityallies" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Night City Allies</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/night_city_allies_companion.webp" alt="A companion holding a rifle, with her status and weapon panel open">
</div>
<div class="pt-feature-modal-text" markdown="1">

An immersive companion system: story characters can join you anywhere in Night
City, and mercenaries can be hired at bars.

- **Their gear:** choose the weapons your companions carry.
- **Places to hang out:** companions can interact with apartments and bars.
- **Mod page:** [Night City Allies - Immersive Companion System on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/27625), by [DrayStation](https://www.nexusmods.com/cyberpunk2077/users/190202343)

</div>
</div>

</section>

<section class="pt-mod-tab" data-label="Managing your crew" markdown="1">

<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/night_city_allies_database.webp" alt="The Night City Allies website listing friends and mercenaries">
</div>
<div class="pt-feature-modal-text" markdown="1">

The in-game **Night City Allies** website lists your friends and mercs, along
with their weapons and vehicles.

- **Contracts:** pay a deposit and send mercs on small gigs. Succeed and you get
  it back, and build your Fixer Rank (up to 10).
- **Recovery:** companions heal after five in-game minutes out of combat.

</div>
</div>

<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/night_city_allies_bikes.webp" alt="Two companions on motorbikes at night">
</div>
<div class="pt-feature-modal-text" markdown="1">

!!! warning "Before uninstalling"
    Take your weapons back from your companions first, or they're lost.

<span class="pt-feature-caption">Images by [DrayStation](https://www.nexusmods.com/cyberpunk2077/users/190202343), from the mod page.</span>

</div>
</div>

</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-responsivev" data-tags="v voice reactions bumped hit vehicles johnny maxtac stealing middle finger dialogue">
<span class="pt-mod-card-name">Responsive V</span>
<span class="pt-mod-card-tagline">V reacts out loud, and finally answers Johnny back.</span>
</button>

<dialog class="pt-feature-modal" id="mod-responsivev" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Responsive V</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

V now reacts to being bumped, run over and more, and replies to Johnny in the
car. It mostly uses V's own unused voice lines and grunts from the base game.

<div class="pt-mod-videos">
<iframe data-src="https://www.youtube-nocookie.com/embed/IPyNvkZuaNE" title="Responsive V demo" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</div>

- **Mod page:** [Responsive V on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/22694), by [MisterChedda](https://www.nexusmods.com/cyberpunk2077/users/185259609) (Nexus asks you to verify your age to view it)

</section>

<section class="pt-mod-tab" data-label="Reactions" markdown="1">

<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/responsive_v_bump.webp" alt="A passer-by bumps into V, who gives them the finger">
</div>
<div class="pt-feature-modal-text" markdown="1">

- **Getting bumped:** from mild annoyance up to aggression, with a middle finger.
- **Hit by a vehicle:** V comments after getting up, sometimes with the finger.
- **MaxTac and Netwatch:** V reacts when MaxTac arrives, or Netwatch starts
  hacking your vehicle.

</div>
</div>

<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/responsive_v_johnny.webp" alt="Driving while Johnny says "Slow down, turbo. You'll get us killed. Again."">
</div>
<div class="pt-feature-modal-text" markdown="1">

- **Stealing cars:** V has something to say about it.
- **Your vehicle:** reactions when it's about to explode, and after it blows up
  or ends up underwater.

</div>
</div>

<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/responsive_v_reply.webp" alt="V answering Johnny back while driving">
</div>
<div class="pt-feature-modal-text" markdown="1">

- **Johnny's commentary:** when Johnny rides along, V now answers instead of
  staying silent.

<span class="pt-feature-caption">Images by [MisterChedda](https://www.nexusmods.com/cyberpunk2077/users/185259609), from the mod page.</span>

</div>
</div>

</section>

<section class="pt-mod-tab" data-label="Settings" markdown="1">

<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/responsive_v_settings.webp" alt="Responsive V options in Mod Settings">
</div>
<div class="pt-feature-modal-text" markdown="1">

Reactions can be switched on and off in **Mod Settings**.

- **Preem Edition tweaks:** the PE Config Mod makes V grunt less often when
  bumped and take being run over more calmly.

<span class="pt-feature-caption">Image by [MisterChedda](https://www.nexusmods.com/cyberpunk2077/users/185259609), from the mod page.</span>

</div>
</div>

</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-airdrops" data-tags="airdrops dogtown hansen loot gps markers phantom liberty hidden gems">
<span class="pt-mod-card-name">Airdrops</span>
<span class="pt-mod-card-tagline">Find Hansen's airdrops in Dogtown before time runs out.</span>
</button>

<dialog class="pt-feature-modal" id="mod-airdrops" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Airdrops</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/airdrops_flare.webp" alt="An airdrop container with its red flare burning">
</div>
<div class="pt-feature-modal-text" markdown="1">

Track and intercept Hansen's airdrops in Dogtown (Phantom Liberty).

- **GPS markers** for active airdrops, since flares can be missing, burn out
  quickly or sit somewhere awkward.
- **Hidden gems:** reveals unmarked airdrops in unexpected places, with a
  notification. Some stay silent until you're close.

</div>
</div>

<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/airdrops_map.webp" alt="The world map showing a route through Dogtown to an airdrop">
</div>
<div class="pt-feature-modal-text" markdown="1">

- **Empty drop fix:** fixes the bug where a site keeps receiving empty
  containers.
- **On the map:** markers count as gigs, so check your map filters. They only
  show on the minimap when tracked.
- **Options:** open the mod's menu in the CET overlay.
- **Mod page:** [Airdrops on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/21836), by [anygoodname](https://www.nexusmods.com/cyberpunk2077/users/105393778)

<span class="pt-feature-caption">Images by [anygoodname](https://www.nexusmods.com/cyberpunk2077/users/105393778), from the mod page.</span>

</div>
</div>

</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-holograms" data-tags="holograms holo girl animations night city ambience advertising">
<span class="pt-mod-card-name">HQ Holo Girl</span>
<span class="pt-mod-card-tagline">More animated holograms around Night City.</span>
</button>

<dialog class="pt-feature-modal" id="mod-holograms" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">HQ Holo Girl</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/holo_girl_title.webp" alt="HQ Holo Girl title image">
</div>
<div class="pt-feature-modal-text" markdown="1">

Adds a range of holograms that appear at random as you travel Night City,
building on the single one used in Green Walking Man. Available in 2K or 4K.

</div>
</div>

<div class="pt-mod-videos">
<iframe data-src="https://www.youtube-nocookie.com/embed/vPzAnN3JjPk" title="HQ Holo Girl preview" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</div>

<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/holo_girl_hologram.webp" alt="A blue hologram dancing on a rainy rooftop">
</div>
<div class="pt-feature-modal-text" markdown="1">

- **Pick what you see:** turn off whole sets or single holograms in
  **Mod Settings**. Hovering shows a picture of each, so you don't need to know
  their names.
- **Mod page:** [HQ Holo Girl on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/11859), by [EmreHQ](https://www.nexusmods.com/cyberpunk2077/users/89775888)

<span class="pt-feature-caption">Images by [EmreHQ](https://www.nexusmods.com/cyberpunk2077/users/89775888), from the mod page.</span>

</div>
</div>

</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-orbitalair" data-tags="shuttle rocket spaceport launch landing world sky dogtown">
<span class="pt-mod-card-name">Orbital Air Traffic Enhanced</span>
<span class="pt-mod-card-tagline">Shuttles that launch, and now land.</span>
</button>

<dialog class="pt-feature-modal" id="mod-orbitalair" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Orbital Air Traffic Enhanced</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/orbital_air_shuttle.webp" alt="A shuttle taking off from the spaceport">
</div>
<div class="pt-feature-modal-text" markdown="1">

Fixes and expands the **Orbital Air shuttle traffic** at the spaceport.

- Shuttles now land, with launch towers that open and catch them
- A second shuttle at Pad 01 launches between 5-7, morning or evening, and
  lands between 10-1
- Fixes rocket effects getting stuck in the sky
- Shuttles no longer use low detail models at almost any distance
- Traffic no longer stops too early in *Dog Eat Dog*, and resumes sooner after
  *The Killing Moon*

- **Mod page:** [Orbital Air Traffic Enhanced on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/31355), by [deceptious](https://www.nexusmods.com/cyberpunk2077/users/4035601)

</div>
</div>

<span class="pt-feature-caption">Image by [deceptious](https://www.nexusmods.com/cyberpunk2077/users/4035601), from the mod page.</span>

</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-nx41105" data-tags="zenitex shop vendor interior corpo plaza location armor" data-nexus="41105">
<span class="pt-mod-card-name">Zenitex Corpo Plaza Defense Center</span>
<span class="pt-mod-card-tagline">A Zenitex store inside Corpo Plaza.</span>
</button>

<dialog class="pt-feature-modal" id="mod-nx41105" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Zenitex Corpo Plaza Defense Center</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="../assets/zenitex_defense_center.avif" alt="A look around the Zenitex Defense Center in Corpo Plaza">
</div>

A detailed Zenitex interior in Corpo Plaza, with its own map marker, NPCs, scannable objects and shards.

- **Vendors** at the reception desk sell Zenitex equipment, modules and some weapons.
- Items from your installed Zenitex mods are added to the vendors automatically.
- **Vendor prompts need** VendorsXL and DQC. Visit the H10 apartment first to activate DQC.

- **Mod page:** [Zenitex Corpo Plaza Defense Center on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/41105), by [ScorpionTank](https://www.nexusmods.com/cyberpunk2077/users/59377041)

</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-nx39414" data-tags="av sky traffic density flying" data-nexus="39414">
<span class="pt-mod-card-name">Immersive Air Traffic</span>
<span class="pt-mod-card-tagline">More AVs in the sky over Night City.</span>
</button>

<dialog class="pt-feature-modal" id="mod-nx39414" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Immersive Air Traffic</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/mod_39414.webp" alt="Immersive Air Traffic">
</div>

Fills the sky with more AVs, with a density you can change on the fly, up to 10.

- Stacked lanes, varied speeds and flight patterns, and mixed looks.
- Set the time of day and a maximum for each district.

- **Mod page:** [Immersive Air Traffic on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/39414), by [dnbnhlp](https://www.nexusmods.com/cyberpunk2077/users/92073158)

<span class="pt-feature-caption">Image by [dnbnhlp](https://www.nexusmods.com/cyberpunk2077/users/92073158), from the mod page.</span>

</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-nx25999" data-tags="location badlands safehouse quest militech nomad" data-nexus="25999">
<span class="pt-mod-card-name">APEX - Sonora Canyon and Safehouse</span>
<span class="pt-mod-card-tagline">A new Badlands area and safehouse.</span>
</button>

<dialog class="pt-feature-modal" id="mod-nx25999" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">APEX - Sonora Canyon and Safehouse</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/mod_25999.webp" alt="APEX - Sonora Canyon and Safehouse">
</div>

Adds a new area to explore in the Badlands, built around an old Militech site, and a safehouse you unlock through a new quest.

- A garage where you can summon your active vehicle.
- Custom interactions, new shards and a new weather event.
- **Phantom Liberty is required.**

- **Mod page:** [APEX - Sonora Canyon and Safehouse on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/25999), by [Nox2182](https://www.nexusmods.com/cyberpunk2077/users/143034813)

<span class="pt-feature-caption">Image by [Nox2182](https://www.nexusmods.com/cyberpunk2077/users/143034813), from the mod page.</span>

</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-nx39577" data-tags="panam body outfit npc rework" data-nexus="39577">
<span class="pt-mod-card-name">Panam Palmer - Reimagined</span>
<span class="pt-mod-card-tagline">A reworked body and outfits for Panam.</span>
</button>

<dialog class="pt-feature-modal" id="mod-nx39577" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Panam Palmer - Reimagined</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/mod_39577.webp" alt="Panam Palmer - Reimagined">
</div>

Reworks Panam's body, with her outfits, textures and physics adjusted to match, so the look holds up close and at a distance.

- The mod page is marked adult.

- **Mod page:** [Panam Palmer - Reimagined on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/39577), by [GetTenSO](https://www.nexusmods.com/cyberpunk2077/users/234646541)

<span class="pt-feature-caption">Image by [GetTenSO](https://www.nexusmods.com/cyberpunk2077/users/234646541), from the mod page.</span>

</section>

</div>
</div>
</dialog>

</div>
</details>

<!-- ===================================================================== -->
<details class="pt-mod-group" open markdown="1">
<summary><span class="pt-mod-group-icon">🎨</span><span class="pt-mod-group-name">Visuals & Graphics</span><span class="pt-mod-group-count" data-pt-group-count></span></summary>
<div class="pt-mod-grid" markdown="1">

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-renderingeditor" data-tags="visuals graphics skin hair eyes shaders cet presets npcs">
<span class="pt-mod-card-name">Character Rendering Editor</span>
<span class="pt-mod-card-tagline">Better-looking skin, eyes and hair, with live sliders.</span>
</button>

<dialog class="pt-feature-modal" id="mod-renderingeditor" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Character Rendering Editor</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/rendering_editor_title.webp" alt="Character Rendering Editor title image">
</div>
<div class="pt-feature-modal-text" markdown="1">

Rebalances how **skin, eyes and hair** are rendered, on V and NPCs, to fix skin
that looks waxy or yellowish and hair that looks too shiny.

- The author's *Arkhe Balanced* preset applies automatically
- To tweak it, open the CET overlay. Sliders update the game live, and you can
  save your own presets
- Some sliders do little with ray or path tracing, or in certain lighting

- **Mod page:** [Character Rendering Editor on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/32842), by [Arkhe0](https://www.nexusmods.com/cyberpunk2077/users/2500197)

</div>
</div>

<p class="pt-compare-title">With the mod</p>

<img class="pt-feature-modal-img" data-src="assets/rendering_editor_v.webp" alt="V in a neon-lit alley with the mod">

<img class="pt-feature-modal-img" data-src="assets/rendering_editor_judy.webp" alt="Judy in a neon-lit alley with the mod">

<img class="pt-feature-modal-img" data-src="assets/rendering_editor_npc.webp" alt="Solomon Reed in a neon-lit alley with the mod">

<span class="pt-feature-caption">Images by [Arkhe0](https://www.nexusmods.com/cyberpunk2077/users/2500197), from the mod page.</span>

</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-buildingwindows" data-tags="visuals graphics textures windows interiors high resolution">
<span class="pt-mod-card-name">Better Building Windows</span>
<span class="pt-mod-card-tagline">Sharper rooms behind building windows.</span>
</button>

<dialog class="pt-feature-modal" id="mod-buildingwindows" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Better Building Windows</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/building_windows_title.webp" alt="A tower block at night with lit windows">
</div>
<div class="pt-feature-modal-text" markdown="1">

Replaces the textures of the **rooms you see through building windows** with
higher resolution ones. Not an AI upscale.

- **Mod page:** [Better Building Windows on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/7160), by [sosuine](https://www.nexusmods.com/cyberpunk2077/users/75442863)

</div>
</div>

<p class="pt-compare-title">Through a window</p>

<div class="pt-compare">
<img class="pt-feature-modal-img" data-src="assets/building_windows_after.webp" alt="A lobby seen through a window, with the mod">
<img class="pt-feature-modal-img pt-compare-before" data-src="assets/building_windows_before.webp" alt="A lobby seen through a window, without the mod">
<span class="pt-compare-tag pt-compare-tag--before">Before</span>
<span class="pt-compare-tag pt-compare-tag--after">After</span>
<input type="range" min="0" max="100" value="50" data-pt-compare-range aria-label="Through a window: drag to compare before and after">
</div>

<span class="pt-feature-caption">Images by [sosuine](https://www.nexusmods.com/cyberpunk2077/users/75442863), from the mod page.</span>

</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-lutswitcher" data-tags="visuals graphics lut colour grading color filter photo mode hdr sdr">
<span class="pt-mod-card-name">LUT Switcher 3</span>
<span class="pt-mod-card-tagline">Change the colour grading on the fly.</span>
</button>

<dialog class="pt-feature-modal" id="mod-lutswitcher" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">LUT Switcher 3</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/lut_switcher_title.webp" alt="LUT Switcher 3 title image">
</div>
<div class="pt-feature-modal-text" markdown="1">

Swap **LUTs** (colour grading looks) in real time while you play.

- Open the CET overlay to find the LUT Switcher window
- Favourites, grouped packs and hotkeys to toggle or cycle them
- Separate LUTs for photo mode and menus
- Your choice is remembered across saves and reloads

LUTs come in packs from the mod page's optional files.

- **Mod page:** [LUT Switcher 3 on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/16310), by [theCyanideX](https://www.nexusmods.com/cyberpunk2077/users/24735399)

</div>
</div>

<p class="pt-compare-title">One street, different looks</p>

<img class="pt-feature-modal-img" data-src="assets/lut_switcher_a.webp" alt="A city view with a green-grey LUT">

<img class="pt-feature-modal-img" data-src="assets/lut_switcher_b.webp" alt="The same city view with a warm LUT">

<img class="pt-feature-modal-img" data-src="assets/lut_switcher_c.webp" alt="The same city view with a cool LUT">

<span class="pt-feature-caption">Images by [theCyanideX](https://www.nexusmods.com/cyberpunk2077/users/24735399), from the mod page.</span>

</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-bestquality" data-tags="visuals graphics blurry ads signs hud map menus icons textures resolution">
<span class="pt-mod-card-name">Always Best Quality</span>
<span class="pt-mod-card-tagline">No more blurry ads, signs and icons.</span>
</button>

<dialog class="pt-feature-modal" id="mod-bestquality" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Always Best Quality</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/best_quality_title.webp" alt="Always Best Quality title image">
</div>
<div class="pt-feature-modal-text" markdown="1">

Makes the game always load the **highest resolution** version of its 2D art,
which it sometimes fails to do. It doesn't change the art itself.

It covers ads and street signs, the HUD, map, menus, inventory icons, loading
screens, photo mode, vending machines and more.

- **Mod page:** [Always Best Quality on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/12700), by [EmreHQ](https://www.nexusmods.com/cyberpunk2077/users/89775888)

</div>
</div>

<img class="pt-feature-modal-img" data-src="assets/best_quality_signs.webp" alt="Neon signs and billboards on a busy street">

<img class="pt-feature-modal-img" data-src="assets/best_quality_street.webp" alt="A road lined with billboards at night">

<span class="pt-feature-caption">Images by [EmreHQ](https://www.nexusmods.com/cyberpunk2077/users/89775888), from the mod page.</span>

</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-novacity" data-tags="visuals graphics weather lighting exposure env fog rain night">
<span class="pt-mod-card-name">Nova City 2</span>
<span class="pt-mod-card-tagline">Over 50 new weathers and reworked lighting.</span>
</button>

<dialog class="pt-feature-modal" id="mod-novacity" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Nova City 2</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/nova_city_title.webp" alt="Nova City 2.5 title image">
</div>
<div class="pt-feature-modal-text" markdown="1">

Replaces the game's weather with **over 50 custom states** and reworks exposure.

- No more getting blinded driving in first person, or wild brightness swings
  when you turn a corner
- Shadows keep their detail
- Signs light the walls around them and headlights light the road
- Nights are properly dark, so bring a flashlight

- **Mod page:** [Nova City 2 on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/12490), by [theCyanideX](https://www.nexusmods.com/cyberpunk2077/users/24735399)

</div>
</div>

<img class="pt-feature-modal-img" data-src="assets/nova_city_sunset.webp" alt="Low sun over the water with Nova City">

<img class="pt-feature-modal-img" data-src="assets/nova_city_fog.webp" alt="A foggy road at night with Nova City">

<img class="pt-feature-modal-img" data-src="assets/nova_city_day.webp" alt="A busy street in daylight with Nova City">

<span class="pt-feature-caption">Images by [theCyanideX](https://www.nexusmods.com/cyberpunk2077/users/24735399), from the mod page.</span>

</section>

<section class="pt-mod-tab" data-label="Settings" markdown="1">

Found in **Mod Settings > Nova City**, including:

- **Day Exposure** and **Night Exposure:** make the image brighter or darker
- **Interior Adjustment** and **Interior Exposure:** how lighting behaves indoors
- **Time Speed:** how fast the day passes

!!! warning "Removing Nova City"
    Saves made during one of its weathers crash on load without it. Follow
    [the removal steps](../installation/index.md) first.

</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-thegrid" data-tags="visuals graphics street lights lamps blackout power storm weather schedule">
<span class="pt-mod-card-name">The Grid</span>
<span class="pt-mod-card-tagline">Your own street light hours, plus storm blackouts.</span>
</button>

<dialog class="pt-feature-modal" id="mod-thegrid" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">The Grid</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/the_grid_title.webp" alt="The Grid title image">
</div>
<div class="pt-feature-modal-text" markdown="1">

Decide when Night City's **street lights** turn on and off.

- Set times to the minute. Tunnels and other all-day lights stay on
- Cloudy or rainy weather brings the lamps on earlier
- Lamps can switch on across the city over a few seconds, not all at once
- **Optional blackouts:** storms can cut the power for a few minutes
- Missions that control the lights are left alone

- **Mod page:** [The Grid on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/34592), by [theCyanideX](https://www.nexusmods.com/cyberpunk2077/users/24735399)

</div>
</div>

<img class="pt-feature-modal-img" data-src="assets/the_grid_street.webp" alt="A dark, rainy road with The Grid">

<span class="pt-feature-caption">Images by [theCyanideX](https://www.nexusmods.com/cyberpunk2077/users/24735399), from the mod page.</span>

</section>

<section class="pt-mod-tab" data-label="Settings" markdown="1">

Found in **Mod Settings > The Grid**.

!!! warning "Experimental settings"
    These change power states that are written into your save. If anything
    stays dark, use **Restore Fuses** under Debug, and do so before removing the
    mod.

<img class="pt-feature-modal-img" data-src="assets/the_grid_settings_1.webp" alt="The Grid general and weather settings">

<img class="pt-feature-modal-img" data-src="assets/the_grid_settings_2.webp" alt="The Grid blackout and experimental settings">

<span class="pt-feature-caption">Images by [theCyanideX](https://www.nexusmods.com/cyberpunk2077/users/24735399), from the mod page.</span>

</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-novaoptics" data-tags="visuals graphics exposure driving first person vehicle bloom vignette env cet">
<span class="pt-mod-card-name">Nova Optics</span>
<span class="pt-mod-card-tagline">Fixes glare and dimness when driving in first person.</span>
</button>

<dialog class="pt-feature-modal" id="mod-novaoptics" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Nova Optics</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/nova_optics_title.webp" alt="Nova Optics title image">
</div>
<div class="pt-feature-modal-text" markdown="1">

Fixes the game's **first-person driving exposure**: blown-out highlights, crushed
shadows and sudden brightness spikes.

- In the CET overlay, tick **Enable Mod** and **Auto**
- The vehicle fix only applies in first person in cars, not on bikes
- Turn Auto off to adjust exposure, bloom, vignette, fog and colour yourself

- **Mod page:** [Nova Optics on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/29190), by [theCyanideX](https://www.nexusmods.com/cyberpunk2077/users/24735399)

</div>
</div>

<p class="pt-compare-title">From the driver's seat</p>

<div class="pt-compare">
<img class="pt-feature-modal-img" data-src="assets/nova_optics_after.webp" alt="The view from a car on an overcast road, with the mod">
<img class="pt-feature-modal-img pt-compare-before" data-src="assets/nova_optics_before.webp" alt="The view from a car on an overcast road, without the mod">
<span class="pt-compare-tag pt-compare-tag--before">Before</span>
<span class="pt-compare-tag pt-compare-tag--after">After</span>
<input type="range" min="0" max="100" value="50" data-pt-compare-range aria-label="From the driver's seat: drag to compare before and after">
</div>

<p class="pt-compare-title">Manual editor</p>

<img class="pt-feature-modal-img" data-src="assets/nova_optics_editor.webp" alt="The Nova Optics editor open over a parked car">

<span class="pt-feature-caption">Images by [theCyanideX](https://www.nexusmods.com/cyberpunk2077/users/24735399), from the mod page.</span>

</section>

</div>
</div>
</dialog>

</div>
</details>

<!-- ===================================================================== -->
<details class="pt-mod-group" open markdown="1">
<summary><span class="pt-mod-group-icon">🔧</span><span class="pt-mod-group-name">Bug Fixes</span><span class="pt-mod-group-count" data-pt-group-count></span></summary>
<div class="pt-mod-grid" markdown="1">

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-grenadetrajectory" data-tags="bug fix grenades frag aim line arc fuse preview">
<span class="pt-mod-card-name">Grenade Trajectory Preview Fix</span>
<span class="pt-mod-card-tagline">The aim line ends where the grenade actually explodes.</span>
</button>

<dialog class="pt-feature-modal" id="mod-grenadetrajectory" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Grenade Trajectory Preview Fix</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

The base game draws a 2.5 second flight path for every grenade, but the fuse
is shorter than that. The preview shows a path your grenade will never
follow, and it goes off well before the line ends. This fix makes the preview
match the real fuse.

<div class="pt-mod-videos">
<iframe data-src="https://www.youtube-nocookie.com/embed/iiTm-xWqb2U" title="Grenade Trajectory Preview Fix video by dnbnhlp" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</div>

- **Pairs with:** [Immersive Grenade Bounce](https://www.nexusmods.com/cyberpunk2077/mods/40651), also in the collection. The aim line follows its bounces.
- **Mod page:** [Grenade Trajectory Preview Fix on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/40560), by [dnbnhlp](https://www.nexusmods.com/cyberpunk2077/users/92073158)

<span class="pt-feature-caption">Video and images by [dnbnhlp](https://www.nexusmods.com/cyberpunk2077/users/92073158), from the mod page.</span>

</section>

<section class="pt-mod-tab" data-label="What's fixed" markdown="1">

Drag across each image to compare.

### In the air

A frag grenade explodes after 2 seconds, but the base game draws 2.5, so the
last half second of the preview is fake. The line now stops at the boom.

<div class="pt-compare">
<img class="pt-feature-modal-img" data-src="assets/grenade_trajectory_air_after.webp" alt="A grenade thrown through the air from a rooftop, with the fix">
<img class="pt-feature-modal-img pt-compare-before" data-src="assets/grenade_trajectory_air_before.webp" alt="A grenade thrown through the air from a rooftop, without the fix">
<span class="pt-compare-tag pt-compare-tag--before">Before</span>
<span class="pt-compare-tag pt-compare-tag--after">After</span>
<input type="range" min="0" max="100" value="50" data-pt-compare-range aria-label="In the air: drag to compare before and after">
</div>

### After a floor hit

The first time a frag touches the floor, its fuse is cut in half. It explodes
1 second after the throw, but the base game still draws 2.5 seconds. The
preview is now reliable here too.

<div class="pt-compare">
<img class="pt-feature-modal-img" data-src="assets/grenade_trajectory_floor_after.webp" alt="A grenade thrown down at a street, with the fix">
<img class="pt-feature-modal-img pt-compare-before" data-src="assets/grenade_trajectory_floor_before.webp" alt="A grenade thrown down at a street, without the fix">
<span class="pt-compare-tag pt-compare-tag--before">Before</span>
<span class="pt-compare-tag pt-compare-tag--after">After</span>
<input type="range" min="0" max="100" value="50" data-pt-compare-range aria-label="After a floor hit: drag to compare before and after">
</div>

<span class="pt-feature-caption">Images by [dnbnhlp](https://www.nexusmods.com/cyberpunk2077/users/92073158), from the mod page.</span>

</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-cyberwarebonusfix" data-tags="bug fix cyberware rolls headshot stealth ricochet dodge stamina crit burn sandevistan stats">
<span class="pt-mod-card-name">Cyberware Bonus Stats Fix</span>
<span class="pt-mod-card-tagline">Your cyberware rolls count again.</span>
</button>

<dialog class="pt-feature-modal" id="mod-cyberwarebonusfix" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Cyberware Bonus Stats Fix</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">
<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/cyberware_bonus_fix.webp" alt="Stats screen with headshot, stealth and ricochet bonuses crossed out and marked 0%">
</div>
<div class="pt-feature-modal-text" markdown="1">

On game version 2.5, your Headshot, Stealth, Ricochet Damage and Dodge
Stamina Cost Reduction cyberware rolls do nothing. A build stacked with
headshot bonuses hits like a build with none. This fix makes them count.

- **Works with:** Stats Screen Unlocked, also in the collection.
- **Mod page:** [Cyberware Bonus Stats Fix on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/39119), by [dnbnhlp](https://www.nexusmods.com/cyberpunk2077/users/92073158)

<span class="pt-feature-caption">Image by [dnbnhlp](https://www.nexusmods.com/cyberpunk2077/users/92073158), from the mod page, showing the bug.</span>

</div>
</div>
</section>

<section class="pt-mod-tab" data-label="What's fixed" markdown="1">

<span class="pt-feature-caption">For game version 2.5. Patch 2.51 changes which of these are needed, see the Nexus page.</span>

### Bonuses that did nothing

- Headshot, Stealth and Ricochet Damage bonuses now apply correctly.
- Dodge Stamina Cost Reduction rolls now lower your Dodge / Dash stamina cost.
- The Apogee and Zetatech Sandevistan headshot bonus now applies with your gun's own headshot damage counted.
- Crit Chance against burning enemies now gives crit chance, not flat bonus damage.

### Stats screen

- Your drawn gun's Headshot, Bonus Stealth and Ricochet damage are now counted.
- Dodge Stamina Cost Reduction shows as a reduction (-X% Dodge / Dash Stamina Cost).
- Bonus Stealth Damage shows without the %, since it's flat damage.

</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-threatenwoodman" data-tags="bug fix quest dialogue automatic love clouds woodman river ward ncpd">
<span class="pt-mod-card-name">Threaten Woodman with River Ward</span>
<span class="pt-mod-card-tagline">Restores a dialogue threat lost to a typo in Automatic Love.</span>
</button>

<dialog class="pt-feature-modal" id="mod-threatenwoodman" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Threaten Woodman with River Ward</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">
<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/threaten_woodman.webp" alt="Interrogating Woodman in Automatic Love, with the option to call NCPD vice">
</div>
<div class="pt-feature-modal-text" markdown="1">

If you've met River Ward, you should be able to threaten Woodman with his
attention during **Automatic Love**. In the base game you can't.

- **The cause:** the scene checks for a story flag under the wrong name
  (`sq012_fact_river_met` instead of `sq012_river_met`), so the game never sees
  that you've met River.
- **The fix:** corrects that name in the scene, so the option shows up.
- **Mod page:** [Threaten Woodman with River Ward on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/13260), by [notalphanine](https://www.nexusmods.com/cyberpunk2077/users/38499075)

<span class="pt-feature-caption">Image by [notalphanine](https://www.nexusmods.com/cyberpunk2077/users/38499075), from the mod page (cropped).</span>

</div>
</div>
</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-highthreatfix" data-tags="bug fix iconic pride prejudice malorian jinchu-maru rare elite cyberware damage">
<span class="pt-mod-card-name">Bonus Damage Against High Threat Enemies Fix</span>
<span class="pt-mod-card-tagline">An iconic bonus that finally does something.</span>
</button>

<dialog class="pt-feature-modal" id="mod-highthreatfix" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Bonus Damage Against High Threat Enemies Fix</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/high_threat_fix.webp" alt="Graphic of the affected weapons labelled bonus damage vs Rare and Elite fix">
</div>
<div class="pt-feature-modal-text" markdown="1">

Pride, Prejudice, the Malorian Arms 3516 and Jinchu-maru all list **Bonus Damage
Against High Threat Enemies**, and cyberware can roll it too. In the base game
it does nothing.

- **Now it works** on those weapons, on cyberware and on every other item that
  has it.
- **Mod page:** [Bonus Damage Against High Threat Enemies Fix on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/29117), by [dnbnhlp](https://www.nexusmods.com/cyberpunk2077/users/92073158)

<span class="pt-feature-caption">Image by [dnbnhlp](https://www.nexusmods.com/cyberpunk2077/users/92073158), from the mod page.</span>

</div>
</div>

</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-deceptiousfixes" data-tags="bug fix misty jackie bobby tv adverts lipsync nightmare lighting stanley radio dogtown">
<span class="pt-mod-card-name">Deceptious Bug Fixes</span>
<span class="pt-mod-card-tagline">A bundle of clear-cut fixes in one.</span>
</button>

<dialog class="pt-feature-modal" id="mod-deceptiousfixes" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Deceptious Bug Fixes</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/deceptious_fixes_title.webp" alt="Deceptious Bug Fixes title image">
</div>
<div class="pt-feature-modal-text" markdown="1">

A collection of straightforward bug fixes, merging several older fix mods into
one for compatibility.

- **Calling Jackie:** talking to Misty no longer blocks his answerphone after
  Act 1. If you're already blocked, call or talk to her again.
- **Bob at the fuse box:** no longer stays stuck there when he should be at the
  camp fire.
- **Bennett announcement:** stops appearing on random screens around Night City.
- **Mod page:** [Deceptious Bug Fixes on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/18318), by [Deceptious](https://www.nexusmods.com/cyberpunk2077/users/4035601)

</div>
</div>

</section>

<section class="pt-mod-tab" data-label="Also fixes" markdown="1">

<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/deceptious_fixes_nightmare.webp" alt="Johnny lit in red during a nightmare scene">
</div>
<div class="pt-feature-modal-text" markdown="1">

- **TV and adverts:** channel audio overlapping, small TV channels and the
  volume of V's apartment TV.
- **Scenes:** missing lip sync and the nightmare lighting.
- **Odds and ends:** Stanley's morning audio, the Japantown cleaver and holotext
  shadows with ray or path tracing.

<span class="pt-feature-caption">Images by [Deceptious](https://www.nexusmods.com/cyberpunk2077/users/4035601), from the mod page.</span>

</div>
</div>

If TV channels misbehave, run this in the CET console, wait a few seconds, then
run it again with `1` in place of `0`:

```lua
Game.GetQuestsSystem():SetFactStr("tv_on", 0)
```

</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-enemyquickhackfixes" data-tags="bug fix netrunners quickhacks short circuit overheat weapon jam maxtac cooldown smasher">
<span class="pt-mod-card-name">Enemy Quickhack Fixes</span>
<span class="pt-mod-card-tagline">Enemy netrunners play by the same rules as you.</span>
</button>

<dialog class="pt-feature-modal" id="mod-enemyquickhackfixes" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Enemy Quickhack Fixes</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

Adds nothing new and rebalances nothing: it makes enemy quickhacks behave
properly, on every difficulty.

- **Your defences count** against Short Circuit and Smasher's counter-hack.
- **Effects stay sorted:** expired hacks no longer come back, and active ones no
  longer vanish or change when a netrunner is interrupted.
- **Weapon Jam** is actually used now.

**Much Better AI** overwrites the hacking timer, so with it enemy netrunners
hack a bit slower. The rest of the fixes still apply.

- **Mod page:** [Enemy Quickhack Fixes on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/34525), by [dnbnhlp](https://www.nexusmods.com/cyberpunk2077/users/92073158)

</section>

<section class="pt-mod-tab" data-label="All the fixes" markdown="1">

### MaxTac
- Upload speed now matches your difficulty.
- Cooldowns match Very Hard gang netrunners, a little faster.
- The same hacks work from cover as in the open, and Locomotion targets melee
  players at any distance.

### Who casts what
- Top-tier netrunners can use Short Circuit, Blind and Weapon Malfunction on
  Normal.
- Only top-tier netrunners can cast Death, even from cover.
- Short Circuit is used at any health.
- Cover and open follow the same rules.

### Cooldowns, labels and visuals
- Every cooldown gets shorter as difficulty rises, and hacking from cover is
  always a bit faster.
- NPC shock damage counts as electric rather than burning.
- Weapon Malfunction is labelled a debuff.
- Overheat shows the usual hacking glitch and quickhack tags.

</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-enemymeleefixes" data-tags="bug fix enemy melee timing sound effects katana trails mantis blades direction">
<span class="pt-mod-card-name">Enemies Melee Attacks Fixes</span>
<span class="pt-mod-card-tagline">Enemy melee attacks look, sound and land as they should.</span>
</button>

<dialog class="pt-feature-modal" id="mod-enemymeleefixes" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Enemies Melee Attacks Fixes</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/enemy_melee_fixes.webp" alt="Enemies Melee Attacks Fixes title image">
</div>
<div class="pt-feature-modal-text" markdown="1">

Affects nearly every type of enemy melee, apart from Smasher's attacks.

- Adds missing attack directions.
- Fixes attack timings.
- Fixes missing or badly timed sound effects.
- Fixes katana trails.
- Fixes several broken Mantis Blades attacks.
- **Mod page:** [Enemies Melee Attacks Fixes on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/32747), by [sosuine](https://www.nexusmods.com/cyberpunk2077/users/75442863)

<span class="pt-feature-caption">Image by [sosuine](https://www.nexusmods.com/cyberpunk2077/users/75442863), from the mod page.</span>

</div>
</div>

</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-eyeinthesky" data-tags="bug fix cameras access points highlight kiroshi stalker optics">
<span class="pt-mod-card-name">Eye In The Sky Highlight Fix</span>
<span class="pt-mod-card-tagline">Stops dead cameras and breached Access Points lighting up.</span>
</button>

<dialog class="pt-feature-modal" id="mod-eyeinthesky" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Eye In The Sky Highlight Fix</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

<div class="pt-feature-modal-entry" markdown="1">
<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/eye_in_the_sky_fix.avif" alt="Inactive cameras and breached Access Points staying highlighted">
</div>
<div class="pt-feature-modal-text" markdown="1">

- **Eye In The Sky:** only highlights cameras and Access Points you can still
  use, not inactive or already breached ones.
- **Kiroshi Stalker Optics:** stops highlighting inactive cameras.
- **Mod page:** [Eye In The Sky Highlight Fix on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/30246), by [dnbnhlp](https://www.nexusmods.com/cyberpunk2077/users/92073158)

<span class="pt-feature-caption">Image by [dnbnhlp](https://www.nexusmods.com/cyberpunk2077/users/92073158), from the mod page, showing the base game problem.</span>

</div>
</div>

</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-finishergrace" data-tags="bug fix finisher 1 hp killing blow melee throwables">
<span class="pt-mod-card-name">Finisher Grace Fix</span>
<span class="pt-mod-card-tagline">Your killing blow kills.</span>
</button>

<dialog class="pt-feature-modal" id="mod-finishergrace" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Finisher Grace Fix</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

With a finisher ready, the base game gives each killing blow a 20% chance (25%
for throwables) to leave the enemy on exactly 1 HP. It's meant to stop below 5%
health but almost never does, so bad luck can cost you several hits.

<div class="pt-mod-videos">
<iframe data-src="https://www.youtube-nocookie.com/embed/AxoI7FeBHvs" title="Finisher Grace Fix" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</div>

- **The fix:** Finisher Grace no longer triggers below 5% health.
- **Two versions** are offered: one keeps Finisher Grace with the limit working,
  the other removes it completely.

- **Mod page:** [Finisher Grace Fix on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/34456), by [dnbnhlp](https://www.nexusmods.com/cyberpunk2077/users/92073158)

</section>

</div>
</div>
</dialog>

<button type="button" class="pt-mod-card" data-pt-feature-open="mod-nx41802" data-tags="weapon gun position hip fire knockdown fix" data-nexus="41802">
<span class="pt-mod-card-name">Weapon Misalignment Fix</span>
<span class="pt-mod-card-tagline">Your gun stays put after a knockdown.</span>
</button>

<dialog class="pt-feature-modal" id="mod-nx41802" markdown="1">
<div class="pt-feature-modal-inner" markdown="1">
<button type="button" class="pt-feature-modal-close" data-pt-feature-close aria-label="Close">×</button>
<p class="pt-mod-modal-title">Weapon Misalignment Fix</p>
<div class="pt-mod-tabs" markdown="1">

<section class="pt-mod-tab" data-label="Overview" markdown="1">

<div class="pt-feature-modal-media">
<img class="pt-feature-modal-img" data-src="assets/mod_41802.webp" alt="Weapon Misalignment Fix">
</div>

In the base game a knockdown can leave your gun sitting too low and too close in hip fire until you reload a save. This keeps it where it belongs.

- **Mod page:** [Weapon Misalignment Fix on Nexus Mods](https://www.nexusmods.com/cyberpunk2077/mods/41802), by [dnbnhlp](https://www.nexusmods.com/cyberpunk2077/users/92073158)

<span class="pt-feature-caption">Image by [dnbnhlp](https://www.nexusmods.com/cyberpunk2077/users/92073158), from the mod page.</span>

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
