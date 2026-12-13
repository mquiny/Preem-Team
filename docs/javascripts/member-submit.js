/* ==========================================================================
   Preem Team — the submit form and "your submissions" list on the Community
   page. member.js calls window.ptMemberSubmit once someone is signed in.

   The form is a few numbered steps beside a live preview built from the same
   classes as the real page. Everything is made with DOM methods, so nothing
   typed is ever read as HTML.
   ========================================================================== */
(function () {
  var MAX_IMAGES = 4;
  var SHARP_WIDTH = 1280;
  var ATTRIBUTES = ["Body", "Reflexes", "Technical Ability", "Intelligence", "Cool"];
  var STATUS = {
    pending: "Waiting to be checked",
    published: "On the site",
    hidden: "Hidden by the team",
    rejected: "Not accepted"
  };
  var KINDS = {
    preset: {
      title: "Character preset",
      blurb: "A look: your V and how to recreate them.",
      tab: "Sliders & files",
      nameHint: "e.g. Neon Street Kid",
      summaryHint: "e.g. A tired merc with neon makeup.",
      settingsTitle: "Your character creator settings",
      settingsHint: "Copy the numbers from the character creator. Only add the ones that matter.",
      settings: ["Body", "Voice", "Skin tone", "Skin type", "Hairstyle", "Hair colour", "Eyes", "Eye colour", "Eyebrows", "Nose", "Mouth", "Jaw", "Ears", "Makeup", "Tattoos", "Piercings", "Cyberware"],
      example: [["Skin tone", "3"], ["Hairstyle", "14"], ["Eyes", "7"]]
    },
    build: {
      title: "Build",
      blurb: "How you play: attributes, gear and weapons.",
      tab: "Setup",
      nameHint: "e.g. Silent Netrunner",
      summaryHint: "e.g. Hack from the shadows and never fire a shot.",
      settingsTitle: "",
      settingsHint: "",
      settings: [],
      example: []
    }
  };

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function button(text, onClick, className) {
    var b = el("button", className || "pt-member-btn", text);
    b.type = "button";
    if (onClick) b.addEventListener("click", onClick);
    return b;
  }

  function api(service, path, body) {
    var options = { credentials: "include" };
    if (body) {
      options.method = "POST";
      options.headers = { "Content-Type": "application/json" };
      options.body = JSON.stringify(body);
    }
    return fetch(service + path, options).then(function (res) {
      return res.json().catch(function () { return {}; }).then(function (data) {
        if (!res.ok) throw new Error(data.error || "That didn't work. Try again.");
        return data;
      });
    });
  }

  // Redraws each picture onto a blank canvas and saves it as a fresh JPEG, so
  // huge screenshots shrink and nothing hidden in the file is sent.
  function shrink(file) {
    return createImageBitmap(file).then(function (bitmap) {
      var scale = Math.min(1, 2560 / Math.max(bitmap.width, bitmap.height));
      var canvas = document.createElement("canvas");
      canvas.width = Math.round(bitmap.width * scale);
      canvas.height = Math.round(bitmap.height * scale);
      canvas.getContext("2d").drawImage(bitmap, 0, 0, canvas.width, canvas.height);
      var quality = 0.92;
      var data = canvas.toDataURL("image/jpeg", quality);
      while (data.length > 3900000 && quality > 0.4) {
        quality -= 0.08;
        data = canvas.toDataURL("image/jpeg", quality);
      }
      return { data: data, width: canvas.width, height: canvas.height };
    }, function () {
      throw new Error(file.name + " isn't a picture this browser can read.");
    });
  }

  // With `existing`, the same form changes something already sent.
  function openForm(service, article, done, existing) {
    var dialog = el("dialog", "pt-feature-modal pt-submit");
    var inner = el("div", "pt-feature-modal-inner");
    var form = el("form", "pt-submit-form");
    form.noValidate = true;
    var preview = el("aside", "pt-preview");
    var pictures = [];
    var kind = "preset";
    var tab = 0;
    var dirty = false;

    function leave() {
      if (!dirty || window.confirm("Close and lose what you've typed?")) dialog.close();
    }

    inner.appendChild(button("×", leave, "pt-feature-modal-close"));
    inner.appendChild(el("p", "pt-mod-modal-title", existing ? "Edit your " + existing.kind : "Share a preset or build"));
    var live = existing && (existing.status === "published" || existing.status === "hidden");
    inner.appendChild(el("p", "pt-submit-intro", !existing
      ? "Fill in the steps. The preview shows how your post will look. A team member checks it before it appears."
      : live
        ? "A team member checks your changes before they appear. Until then your post stays as it is."
        : "Make your changes and send it again. A team member checks it before it appears."));

    /* ---- building blocks ---- */
    function showTab(number) {
      if (tab !== number) { tab = number; draw(); }
    }

    function step(number, title, hint, forTab) {
      var box = el("fieldset", "pt-step");
      var legend = el("legend");
      legend.appendChild(el("span", "pt-step-number", String(number)));
      legend.appendChild(el("span", "", title));
      box.appendChild(legend);
      if (hint) box.appendChild(el("p", "pt-step-hint", hint));
      // The preview follows along to the tab being filled in.
      if (forTab !== null) box.addEventListener("focusin", function () { showTab(forTab); });
      form.appendChild(box);
      return box;
    }

    function textField(box, label, max, placeholder, rows, note) {
      var wrap = el("label", "pt-submit-field");
      var head = el("b", "", label);
      var counter = el("span", "pt-count", "0 / " + max);
      head.appendChild(counter);
      wrap.appendChild(head);
      if (note) wrap.appendChild(el("small", "", note));
      var input = el(rows ? "textarea" : "input");
      if (rows) input.rows = rows;
      else input.type = "text";
      input.maxLength = max;
      input.placeholder = placeholder;
      input.addEventListener("input", function () { counter.textContent = input.value.length + " / " + max; });
      wrap.appendChild(input);
      box.appendChild(wrap);
      return input;
    }

    // Two boxes side by side, as many lines as needed.
    function pairList(box, addLabel, first, second, limit) {
      var list = el("div", "pt-pairs");
      var items = [];
      function add(examples, focus) {
        if (items.length >= limit) return;
        var row = el("div", "pt-pair");
        var a = el("input");
        var b = el("input");
        a.type = "text";
        b.type = "text";
        a.maxLength = first.max;
        b.maxLength = second.max;
        a.placeholder = examples ? "e.g. " + examples[0] : first.label;
        b.placeholder = examples ? "e.g. " + examples[1] : second.label;
        a.setAttribute("aria-label", first.label);
        b.setAttribute("aria-label", second.label);
        if (first.suggest) a.setAttribute("list", first.suggest);
        var item = { a: a, b: b };
        var remove = button("×", function () {
          items.splice(items.indexOf(item), 1);
          row.remove();
          draw();
        }, "pt-pair-remove");
        remove.setAttribute("aria-label", "Remove this line");
        row.appendChild(a);
        row.appendChild(b);
        row.appendChild(remove);
        list.appendChild(row);
        items.push(item);
        if (focus) a.focus();
      }
      box.appendChild(list);
      box.appendChild(button(addLabel, function () { add(null, true); }, "pt-member-btn pt-add"));
      return {
        add: add,
        set: function (pairs) {
          items = [];
          list.textContent = "";
          pairs.forEach(function (pair) {
            add(null);
            items[items.length - 1].a.value = pair[0];
            items[items.length - 1].b.value = pair[1];
          });
        },
        clear: function () { items = []; list.textContent = ""; },
        values: function () {
          return items.map(function (i) { return [i.a.value.trim(), i.b.value.trim()]; });
        }
      };
    }

    /* ---- 1: what ---- */
    var first = step(1, "What are you sharing?", "", 0);
    var choices = el("div", "pt-choices");
    var choiceButtons = {};
    Object.keys(KINDS).forEach(function (key) {
      var choice = button("", function () { setKind(key); }, "pt-choice");
      choice.appendChild(el("b", "", KINDS[key].title));
      choice.appendChild(el("small", "", KINDS[key].blurb));
      choiceButtons[key] = choice;
      choices.appendChild(choice);
    });
    first.appendChild(choices);

    /* ---- 2: title ---- */
    var second = step(2, "Name it", "", 0);
    var name = textField(second, "Name", 60, "", 0, "Your Discord name is added in front.");
    var summary = textField(second, "One-line description", 200, "", 0, "Shown on the box, before anyone clicks.");

    /* ---- 3: pictures ---- */
    var third = step(3, "Add pictures", "1 to 4 full-size screenshots. The first one is the main picture.", 0);
    var drop = el("label", "pt-drop");
    drop.appendChild(el("b", "", "Choose screenshots"));
    drop.appendChild(el("small", "", "or drag them onto this box"));
    var files = el("input");
    files.type = "file";
    files.accept = "image/png,image/jpeg,image/webp";
    files.multiple = true;
    drop.appendChild(files);
    var thumbs = el("div", "pt-thumbs");
    var pictureNote = el("p", "pt-submit-message");
    third.appendChild(drop);
    third.appendChild(thumbs);
    third.appendChild(pictureNote);

    function addFiles(chosen) {
      var list = Array.prototype.slice.call(chosen);
      var room = MAX_IMAGES - pictures.length;
      var extra = list.length > room;
      list.slice(0, room).reduce(function (chain, file) {
        return chain.then(function () {
          return shrink(file).then(function (picture) {
            if (pictures.length < MAX_IMAGES) pictures.push(picture);
            dirty = true;
          });
        });
      }, Promise.resolve()).then(function () {
        drawThumbs(extra ? "Only " + MAX_IMAGES + " pictures fit, so the rest were left out." : "");
        draw();
      }).catch(function (error) {
        drawThumbs(error.message);
        draw();
      });
    }

    function drawThumbs(problem) {
      thumbs.textContent = "";
      var small = false;
      pictures.forEach(function (picture, i) {
        var box = el("div", "pt-thumb");
        var img = el("img", "off-glb");
        img.src = picture.data;
        img.alt = "Picture " + (i + 1);
        box.appendChild(img);
        box.appendChild(el("small", "", picture.width ? picture.width + " × " + picture.height : "Already added"));
        if (i === 0) box.appendChild(el("em", "", "Main picture"));
        else box.appendChild(button("Make main", function () {
          pictures.unshift(pictures.splice(i, 1)[0]);
          drawThumbs("");
          draw();
        }, "pt-thumb-btn"));
        box.appendChild(button("Remove", function () {
          pictures.splice(i, 1);
          drawThumbs("");
          draw();
        }, "pt-thumb-btn"));
        thumbs.appendChild(box);
        if (picture.width && picture.width < SHARP_WIDTH && picture.height < SHARP_WIDTH) small = true;
      });
      pictureNote.textContent = problem ||
        (small ? "Some pictures are small, so they will look blurry when enlarged. Full screenshots look much better." : "");
      drop.hidden = pictures.length >= MAX_IMAGES;
    }

    files.addEventListener("change", function () {
      addFiles(files.files);
      files.value = "";
    });
    ["dragenter", "dragover"].forEach(function (type) {
      drop.addEventListener(type, function (e) { e.preventDefault(); drop.classList.add("pt-drop--over"); });
    });
    ["dragleave", "drop"].forEach(function (type) {
      drop.addEventListener(type, function (e) { e.preventDefault(); drop.classList.remove("pt-drop--over"); });
    });
    drop.addEventListener("drop", function (e) { addFiles(e.dataTransfer.files); });

    /* ---- 4: how to copy it ---- */
    var fourth = step(4, "Help others copy it", "", 1);
    // The Appearance Change Unlocker preset file, for character presets.
    var preset = null;
    var presetBox = el("div");
    presetBox.appendChild(el("b", "pt-sub", "Your preset file (optional, but the easiest way to copy your V)"));
    presetBox.appendChild(el("p", "pt-step-hint", "The .acu.preset file saved by Appearance Change Unlocker. Whatever comes before .acu.preset is the name people download it as. If you attach it, the settings below are optional."));
    var presetDrop = el("label", "pt-drop");
    presetDrop.appendChild(el("b", "", "Choose preset file"));
    presetDrop.appendChild(el("small", "", "or drag it onto this box"));
    var presetInput = el("input");
    presetInput.type = "file";
    presetInput.accept = ".preset";
    presetDrop.appendChild(presetInput);
    var presetChosen = el("div", "pt-preset-chosen");
    var presetNote = el("p", "pt-submit-message");
    presetBox.appendChild(presetDrop);
    presetBox.appendChild(presetChosen);
    presetBox.appendChild(presetNote);
    fourth.appendChild(presetBox);

    function presetWords(file) {
      return (file.male ? "Male V" : "Female V") + (file.game ? " \u00b7 made on game " + file.game : "");
    }

    function drawPreset() {
      presetChosen.textContent = "";
      presetDrop.hidden = Boolean(preset);
      if (!preset) return;
      var words = el("span");
      words.appendChild(el("b", "", preset.name));
      words.appendChild(el("small", "", presetWords(preset)));
      presetChosen.appendChild(words);
      presetChosen.appendChild(button("Remove", function () {
        preset = null;
        dirty = true;
        drawPreset();
        draw();
      }, "pt-thumb-btn"));
    }

    // A quick check here; the server checks it properly.
    function addPreset(file) {
      if (!file) return;
      presetNote.textContent = "";
      var problem = function (text) { presetNote.textContent = text; };
      if (!/.\.acu\.preset$/i.test(file.name)) return problem("That file doesn't end in .acu.preset.");
      if (file.size > 1024 * 1024) return problem("The preset file can be 1 MB at most.");
      file.text().then(function (text) {
        var header = /^\uFEFF?\/\/ ACU-PRESET (female|male)\b/.exec(text);
        if (!header) return problem("That doesn't look like an Appearance Change Unlocker preset file.");
        var game = /"game_version"\s*:\s*"([0-9.]{1,10})"/.exec(text);
        preset = { name: file.name, data: text, male: header[1] === "male", game: game ? game[1] : "" };
        dirty = true;
        drawPreset();
        draw();
      });
    }

    presetInput.addEventListener("change", function () {
      addPreset(presetInput.files[0]);
      presetInput.value = "";
    });
    ["dragenter", "dragover"].forEach(function (type) {
      presetDrop.addEventListener(type, function (e) { e.preventDefault(); presetDrop.classList.add("pt-drop--over"); });
    });
    ["dragleave", "drop"].forEach(function (type) {
      presetDrop.addEventListener(type, function (e) { e.preventDefault(); presetDrop.classList.remove("pt-drop--over"); });
    });
    presetDrop.addEventListener("drop", function (e) { addPreset(e.dataTransfer.files[0]); });
    // Character creator settings and mod links: presets only.
    var presetFields = el("div");
    var settingsTitle = el("b", "pt-sub");
    var settingsHint = el("p", "pt-step-hint");
    presetFields.appendChild(settingsTitle);
    presetFields.appendChild(settingsHint);
    var suggestions = el("datalist");
    suggestions.id = "pt-setting-names";
    presetFields.appendChild(suggestions);
    var settings = pairList(presetFields, "+ Add a setting",
      { label: "Setting", max: 40, suggest: suggestions.id }, { label: "Value", max: 60 }, 40);
    presetFields.appendChild(el("b", "pt-sub", "Mods or preset files they need (optional)"));
    presetFields.appendChild(el("p", "pt-step-hint", "Links to Nexus Mods, Discord or preem.team only."));
    var modLinks = pairList(presetFields, "+ Add a link",
      { label: "What it is", max: 80 }, { label: "https://…", max: 300 }, 5);
    fourth.appendChild(presetFields);

    // Attributes, gear and weapons: builds only.
    var buildFields = el("div");
    buildFields.appendChild(el("b", "pt-sub", "Attributes"));
    var attributeGrid = el("div", "pt-attributes");
    var attributes = ATTRIBUTES.map(function (label) {
      var wrap = el("label", "pt-attribute");
      wrap.appendChild(el("span", "", label));
      var input = el("input");
      input.type = "number";
      input.min = 3;
      input.max = 20;
      input.placeholder = "3-20";
      wrap.appendChild(input);
      attributeGrid.appendChild(wrap);
      return { label: label, input: input };
    });
    buildFields.appendChild(attributeGrid);
    function itemList(title, hint, addLabel, example) {
      buildFields.appendChild(el("b", "pt-sub", title));
      buildFields.appendChild(el("p", "pt-step-hint", hint));
      return pairList(buildFields, addLabel,
        { label: example, max: 80 }, { label: "Nexus Mods link, if modded", max: 300 }, 15);
    }
    var gear = itemList("Gear", "Default game gear: just type its name. Modded gear: add its Nexus Mods link too.", "+ Add gear", "e.g. Netrunning suit");
    var weapons = itemList("Weapons", "Default weapons: just type the name. Modded weapons: add the Nexus Mods link too.", "+ Add a weapon", "e.g. Skippy");
    fourth.appendChild(buildFields);

    function attributeRows() {
      return attributes.filter(function (a) { return a.input.value.trim(); })
        .map(function (a) { return [a.label, a.input.value.trim()]; });
    }

    // Lines with nothing in them are dropped.
    function filled(list) {
      return list.values().filter(function (pair) { return pair[0] || pair[1]; });
    }

    var setupText = textField(fourth, "Anything else they need to do (optional)", 3000, "e.g. Put the preset file in this folder, then load it at a mirror.", 3);

    /* ---- 5: extras ---- */
    var fifth = step(5, "Extras (optional)", "", null);
    var about = textField(fifth, "Tell people more", 2000, "The story behind your V, or how the build feels to play.", 4);
    var recommendations = textField(fifth, "Recommendations", 2000, "Outfits, poses, lighting, mods or tips you'd suggest.", 3);
    about.addEventListener("focus", function () { showTab(0); });
    recommendations.addEventListener("focus", function () { showTab(2); });

    var agree = el("input");
    agree.type = "checkbox";
    var agreeWrap = el("label", "pt-submit-agree");
    agreeWrap.appendChild(agree);
    agreeWrap.appendChild(el("span", "", "These are my own screenshots, and I'm happy for them and my Discord name to appear on preem.team once approved."));
    form.appendChild(agreeWrap);
    var message = el("p", "pt-submit-message");
    message.setAttribute("role", "alert");
    var send = el("button", "pt-member-btn pt-submit-send", existing ? "Send changes for checking" : "Send for checking");
    send.type = "submit";
    form.appendChild(message);
    form.appendChild(send);

    function setKind(key) {
      kind = key;
      var info = KINDS[key];
      presetBox.hidden = key !== "preset";
      presetFields.hidden = key !== "preset";
      buildFields.hidden = key !== "build";
      var build = key === "build";
      setupText.parentNode.querySelector("b").firstChild.nodeValue = build
        ? "Anything else you might want to add? (optional)" : "Anything else they need to do (optional)";
      setupText.placeholder = build
        ? "e.g. How do you rotate, who do you prioritise in a fight, what order of quick-hacks do you use?"
        : "e.g. Put the preset file in this folder, then load it at a mirror.";
      Object.keys(choiceButtons).forEach(function (k) {
        choiceButtons[k].classList.toggle("pt-choice--on", k === key);
        choiceButtons[k].setAttribute("aria-pressed", String(k === key));
      });
      name.placeholder = info.nameHint;
      summary.placeholder = info.summaryHint;
      settingsTitle.textContent = info.settingsTitle;
      settingsHint.textContent = info.settingsHint;
      suggestions.textContent = "";
      info.settings.forEach(function (setting) {
        var option = el("option");
        option.value = setting;
        suggestions.appendChild(option);
      });
      // Swap the example lines, unless something has been typed in them.
      var typed = settings.values().some(function (pair) { return pair[0] || pair[1]; });
      if (!typed) {
        settings.clear();
        info.example.forEach(function (pair) { settings.add(pair); });
      }
      draw();
    }

    /* ---- the preview ---- */
    function paragraphs(section, text, placeholder) {
      if (!text.trim()) {
        if (placeholder) section.appendChild(el("p", "pt-preview-empty", placeholder));
        return;
      }
      text.trim().split(/\n\s*\n/).forEach(function (part) {
        section.appendChild(el("p", "pt-preview-text", part));
      });
    }

    function draw() {
      var info = KINDS[kind];
      var title = "Your name - " + (name.value.trim() || "Name of your " + kind);
      preview.textContent = "";
      preview.appendChild(el("b", "pt-preview-label", "Preview"));
      preview.appendChild(el("small", "", "The box on the Community page:"));
      var card = el("div", "pt-mod-card");
      card.appendChild(el("span", "pt-mod-card-name", title));
      card.appendChild(el("span", "pt-mod-card-tagline", summary.value.trim() || "Your one-line description."));
      preview.appendChild(card);

      preview.appendChild(el("small", "", "What opens when someone clicks it:"));
      var popup = el("div", "pt-preview-popup");
      popup.appendChild(el("p", "pt-mod-modal-title", title));
      var bar = el("div", "pt-mod-tabbar");
      popup.appendChild(bar);
      var sections = ["Overview", info.tab, "Recommendations"].map(function (label, i) {
        var active = i === tab;
        bar.appendChild(button(label, function () { tab = i; draw(); },
          "pt-mod-tabbtn" + (active ? " pt-mod-tabbtn--active" : "")));
        var section = el("section", "pt-mod-tab" + (active ? " pt-mod-tab--active" : ""));
        popup.appendChild(section);
        return section;
      });

      var overview = sections[0];
      if (pictures.length) {
        var gallery = el("div", "pt-gallery");
        pictures.forEach(function (picture, i) {
          var shot = button("", null, "pt-shot");
          shot.setAttribute("data-pt-shot", "");
          shot.setAttribute("aria-label", "Enlarge picture " + (i + 1));
          var img = el("img", "off-glb");
          img.src = picture.data;
          img.alt = title;
          shot.appendChild(img);
          gallery.appendChild(shot);
        });
        overview.appendChild(gallery);
        overview.appendChild(el("p", "pt-gallery-hint", "Click a picture to see it full size."));
      } else {
        overview.appendChild(el("div", "pt-preview-nopicture", "Your pictures appear here"));
      }
      paragraphs(overview, about.value, "");

      var how = sections[1];
      var file = kind === "preset" ? preset : null;
      if (file) {
        var download = el("p", "pt-preset");
        download.appendChild(el("strong", "", file.name));
        download.appendChild(el("small", "", presetWords(file) + " \u00b7 needs Appearance Change Unlocker"));
        download.appendChild(el("span", "pt-preset-download", "\u2b07 Download for Vortex"));
        download.appendChild(el("span", "pt-preset-download pt-preset-download--plain", "\u2b07 Preset file only"));
        how.appendChild(download);
      }
      var build = kind === "build";
      if (!build) paragraphs(how, setupText.value, "");
      var rows = build ? attributeRows() : settings.values().filter(function (pair) { return pair[0] && pair[1]; });
      var links = build ? [] : modLinks.values().filter(function (pair) { return pair[1]; });
      if (rows.length) {
        if (build) how.appendChild(el("p", "pt-preview-heading", "Attributes"));
        var table = el("table");
        var body = el("tbody");
        rows.forEach(function (pair) {
          var tr = el("tr");
          tr.appendChild(el("th", "", pair[0]));
          tr.appendChild(el("td", "", pair[1]));
          body.appendChild(tr);
        });
        table.appendChild(body);
        how.appendChild(table);
      }
      if (links.length) {
        var ul = el("ul");
        links.forEach(function (pair) { ul.appendChild(el("li", "pt-preview-link", pair[0] || pair[1])); });
        how.appendChild(ul);
      }
      var listed = 0;
      if (build) {
        [["Gear", gear], ["Weapons", weapons]].forEach(function (group) {
          var pairs = filled(group[1]);
          if (!pairs.length) return;
          listed += pairs.length;
          how.appendChild(el("p", "pt-preview-heading", group[0]));
          var list = el("ul");
          pairs.forEach(function (pair) {
            list.appendChild(el("li", pair[1] ? "pt-preview-link" : "", pair[0] || pair[1]));
          });
          how.appendChild(list);
        });
        paragraphs(how, setupText.value, "");
      }
      if (!file && !rows.length && !links.length && !listed && !setupText.value.trim()) {
        how.appendChild(el("p", "pt-preview-empty", build
          ? "Your attributes, gear and weapons appear here." : "Your settings and links appear here."));
      }
      paragraphs(sections[2], recommendations.value, "Your recommendations appear here.");
      preview.appendChild(popup);
    }

    form.addEventListener("input", function () { dirty = true; draw(); });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      function stop(text, field) {
        message.textContent = text;
        field.focus();
      }
      if (!name.value.trim()) return stop("Step 2: give it a name.", name);
      if (!summary.value.trim()) return stop("Step 2: add the one-line description.", summary);
      if (!pictures.length) return stop("Step 3: add at least one picture.", files);
      var wrong = kind === "build" && attributes.filter(function (a) {
        return !a.input.validity.valid;
      })[0];
      if (wrong) return stop("Step 4: " + wrong.label + " has to be a whole number from 3 to 20.", wrong.input);
      if (!agree.checked) return stop("Tick the box above to say it can be shown on the site.", agree);
      send.disabled = true;
      message.textContent = "Sending…";
      api(service, existing ? "/api/submissions/edit" : "/api/submissions", {
        id: existing ? existing.id : undefined,
        kind: kind,
        name: name.value,
        summary: summary.value,
        about: about.value,
        setupText: setupText.value,
        // Lines left half empty are dropped.
        rows: kind === "build" ? attributeRows() : settings.values().filter(function (pair) { return pair[0] && pair[1]; }),
        links: kind === "build" ? [] : modLinks.values().filter(function (pair) { return pair[1]; }),
        gear: kind === "build" ? filled(gear) : [],
        weapons: kind === "build" ? filled(weapons) : [],
        recommendations: recommendations.value,
        preset: kind !== "preset" || !preset ? null : preset.keep ? { keep: true } : { name: preset.name, data: preset.data },
        images: pictures.map(function (picture) { return picture.keep ? { keep: picture.keep } : picture.data; })
      }).then(function () {
        dialog.close();
        done(existing ? "Changes sent. A team member will check them." : "Sent. A team member will check it before it appears.");
      }).catch(function (error) {
        message.textContent = error.message;
        send.disabled = false;
      });
    });

    var columns = el("div", "pt-submit-columns");
    columns.appendChild(form);
    columns.appendChild(preview);
    inner.appendChild(columns);
    dialog.appendChild(inner);
    // Esc asks first too, so typing isn't lost by accident. The file picker
    // sends its own "cancel" event up through here, which must be ignored.
    dialog.addEventListener("cancel", function (e) {
      if (e.target !== dialog) return;
      e.preventDefault();
      leave();
    });
    dialog.addEventListener("close", function (e) { if (e.target === dialog) dialog.remove(); });
    // Inside the article, so it looks like the rest of the page.
    article.appendChild(dialog);
    dialog.showModal();
    if (!existing) {
      setKind("preset");
      modLinks.add(null);
      gear.add(null);
      weapons.add(null);
      return;
    }
    // Fill in what they sent before. Preset or build can't be swapped.
    first.hidden = true;
    pictures = existing.images.map(function (picture) {
      return {
        keep: picture,
        data: service + "/api/submissions/image?id=" + encodeURIComponent(existing.id) + "&name=" + encodeURIComponent(picture)
      };
    });
    [[name, existing.name], [summary, existing.summary], [setupText, existing.setupText],
      [about, existing.about], [recommendations, existing.recommendations]].forEach(function (pair) {
      pair[0].value = pair[1] || "";
      pair[0].dispatchEvent(new Event("input"));
    });
    if (existing.presetFile) {
      preset = { keep: true, name: existing.presetFile.name, male: existing.presetFile.male, game: existing.presetFile.game };
      drawPreset();
    }
    settings.set(existing.rows);
    attributes.forEach(function (a) {
      existing.rows.forEach(function (row) { if (row[0] === a.label) a.input.value = row[1]; });
    });
    gear.set(existing.gear && existing.gear.length ? existing.gear : [["", ""]]);
    weapons.set(existing.weapons && existing.weapons.length ? existing.weapons : [["", ""]]);
    modLinks.set(existing.links.length ? existing.links : [["", ""]]);
    drawThumbs("");
    setKind(existing.kind);
  }

  window.ptMemberSubmit = function (service, article) {
    var holder = article.querySelector("[data-pt-member-note]");
    if (!holder) return;
    var panel = el("div", "pt-submit-panel");
    panel.setAttribute("data-pt-member-bar", "");
    var notice = el("p", "pt-submit-message");
    var list = el("ul", "pt-submit-list");

    function say(text) { notice.textContent = text; }

    // Sends a request about one of their own, then redraws the list.
    function request(action, item, after) {
      api(service, "/api/submissions/" + action, { id: item.id }).then(function () {
        say(after);
        refresh();
        if (window.ptApplyWithdrawn) window.ptApplyWithdrawn(service);
      }, function (error) { say(error.message); });
    }

    function state(item) {
      var words = STATUS[item.status] || item.status;
      if (item.status === "hidden") words = item.hiddenByMember ? "Hidden by you" : "Hidden by the team";
      if (item.reason) words += ": " + item.reason;
      if (item.unhideRequested) words += " · you asked for it back";
      if (item.editWaiting) words += " · your changes are waiting to be checked";
      if (item.editReason) words += " · your changes weren't accepted: " + item.editReason;
      return words;
    }

    function row(item) {
      var line = el("li");
      var words = el("span");
      words.appendChild(el("b", "", item.name));
      words.appendChild(el("small", "", (item.kind === "build" ? "Build" : "Preset") + " · " + state(item)));
      line.appendChild(words);
      var actions = el("span", "pt-submit-actions");
      actions.appendChild(button("Edit", function () {
        api(service, "/api/submissions/one?id=" + encodeURIComponent(item.id)).then(function (existing) {
          openForm(service, article, function (text) { say(text); refresh(); }, existing);
        }, function (error) { say(error.message); });
      }));
      if (item.status === "published") {
        actions.appendChild(button("Hide", function () {
          if (!window.confirm("Hide “" + item.name + "”?\n\nIt comes off the page straight away. Only the team can put it back.")) return;
          request("hide", item, "Hidden. It's off the page now.");
        }));
      }
      if (item.status === "hidden" && item.hiddenByMember && !item.unhideRequested) {
        actions.appendChild(button("Ask to unhide", function () {
          request("unhide", item, "Asked. A team member will put it back.");
        }));
      }
      actions.appendChild(button("Remove", function () {
        if (!window.confirm("Remove “" + item.name + "” for good?\n\nThis is permanent. It and its pictures cannot be restored.")) return;
        request("remove", item, "Removed.");
      }, "pt-member-btn pt-member-btn--danger"));
      line.appendChild(actions);
      return line;
    }

    function refresh() {
      api(service, "/api/submissions").then(function (data) {
        list.textContent = "";
        data.submissions.forEach(function (item) { list.appendChild(row(item)); });
      }).catch(function (error) { say(error.message); });
    }

    panel.appendChild(button("+ Share a preset or build", function () {
      openForm(service, article, function (text) { notice.textContent = text; refresh(); });
    }, "pt-member-btn pt-submit-open"));
    panel.appendChild(notice);
    panel.appendChild(list);
    holder.after(panel);
    refresh();
  };
})();
