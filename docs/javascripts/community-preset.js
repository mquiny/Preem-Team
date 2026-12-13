/* ==========================================================================
   Preem Team — "Download for Vortex" on a shared character preset.

   Vortex only takes one-click downloads from Nexus Mods, so this packs the
   preset file into a .zip laid out like the game folder, in the browser.
   Dropped into Vortex, it goes to Appearance Change Unlocker's folder.
   ========================================================================== */
(function () {
  var FOLDER = "bin/x64/plugins/cyber_engine_tweaks/mods/AppearanceChangeUnlocker/character-presets/";

  var TABLE = [];
  for (var n = 0; n < 256; n++) {
    var c = n;
    for (var k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    TABLE[n] = c >>> 0;
  }

  function crc32(bytes) {
    var c = 0xffffffff;
    for (var i = 0; i < bytes.length; i++) c = TABLE[(c ^ bytes[i]) & 255] ^ (c >>> 8);
    return (c ^ 0xffffffff) >>> 0;
  }

  // Little-endian numbers: [value, size in bytes] pairs.
  function pack(fields) {
    var out = [];
    fields.forEach(function (field) {
      for (var i = 0; i < field[1]; i++) out.push((field[0] >>> (8 * i)) & 255);
    });
    return new Uint8Array(out);
  }

  // A .zip holding one file, stored as it is.
  function zip(path, bytes) {
    var name = new TextEncoder().encode(path);
    var crc = crc32(bytes);
    var date = 0x21; // 1 January 1980: the date doesn't matter here.
    // version, UTF-8 names, stored, time, date, checksum, sizes, name length, extra
    var shared = [[20, 2], [0x800, 2], [0, 2], [0, 2], [date, 2], [crc, 4],
      [bytes.length, 4], [bytes.length, 4], [name.length, 2], [0, 2]];
    var local = pack([[0x04034b50, 4]].concat(shared));
    var central = pack([[0x02014b50, 4], [20, 2]].concat(shared, [[0, 2], [0, 2], [0, 2], [0, 4], [0, 4]]));
    var end = pack([[0x06054b50, 4], [0, 2], [0, 2], [1, 2], [1, 2],
      [central.length + name.length, 4], [local.length + name.length + bytes.length, 4], [0, 2]]);
    return new Blob([local, name, bytes, central, name, end], { type: "application/zip" });
  }

  document.addEventListener("click", function (e) {
    var button = e.target.closest && e.target.closest("[data-pt-preset-zip]");
    if (!button) return;
    var name = button.getAttribute("data-name");
    var gender = button.getAttribute("data-gender") === "male" ? "male" : "female";
    button.disabled = true;
    fetch(new URL(button.getAttribute("data-file"), document.baseURI))
      .then(function (res) {
        if (!res.ok) throw new Error("missing");
        return res.arrayBuffer();
      })
      .then(function (data) {
        var link = document.createElement("a");
        link.href = URL.createObjectURL(zip(FOLDER + gender + "/" + name, new Uint8Array(data)));
        link.download = name.replace(/\.acu\.preset$/i, "") + " - ACU preset.zip";
        document.body.appendChild(link);
        link.click();
        link.remove();
        setTimeout(function () { URL.revokeObjectURL(link.href); }, 10000);
      })
      .catch(function () { window.alert("That file couldn't be downloaded. Try again in a minute."); })
      .then(function () { button.disabled = false; });
  });
})();
