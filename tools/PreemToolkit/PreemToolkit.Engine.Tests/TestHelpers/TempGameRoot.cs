namespace PreemToolkit.Engine.Tests.TestHelpers;

/// <summary>
/// Builds a throwaway directory tree shaped like a real Cyberpunk install
/// and deletes it on dispose, so tests never touch a real game folder or
/// leave junk behind.
/// </summary>
internal sealed class TempGameRoot : IDisposable
{
    public string Root { get; } = Directory.CreateTempSubdirectory("preemtoolkit_test_").FullName;

    public void CreateArchive(string fileName)
    {
        var dir = Path.Combine(Root, "archive", "pc", "mod");
        Directory.CreateDirectory(dir);
        File.WriteAllText(Path.Combine(dir, fileName), "");
    }

    public void CreateRedscriptFolder(string folderName)
    {
        var dir = Path.Combine(Root, "r6", "scripts", folderName);
        Directory.CreateDirectory(dir);
    }

    public void WriteRedscriptLog(params string[] lines)
    {
        WriteFile(Path.Combine("r6", "logs", "redscript_rCURRENT.log"), lines);
    }

    public void WriteFile(string relativePath, params string[] lines)
    {
        var fullPath = Path.Combine(Root, relativePath);
        Directory.CreateDirectory(Path.GetDirectoryName(fullPath)!);
        File.WriteAllLines(fullPath, lines);
    }

    public string CreateFakeCache()
    {
        var cacheDir = Path.Combine(Root, "r6", "cache");
        Directory.CreateDirectory(Path.Combine(cacheDir, "modded"));
        File.WriteAllText(Path.Combine(cacheDir, "final.redscripts"), "fake vanilla cache");
        File.WriteAllText(Path.Combine(cacheDir, "modded", "final.redscripts"), "fake modded cache");
        return cacheDir;
    }

    /// <summary>
    /// Builds a directory tree shaped like a real Cyberpunk 2077 install --
    /// both the mod-territory folders a full nuke should remove AND the
    /// protected vanilla folders it must never touch, mirroring the exact
    /// structure confirmed against a real install (see FullNukeTargets'
    /// own doc comment for how each entry was verified). Used to prove
    /// FullNuke's allowlist can't be tricked into sweeping up something
    /// it shouldn't, not just that it finds what it should.
    /// </summary>
    public void CreateRealisticInstall()
    {
        // Install sanity-check anchors.
        WriteFile(Path.Combine("bin", "x64", "Cyberpunk2077.exe"), "fake exe");
        Directory.CreateDirectory(Path.Combine(Root, "archive", "pc", "content"));
        WriteFile(Path.Combine("archive", "pc", "content", "basegame_1_engine.archive"), "vanilla");

        // Protected: DLC + other vanilla bin/x64 DLLs + official REDmod tool + real settings.
        WriteFile(Path.Combine("archive", "pc", "ep1", "ep1_1_engine.archive"), "dlc");
        WriteFile(Path.Combine("bin", "x64", "PhysX3_x64.dll"), "real engine dll");
        WriteFile(Path.Combine("bin", "x64", "dbghelp.dll"), "real engine dll");
        WriteFile(Path.Combine("tools", "redmod", "metadata.json"), "official tool");
        WriteFile(Path.Combine("r6", "config", "settings", "options.json"), "real user graphics/audio settings");
        WriteFile(Path.Combine("r6", "config", "inputUserMappings.xml"), "real user keybinds");

        // Removal targets: one representative file/folder per FullNukeTargets entry.
        WriteFile(Path.Combine("archive", "pc", "mod", "SomeMod.archive"), "mod archive");
        WriteFile(Path.Combine("r6", "scripts", "SomeMod", "script.reds"), "mod script");
        WriteFile(Path.Combine("r6", "tweaks", "SomeMod.yaml"), "mod tweak");
        CreateFakeCache();
        WriteFile(Path.Combine("r6", "config", "cybercmd", "scc.toml"), "compiler tooling config");
        WriteFile(Path.Combine("r6", "config", "redsUserHints", "SomeMod.toml"), "compiler hint");
        WriteFile(Path.Combine("red4ext", "RED4ext.dll"), "framework dll");
        WriteFile(Path.Combine("red4ext", "plugins", "SomePlugin", "plugin.dll"), "native plugin");
        WriteFile(Path.Combine("bin", "x64", "plugins", "cyber_engine_tweaks", "mods", "SomeMod", "init.lua"), "cet mod");
        WriteFile(Path.Combine("bin", "x64", "winmm.dll"), "red4ext bootstrap");
        WriteFile(Path.Combine("bin", "x64", "version.dll"), "cet bootstrap");
        WriteFile(Path.Combine("bin", "x64", "global.ini"), "cet config");
        WriteFile(Path.Combine("bin", "x64", "LICENSE"), "cet license");
        WriteFile(Path.Combine("mods", "SomeRedMod", "info.json"), "redmod source");
    }

    public void Dispose()
    {
        try { Directory.Delete(Root, recursive: true); } catch { /* best-effort cleanup */ }
    }
}
