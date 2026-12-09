namespace PreemToolkit.Engine.Cleanup;

public record NukeTarget(string RelativePath, string Description);

/// <summary>
/// The allowlist of exactly what a full "revert to vanilla" removes --
/// deliberately an allowlist, not a denylist of things to protect. Every
/// entry here was verified either by directly inspecting a real
/// Cyberpunk 2077 install or against the relevant framework's own
/// official install/uninstall documentation (RED4ext, Cyber Engine
/// Tweaks) -- none of this is guessed from memory. See the project's
/// design discussion for the sourcing behind each entry.
///
/// Anything not listed here is never touched by FullNuke, no matter what
/// it is -- this is the single most important file in the whole project.
/// </summary>
public static class FullNukeTargets
{
    public static readonly IReadOnlyList<NukeTarget> Targets = new List<NukeTarget>
    {
        new("archive/pc/mod", "ArchiveXL mod archives"),
        new("r6/scripts", "Redscript mods"),
        new("r6/tweaks", "TweakXL mods"),
        new("r6/cache", "Compiled script cache (regenerates automatically on next launch)"),
        new("r6/config/cybercmd", "Redscript compiler tooling config (points at r6/scripts and r6/cache/modded)"),
        new("r6/config/redsUserHints", "Per-mod redscript compiler hint files"),
        new("red4ext", "RED4ext framework: RED4ext.dll, config.ini, logs, and every native plugin"),
        new("bin/x64/plugins/cyber_engine_tweaks", "Cyber Engine Tweaks framework and every CET mod"),
        new("bin/x64/winmm.dll", "RED4ext's bootstrap loader (confirmed via RED4ext's own official uninstall instructions)"),
        new("bin/x64/version.dll", "Cyber Engine Tweaks' bootstrap loader (confirmed via CET's own official install docs)"),
        new("bin/x64/global.ini", "Cyber Engine Tweaks' config file (confirmed via CET's own official install docs)"),
        new("bin/x64/LICENSE", "Cyber Engine Tweaks' license file (confirmed via CET's own official install docs)"),
        new("mods", "Official REDmod source mods, if any are installed"),
    };

    /// <summary>
    /// Files that must exist directly under the game root for it to be
    /// trusted as a real Cyberpunk 2077 install at all. Checked before
    /// resolving or acting on anything else -- the single most important
    /// guard against this tool ever being pointed at the wrong folder.
    /// </summary>
    private static readonly string[] InstallSanityCheckFiles =
    {
        "bin/x64/Cyberpunk2077.exe",
        "archive/pc/content",
    };

    public static bool LooksLikeCyberpunkInstall(string gameRoot)
    {
        return InstallSanityCheckFiles.All(relative =>
        {
            var absolute = Path.Combine(gameRoot, relative.Replace('/', Path.DirectorySeparatorChar));
            return File.Exists(absolute) || Directory.Exists(absolute);
        });
    }

    /// <summary>
    /// Resolves the allowlist above to whichever paths actually exist on
    /// this specific install -- most installs won't have all of these
    /// (e.g. no top-level mods/ folder if REDmod isn't used). Throws if
    /// gameRoot doesn't pass LooksLikeCyberpunkInstall, rather than
    /// silently resolving nothing for a wrong/empty folder.
    /// </summary>
    public static IReadOnlyList<string> ResolveExistingPaths(string gameRoot)
    {
        return ResolveExistingTargets(gameRoot).Select(t => t.AbsolutePath).ToList();
    }

    /// <summary>
    /// Same resolution as ResolveExistingPaths, but keeps each target's
    /// description attached -- what the UI's preview screen actually
    /// displays, so a user reviewing what's about to move sees what each
    /// entry IS, not just a raw path.
    /// </summary>
    public static IReadOnlyList<(string AbsolutePath, string Description)> ResolveExistingTargets(string gameRoot)
    {
        if (!LooksLikeCyberpunkInstall(gameRoot))
        {
            throw new InvalidOperationException(
                $"\"{gameRoot}\" doesn't look like a Cyberpunk 2077 install (missing bin/x64/Cyberpunk2077.exe or archive/pc/content) -- refusing to resolve removal targets against it.");
        }

        var results = new List<(string, string)>();
        foreach (var target in Targets)
        {
            var absolute = Path.Combine(gameRoot, target.RelativePath.Replace('/', Path.DirectorySeparatorChar));
            if (Directory.Exists(absolute) || File.Exists(absolute))
            {
                results.Add((absolute, target.Description));
            }
        }
        return results;
    }
}
