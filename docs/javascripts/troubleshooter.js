/* ==========================================================================
   Preem Team — the question-by-question troubleshooter on /troubleshooting/.
   Everything it can ask or suggest is in NODES below. A node is either a
   question ({ q, hint, a: [[answer, next node]] }), a dead end ({ stop }) or a
   probable cause
   ({ cause, why, steps, links, then }), where `then` is what to try if that
   didn't fix it (the "ask" node when left out). Links are relative to
   /troubleshooting/. Answers are kept while the tab is open, so following a
   guide and coming back doesn't start again.
   ========================================================================== */
(function () {
  var DISCORD = "https://discord.gg/QvYzYZFmnE";

  var NODES = {
    platform: {
      q: "Where did you get the game?",
      hint: "Staff will need this if you end up asking for help.",
      a: [["Steam", "version"], ["GOG", "version"], ["Epic Games", "version"], ["Somewhere else", "pirated"]]
    },
    // A dead end on purpose: nothing leads on from here but Back.
    pirated: {
      stop: "We won't be providing support",
      why: "Steam, GOG and Epic Games are where to get Cyberpunk 2077 on PC. A copy from anywhere else is a pirated copy, and we don't support modding one.",
      next: "Buy a legitimate copy from one of these, and we'll be happy to help:",
      links: [
        ["GOG", "https://www.gog.com/en/game/cyberpunk_2077"],
        ["Steam", "https://store.steampowered.com/app/1091500/Cyberpunk_2077/"],
        ["Epic Games", "https://store.epicgames.com/en-US/p/cyberpunk-2077"]
      ]
    },
    version: {
      q: "Is your game up to date?",
      live: "Is your game on version {game}?",
      hint: 'Up to date means the same version as the current Preem Edition card in the <a href="../changelog/">Changelog</a>. Don\'t update past it, even if a newer patch is out.',
      liveHint: '<b>Stay on {game}.</b> If Steam, GOG or Epic has a newer patch, don\'t update to it until the <a href="../changelog/">Changelog</a> lists it.',
      a: [["Yes", "revision"], ["No", "updateGame"]]
    },
    updateGame: {
      q: "Update your game to match the Changelog",
      live: "Update your game to version {game}",
      hint: "Use Steam, GOG or Epic to update, but no further than the Changelog shows. Already newer? Roll it back instead.",
      liveHint: "Use Steam, GOG or Epic to update, but no further than <b>{game}</b>. Already newer than {game}? Roll it back instead.",
      links: [["Changelog", "../changelog/"], ["How to Downgrade", "../guides/downgrading/"]],
      a: [["Done", "revision"], ["I can't", "pirated"]]
    },
    revision: {
      q: "Are you on the latest revision?",
      live: "Are you on revision {revision}?",
      hint: "Vortex shows which revision of Preem Edition you have installed. The newest one is listed on Nexus Mods and at the top of this site.",
      a: [["Yes", "dlc"], ["No", "updateCollection"]]
    },
    updateCollection: {
      q: "Update the collection to the latest revision",
      hint: "Many problems are already fixed in the newest one.",
      links: [["Updating guide", "../installation/updating_cpe_collection/"]],
      a: [["Done", "dlc"]]
    },
    dlc: {
      q: "Do you own the Phantom Liberty DLC?",
      a: [["Yes", "problem"], ["No", "noDlc"]]
    },
    noDlc: {
      q: "Remove Mr. Blue Eyes and Akira Bodyguard",
      hint: "No Phantom Liberty? Why would you want to miss out on such an awesome DLC, choom? Without it this mod crashes the game on boot, so until you come to your senses, remove it in Vortex.",
      links: [["Mr. Blue Eyes and Akira Bodyguard", "https://www.nexusmods.com/cyberpunk2077/mods/22696"]],
      a: [["Done", "problem"]]
    },
    problem: {
      q: "What's going wrong?",
      a: [
        ["The game crashes or won't start", "crash"],
        ["My save won't load", "save"],
        ["Vortex is showing errors", "vortex"],
        ["It performs badly or stutters", "performance"],
        ["Something else", "other"]
      ]
    },

    crash: {
      q: "When does it crash?",
      a: [
        ["Before the black screen", "restart"],
        ["Before the Continue screen", "bisect"],
        ["In or after the character creator", "creator"],
        ["Randomly while playing", "crashReporter"],
        ["At the same point every time", "crashReporter"]
      ]
    },

    save: {
      q: "What has this save been used with?",
      a: [
        ["Mods or collections other than Preem Edition", "oldSave"],
        ["Only Preem Edition", "novaCity"]
      ]
    },

    other: {
      q: "What's it to do with?",
      a: [
        ["Something in the game is broken or looks wrong", "broken"],
        ["The CET menu or a keybind", "cet"],
        ["A different error or crash", "otherError"]
      ]
    },

    otherError: {
      q: "Which of these fits?",
      a: [
        ["It says Redscript compilation failed", "redscript"],
        ["It says I'm out of memory", "pagefile"],
        ["It started after a collection update", "afterUpdate"],
        ["A save stopped loading after a collection update", "removedMods"],
        ["It crashes during “Never Fade Away”", "neverFadeAway"]
      ]
    },

    /* ---------- Something not working ---------- */
    broken: {
      q: "What's the problem with?",
      a: [
        ["V's body or clothing looks wrong", "body"],
        ["It's too dark, or the flashlight and night vision", "dark"],
        ["I can see through V when looking down", "lookDown"],
        ["I can't find a mod's settings", "modMenus"],
        ["CET shows “Failed to load module”", "moduleFail"],
        ["A Dark Future debuff or survival effect", "darkFuture"],
        ["Something else", "bisect"]
      ]
    },

    performance: {
      q: "When did it start?",
      a: [
        ["The first time I played after installing", "shaders"],
        ["After a graphics driver update", "driver"],
        ["After adding my own mods or presets", "ownMods"],
        ["It's always been like this, or I'm not sure", "slow"]
      ]
    },

    vortex: {
      q: "What is Vortex showing?",
      a: [
        ["Collection incomplete, or unfulfilled mod dependencies", "incomplete"],
        ["External Changes", "externalChanges"],
        ["Something else", "vortexOther"]
      ]
    },

    vortexOther: {
      q: "Which of these fits?",
      a: [
        ["“Mod Installed But May Need Manual Adjustment”", "manualPopup"],
        ["Mods fail to install, or files go missing", "antivirus"],
        ["There's no “Hardlink Deployment” option", "hardlink"],
        ["The game has no mods after installing", "noMods"]
      ]
    },

    cet: {
      q: "What's happening with CET?",
      a: [
        ["The menu won't open", "cetOpen"],
        ["I've forgotten the key I set", "cetKey"],
        ["It shows “Failed to load module”", "moduleFail"]
      ]
    },

    /* ---------- Probable causes ---------- */
    restart: {
      cause: "Flatline after changing game files",
      why: "It sounds too simple, but most of these are fixed by restarting Windows.",
      steps: ["Restart your PC (a full restart, not sleep).", "Launch the game through Vortex's <b>Play</b> button."],
      then: "crashReporter"
    },
    afterUpdate: {
      cause: "Left-over mods from the last revision",
      why: "Old files left behind by an update are behind most problems that appear straight after one.",
      steps: ["Restart your PC and try once more.", "If it still fails, do a clean install."],
      links: [["Clean Install", "../guides/clean_install/"], ["Updating guide", "../installation/updating_cpe_collection/"]]
    },
    redscript: {
      cause: "Outdated mod versions are still active",
      why: "Usually from not choosing “remove mods” when updating, or installing something outside Vortex.",
      steps: ["Do a clean install, then install the latest revision."],
      links: [["Clean Install", "../guides/clean_install/"]]
    },
    ownMods: {
      cause: "One of your own mods clashes with the collection",
      why: "Preem Edition already changes a lot, including AI, damage, difficulty, survival and camera.",
      steps: [
        "Switch back to your untouched Preem Edition profile and see if the problem goes.",
        "If it does, add your mods back one at a time to find the one."
      ],
      links: [["Adding Personal Mods", "../guides/adding_personal_mods/"]],
      then: "bisect"
    },
    driver: {
      cause: "The graphics driver",
      why: "New Nvidia and AMD drivers sometimes bring crashes or poor performance.",
      steps: ["Roll back to the driver you had before.", "Restart your PC and test again."]
    },
    crashReporter: {
      cause: "Find out what is crashing",
      why: "Advanced Crash Reporter tells you more about what went wrong.",
      steps: [
        "Install Advanced Crash Reporter. In Vortex, right-click the mod and choose <b>unpack as-is</b>.",
        "Make the crash happen again and read what it reports."
      ],
      links: [["Advanced Crash Reporter", "https://www.nexusmods.com/cyberpunk2077/mods/34403"]],
      then: "bisect"
    },
    oldSave: {
      cause: "The save needs a mod you no longer have",
      why: "Some mods make a save depend on them, such as <b>New Game Plus - Natives</b> and <b>New Lifepath Intro - Fresh Start</b>.",
      steps: [
        "Turn the mods you used before back on, then load the save.",
        "Or start a new save. Preem Edition itself doesn't need one."
      ],
      links: [
        ["New Game Plus - Natives", "https://www.nexusmods.com/cyberpunk2077/mods/15043"],
        ["New Lifepath Intro - Fresh Start", "https://www.nexusmods.com/cyberpunk2077/mods/18223"]
      ]
    },
    removedMods: {
      cause: "A mod your save used was removed",
      why: "Removed outfit or weapon mods can crash a save that was using them.",
      steps: [
        "Check the Changelog for removed mods you were using.",
        "Try an older save from before you picked up those items."
      ],
      links: [["Changelog", "../changelog/"]]
    },
    novaCity: {
      cause: "Nova City 2 is missing",
      why: "Saves made with Nova City 2's weather won't load without it. This is rare, but it can happen if the mod has been removed.",
      steps: [
        "In Vortex, check <b>Nova City 2</b> is installed and enabled.",
        "Removing it on purpose? Install <b>Nova City Uninstall</b> in its place, keep RED4ext, and load the save once."
      ],
      links: [["Removing Nova City", "../installation/#removing-nova-city"]]
    },
    creator: {
      cause: "Phantom Liberty, or a mod",
      why: "Without the Phantom Liberty DLC, one of the collection's mods crashes the game.",
      steps: [
        "Don't own Phantom Liberty? Remove <b>Mr. Blue Eyes and Akira Bodyguard</b> in Vortex.",
        "Own it? Bisect to find the mod."
      ],
      links: [["Mr. Blue Eyes and Akira Bodyguard", "https://www.nexusmods.com/cyberpunk2077/mods/22696"]],
      then: "bisect"
    },
    neverFadeAway: {
      cause: "A bug in the base game",
      why: "Dying in a gunfight during this quest can make the game crash when you load the save.",
      steps: [
        "Load a save from before you dive into the net with Maman Brigitte.",
        "Set the difficulty to <b>Easy</b> just before the dive, and try not to die.",
        "Turn it back up when you're back at the Voodoo Boys hideout."
      ],
      links: [["Known Issues", "known_issues/"]]
    },
    pagefile: {
      show: [
        ["../installation/assets/pagefile-1-search.png", "Search for View advanced system settings"],
        ["../installation/assets/pagefile-2-performance.png", "Advanced tab, then the Performance Settings button"],
        ["../installation/assets/pagefile-3-virtual-memory.png", "Advanced tab, then the Virtual memory Change button"],
        ["../installation/assets/pagefile-4-drive.png", "Untick automatic management and pick your game drive"]
      ],
      cause: "The Windows page file is too small",
      why: "The game needs room to grow when memory spikes.",
      steps: [
        "Set the page file to <b>System managed size</b> on the drive the game is on, ideally an SSD.",
        "Keep at least 20 to 30 GB free on that drive, then restart your PC."
      ],
      links: [["Page file steps", "../installation/#prerequisites"]]
    },

    body: {
      show: [
        ["../guides/assets/disable_old_body_mods.png", "Disabling a body-specific appearance mod in Vortex"],
        ["../guides/assets/disable_body_rig.png", "Disabling Tasty Body Rig in Vortex"]
      ],
      cause: "Breast size setting, or a second body mod",
      why: "The collection's body mod only shows properly with one setting, and a second body mod competes with it.",
      steps: [
        "In character creation, set breast size to <b>Large</b>.",
        "If you added your own body mod, follow the guide so the included one is disabled."
      ],
      links: [["Changing Your Body Mod", "../guides/changing_body_mod/"]]
    },
    dark: {
      cause: "Keys, cyberware or shadow settings",
      why: "Flashlight: <b>Ctrl+F</b>. Blinding flashlight: <b>Ctrl+Shift+F</b>. Night vision: <b>P</b>.",
      steps: [
        "Night vision needs optics cyberware that has it, such as Kiroshi.",
        "Still too dark? In CET, open <b>Nova Optics</b>, tick Override under Exposure Overrides, and raise Shadow boost a little."
      ],
      links: [["Dark scenes", "../installation/post_install/#flashlight_night_vision"]]
    },
    lookDown: {
      show: [
        ["../installation/assets/shift_depth.png", "Depth offset at maximum pitch, in the SHIFT Immersive Camera options"]
      ],
      cause: "The first person camera needs tuning",
      why: "Everyone's setup is different, so this one is yours to adjust.",
      steps: ["In CET, open the <b>SHIFT</b> menu, go to <b>Immersive Camera</b> and adjust <b>Depth offset at maximum pitch</b>."]
    },
    modMenus: {
      show: [
        ["../guides/assets/main_menu_mods.png", "Mods options on the main menu"],
        ["../guides/assets/mod_menu.png", "The Mods menu"],
        ["../guides/assets/mod_settings_menu.png", "The Mod Settings menu"]
      ],
      cause: "Settings live in a few places",
      why: "Not every mod has settings, and Preem Config updates overwrite ones you changed.",
      steps: [
        "Look under <b>Mods</b> and <b>Mod Settings</b> in the main menu, and in the CET menu.",
        "Check the mod's Nexus page for a config file."
      ],
      links: [["Post Install", "../installation/post_install/"]]
    },
    moduleFail: {
      cause: "A mod doesn't match your CET version, or is missing something",
      why: "",
      steps: [
        "Make sure your game and collection are the versions in the Changelog.",
        "Check the mod is still part of the collection.",
        "Reinstall that one mod in Vortex."
      ],
      links: [["Changelog", "../changelog/"]]
    },
    darkFuture: {
      cause: "Probably how Dark Future is meant to work",
      why: "Dark Future adds needs and debuffs on purpose.",
      steps: ["Look the effect up on the Dark Future wiki to see how to clear it."],
      links: [["Dark Future wiki", "https://wiki.darkfuture2077.com/"]]
    },

    shaders: {
      cause: "The shader cache is still building",
      why: "The first session often stutters.",
      steps: ["Let the game run in one busy area for a few minutes.", "Restart the game and test again."],
      then: "slow"
    },
    slow: {
      show: [
        ["../installation/assets/pagefile-1-search.png", "Search for View advanced system settings"],
        ["../installation/assets/pagefile-2-performance.png", "Advanced tab, then the Performance Settings button"],
        ["../installation/assets/pagefile-3-virtual-memory.png", "Advanced tab, then the Virtual memory Change button"],
        ["../installation/assets/pagefile-4-drive.png", "Untick automatic management and pick your game drive"]
      ],
      cause: "The visual mods are heavy for your PC",
      why: "The full visual setup is aimed at mid to high-end hardware.",
      steps: [
        "If you use ReShade, press <b>Home</b> and switch off the heaviest effects.",
        "Check your page file is set to <b>System managed size</b> and the game is on an SSD."
      ],
      links: [["ReShade guide", "../guides/reshade/"], ["Page file steps", "../installation/#prerequisites"]]
    },

    manualPopup: {
      show: [
        ["../installation/assets/manual_adjustment.png", "The Mod Installed But May Need Manual Adjustment popup"]
      ],
      cause: "Nothing is wrong",
      why: "Some mods come with several variants, and Vortex is just telling you.",
      steps: ["Press <b>Understood!</b> and carry on."],
      links: [["Popups you might see", "../installation/#popups-you-might-see-during-install"]]
    },
    incomplete: {
      show: [["assets/vortex_collection_incomplete.png", "The Collection incomplete and unfulfilled dependencies messages"]],
      cause: "Nothing is wrong if you've disabled mods",
      why: "Vortex says this when mods that are part of the collection are turned off. It's normal.",
      steps: [
        "Disabled some mods on purpose? You can ignore the message.",
        "Haven't disabled any? Press <b>Resume</b> to finish installing."
      ]
    },
    externalChanges: {
      show: [["assets/vortex_external_changes.webp", "External Changes listing only the Preem Config mod"]],
      cause: "Files changed outside Vortex",
      why: "It depends on what's in the list.",
      steps: [
        "Only the <b>PE Config Mod</b>? That's normal. Choose <b>Use newer file</b> and press <b>Confirm</b>.",
        "A big list? The game folder has been changed outside Vortex, so you'll need to do a clean install."
      ],
      links: [["Clean Install", "../guides/clean_install/"]]
    },
    antivirus: {
      cause: "Your anti-virus is blocking mod files",
      why: "Some anti-virus software wrongly flags mods.",
      steps: [
        "Turn it off while you install, and back on as soon as it's finished.",
        "If files still disappear, add exclusions for your Cyberpunk 2077, Vortex downloads and staging folders.",
        "Reinstall the mods that failed."
      ],
      links: [["Installation", "../installation/"]]
    },
    hardlink: {
      show: [
        ["../installation/assets/staging.png", "Setting the staging folder in Vortex"]
      ],
      cause: "The staging folder is on the wrong drive",
      why: "",
      steps: ["Put the Vortex staging folder on the <b>same drive</b> as the game, but not inside the game's folder."],
      links: [["Installation", "../installation/"]]
    },
    noMods: {
      cause: "The game was started without the collection deployed",
      why: "",
      steps: [
        "In Vortex, check the Preem Edition profile is the active one.",
        "Launch with Vortex's <b>Play</b> button, not Steam, GOG or Epic.",
        "Leave <b>Enable mods</b> unticked in the REDlauncher. That is for REDmod, which isn't needed."
      ],
      links: [["Verify your install", "../installation/#step-5-verify-installation"]]
    },

    cetOpen: {
      show: [
        ["../guides/assets/cetsetbind.png", "The CET keybind prompt"]
      ],
      cause: "The key isn't the one you expect",
      why: "",
      steps: [
        "Press the key you chose when the game first asked, or <b>`</b> (backtick).",
        "If it still won't open, delete <code>bindings.json</code> in <code>Cyberpunk 2077\\bin\\x64\\plugins\\cyber_engine_tweaks</code> and set a new key on the next launch."
      ],
      links: [["CET Setup", "../guides/cet_setup/#opening-the-console"]]
    },
    cetKey: {
      cause: "The key can be reset",
      why: "",
      steps: [
        "Open <code>Cyberpunk 2077\\bin\\x64\\plugins\\cyber_engine_tweaks</code>.",
        "Never set other keybinds in CET? Delete <code>bindings.json</code>.",
        "Want to keep your others? Open <code>bindings.json</code> and set the value after <code>\"overlay_key\":</code> to <code>0</code>."
      ],
      links: [["Set CET keybinds", "../installation/post_install/#set_cet_binds"]]
    },

    bisect: {
      cause: "Narrow it down to one mod",
      why: "Bisecting turns mods on in groups until the problem comes back.",
      steps: ["Follow the guide. Note which mod it ends on."],
      links: [["How to Bisect", "../guides/how_to_bisect/"]]
    },
    ask: { ask: true }
  };

  var KEY = "pt-fix";

  function el(tag, className, html) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (html !== undefined) node.innerHTML = html;
    return node;
  }

  function button(text, onClick, className) {
    var b = el("button", className || "pt-fix-answer");
    b.type = "button";
    b.textContent = text;
    b.addEventListener("click", onClick);
    return b;
  }

  // The current game version and revision, as the bar under the header shows
  // them (javascripts/header-stats.js reads the Changelog and Nexus Mods).
  function stat(name) {
    var box = document.querySelector('.pt-header-stats [data-pt-stat="' + name + '"] b');
    var value = box ? box.textContent.trim() : "";
    return /^\d[\d.]*$/.test(value) ? value : "";
  }

  // Wording with today's numbers in it, or the plain wording until they have
  // arrived (or if they can't be fetched).
  function fill(live, plain) {
    if (!live) return plain;
    var known = true;
    var text = live.replace(/\{(\w+)\}/g, function (_, name) {
      var value = stat(name);
      if (!value) known = false;
      return value;
    });
    return known ? text : plain;
  }

  function question(node) {
    return fill(node.live, node.q);
  }

  // Each step back through the questions: { from: node, answer: text, to: node }.
  function load() {
    try {
      var path = JSON.parse(window.sessionStorage.getItem(KEY) || "[]");
      var good = path.every(function (s, i) {
        return NODES[s.to] && s.from === (i ? path[i - 1].to : "platform");
      });
      return good ? path : [];
    } catch (e) {
      return [];
    }
  }

  function save(path) {
    try {
      window.sessionStorage.setItem(KEY, JSON.stringify(path));
    } catch (e) { /* private browsing: it just won't be remembered */ }
  }

  // What to paste into Discord.
  function report(path) {
    var lines = ["**Troubleshooter answers**"];
    path.forEach(function (step) {
      var node = NODES[step.from];
      if (node.q) lines.push("- " + question(node) + " " + step.answer);
      else lines.push("- Tried: " + node.cause);
    });
    lines.push("", "Game version: ", "Collection revision: ", "Steps to reproduce: ", "Own mods added: ", "New or existing save: ", "CPU / GPU / RAM: ");
    return lines.join("\n");
  }

  // The guides' "Show me" drop down. Pictures are only fetched once it's opened.
  function showMe(pictures) {
    var box = el("details", "example");
    box.append(el("summary", "", "📷 Show me"));
    pictures.forEach(function (picture) {
      var img = el("img");
      img.loading = "lazy";
      img.src = picture[0];
      img.alt = picture[1];
      var figure = el("figure");
      var full = el("a");
      full.href = picture[0];
      full.target = "_blank";
      full.append(img);
      figure.append(full, el("figcaption", "", picture[1] + " (click to enlarge)"));
      box.append(figure);
    });
    return box;
  }

  function linkRow(list) {
    var row = el("div", "pt-fix-links");
    list.forEach(function (l) {
      var a = el("a");
      a.href = l[1];
      a.textContent = l[0];
      if (/^https:/.test(l[1])) {
        a.target = "_blank";
        a.rel = "noopener";
      }
      row.append(a);
    });
    return row;
  }

  function start(root) {
    var path = load();
    var solved = false;

    function go(from, answer, to) {
      path.push({ from: from, answer: answer, to: to });
      draw(true);
    }

    function draw(moved) {
      save(path);
      var id = path.length ? path[path.length - 1].to : "platform";
      var node = NODES[id];
      var card = el("section", "pt-fix-card");
      var title = el("h2", "pt-fix-title");
      title.tabIndex = -1;

      if (solved) {
        title.textContent = "Preem. Glad that's sorted.";
        card.append(title, el("p", "", "Enjoy Night City, choom."));
      } else if (node.q) {
        title.textContent = question(node);
        card.append(title);
        if (node.hint) card.append(el("p", "pt-fix-hint", fill(node.liveHint, node.hint)));
        var answers = el("div", "pt-fix-answers");
        node.a.forEach(function (a) {
          answers.append(button(a[0], function () { go(id, a[0], a[1]); }));
        });
        if (node.links) card.append(linkRow(node.links));
        card.append(answers);
      } else if (node.stop) {
        title.textContent = node.stop;
        card.append(title, el("p", "pt-fix-hint", node.why), el("p", "pt-fix-hint", node.next), linkRow(node.links));
      } else if (node.ask) {
        title.textContent = "Ask us in Discord";
        var text = el("textarea", "pt-fix-report");
        text.rows = 12;
        text.value = report(path);
        text.setAttribute("aria-label", "Your report, ready to paste into Discord");
        var copy = button("Copy", function () {
          text.select();
          navigator.clipboard.writeText(text.value).then(function () { copy.textContent = "Copied"; });
        }, "pt-fix-yes");
        var open = el("a", "pt-fix-no", "Open Discord");
        open.href = DISCORD;
        open.target = "_blank";
        open.rel = "noopener";
        var row = el("div", "pt-fix-row");
        row.append(copy, open);
        card.append(title, el("p", "", "Fill in the blanks, copy it and post it with any screenshots."), text, row);
      } else {
        title.textContent = node.cause;
        card.append(el("p", "pt-fix-label", "Probable cause"), title);
        if (node.why) card.append(el("p", "", node.why));
        var steps = el("ol");
        node.steps.forEach(function (s) { steps.append(el("li", "", s)); });
        card.append(steps);
        if (node.show) card.append(showMe(node.show));
        if (node.links) card.append(linkRow(node.links));
        var fixed = el("div", "pt-fix-row");
        fixed.append(
          el("span", "", "Did that fix it?"),
          button("Yes", function () { solved = true; draw(true); }, "pt-fix-yes"),
          button("No", function () { go(id, "No", node.then || "ask"); }, "pt-fix-no")
        );
        card.append(fixed);
      }

      var nav = el("div", "pt-fix-nav");
      if (path.length) {
        card.prepend(button("← Back", function () {
          if (solved) solved = false;
          else path.pop();
          draw(true);
        }, "pt-fix-back"));
        nav.append(button("Start again", function () { solved = false; path = []; draw(true); }, "pt-fix-link"));
      }
      root.replaceChildren(card, nav);
      // Keeps keyboard and screen reader users with the new question.
      if (moved) title.focus({ preventScroll: false });
    }

    draw(false);

    // The numbers can arrive after the question is already showing.
    var bar = document.querySelector(".pt-header-stats");
    if (!bar) return;
    var watcher = new MutationObserver(function () {
      if (!root.isConnected) return watcher.disconnect();
      var node = NODES[path.length ? path[path.length - 1].to : "platform"];
      var title = root.querySelector(".pt-fix-title");
      if (solved || !title) return;
      if (node.live) title.textContent = question(node);
      var hint = root.querySelector(".pt-fix-hint");
      if (node.liveHint && hint) hint.innerHTML = fill(node.liveHint, node.hint);
    });
    watcher.observe(bar, { childList: true, characterData: true, subtree: true });
  }

  // Open entries from the Known Issues page, which the Discord bot keeps current.
  function showKnownIssues(box) {
    fetch("known_issues/")
      .then(function (res) { return res.ok ? res.text() : ""; })
      .then(function (html) {
        var found = new DOMParser().parseFromString(html, "text/html").querySelectorAll("article details.warning > summary");
        if (!found.length) return;
        var list = el("ul");
        found.forEach(function (summary) {
          var a = el("a");
          a.href = "known_issues/";
          a.textContent = summary.textContent.trim();
          var li = el("li");
          li.append(a);
          list.append(li);
        });
        box.replaceChildren(el("p", "pt-fix-label", "Known issues right now"), list);
        box.hidden = false;
      })
      .catch(function () { /* the questions work without it */ });
  }

  function init() {
    var root = document.querySelector("[data-pt-fix]");
    if (!root || root.dataset.ready) return;
    root.dataset.ready = "true";
    start(root);
    var known = document.querySelector("[data-pt-fix-known]");
    if (known) showKnownIssues(known);
  }

  if (typeof document$ !== "undefined") {
    document$.subscribe(init);
  } else {
    document.addEventListener("DOMContentLoaded", init);
  }
})();
