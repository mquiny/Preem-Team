using System.Text.RegularExpressions;

namespace PreemToolkit.Engine.Scanning;

/// <summary>
/// One category of install location a mod can live under, relative to the
/// game root. Each is scanned independently -- a "duplicate" only makes
/// sense within the same category (an archive named the same as a redscript
/// folder is just a coincidence, not a conflict).
/// </summary>
public enum ModLocationCategory
{
    ArchiveXL,      // archive/pc/mod/*.archive
    Redscript,      // r6/scripts/<folder>/
    Red4Ext,        // red4ext/plugins/<folder>/
    CyberEngineTweaks, // bin/x64/plugins/cyber_engine_tweaks/mods/<folder>/
    TweakXL,        // r6/tweaks/<folder>/
}

/// <summary>
/// A group of two or more items that all normalize to the same name within
/// one category -- almost always either the same mod installed twice under
/// slightly different names (a common cause of the classic "which version
/// actually wins" conflict), or a leftover old copy nobody removed after
/// updating.
/// </summary>
public record DuplicateGroup(
    ModLocationCategory Category,
    string NormalizedName,
    IReadOnlyList<string> Paths,
    string Reason
);

/// <summary>
/// Read-only scan for likely-duplicate mod installs. Never touches the
/// filesystem beyond listing directory contents -- this is purely a
/// diagnostic, the cleanup actions (BackupManager/FullNuke) are separate
/// classes so a bug here can never accidentally delete anything.
/// </summary>
public class DuplicateModScanner
{
    // Strips the version-ish/decoration noise real downloads accumulate --
    // "ModX_v2", "ModX (1)", "ModX-old", "ModX 1.3.2" should all normalize
    // to "modx" so they group together. Order matters: longest/most
    // specific patterns first so e.g. "-1.3.2" doesn't get half-stripped by
    // a looser pattern first.
    private static readonly Regex[] NormalizationPatterns =
    {
        new(@"[\s_-]*\(\d+\)$", RegexOptions.Compiled),           // " (1)", "_(2)"
        // Deliberately does NOT strip a bare trailing integer with no "v"
        // prefix and no decimal point (e.g. "2") -- that's ambiguous (could
        // be a real version, could be part of the actual name, like a car
        // mod's model year "Honda Beat 1996") and a false-positive
        // duplicate flag is worse than missing a real one here. Only
        // strips when the version shape is unambiguous: "v" prefixed, or
        // contains at least one dot.
        new(@"[\s_-]*v\d+(\.\d+){0,3}[a-z]?$", RegexOptions.Compiled | RegexOptions.IgnoreCase), // "_v2", "_V2.1.3"
        new(@"[\s_-]*\d+(\.\d+){1,3}[a-z]?$", RegexOptions.Compiled), // " 1.3.2", "-2.0"
        new(@"[\s_-]*(old|backup|bak|copy|disabled)$", RegexOptions.Compiled | RegexOptions.IgnoreCase),
    };

    public static string Normalize(string name)
    {
        var result = name.Trim();
        bool changed;
        do
        {
            changed = false;
            foreach (var pattern in NormalizationPatterns)
            {
                var stripped = pattern.Replace(result, "");
                if (stripped != result)
                {
                    result = stripped.Trim();
                    changed = true;
                }
            }
        } while (changed && result.Length > 0);

        return result.ToLowerInvariant();
    }

    public IReadOnlyList<DuplicateGroup> Scan(string gameRoot)
    {
        var groups = new List<DuplicateGroup>();

        groups.AddRange(ScanArchives(gameRoot));
        groups.AddRange(ScanFolders(gameRoot, "r6/scripts", ModLocationCategory.Redscript));
        groups.AddRange(ScanFolders(gameRoot, "red4ext/plugins", ModLocationCategory.Red4Ext));
        groups.AddRange(ScanFolders(gameRoot, "bin/x64/plugins/cyber_engine_tweaks/mods", ModLocationCategory.CyberEngineTweaks));
        groups.AddRange(ScanFolders(gameRoot, "r6/tweaks", ModLocationCategory.TweakXL));

        return groups;
    }

    private IEnumerable<DuplicateGroup> ScanArchives(string gameRoot)
    {
        var dir = Path.Combine(gameRoot, "archive", "pc", "mod");
        if (!Directory.Exists(dir)) yield break;

        var files = Directory.GetFiles(dir, "*.archive", SearchOption.TopDirectoryOnly);
        var byNormalized = files
            .Select(f => (Path: f, Name: Normalize(Path.GetFileNameWithoutExtension(f))))
            .Where(x => x.Name.Length > 0)
            .GroupBy(x => x.Name);

        foreach (var group in byNormalized)
        {
            var paths = group.Select(x => x.Path).ToList();
            if (paths.Count < 2) continue;

            yield return new DuplicateGroup(
                ModLocationCategory.ArchiveXL,
                group.Key,
                paths,
                $"{paths.Count} .archive files all normalize to \"{group.Key}\" -- likely the same mod installed under multiple names/versions."
            );
        }
    }

    private IEnumerable<DuplicateGroup> ScanFolders(string gameRoot, string relativePath, ModLocationCategory category)
    {
        var dir = Path.Combine(gameRoot, relativePath.Replace('/', Path.DirectorySeparatorChar));
        if (!Directory.Exists(dir)) yield break;

        var folders = Directory.GetDirectories(dir);
        var byNormalized = folders
            .Select(f => (Path: f, Name: Normalize(Path.GetFileName(f))))
            .Where(x => x.Name.Length > 0)
            .GroupBy(x => x.Name);

        foreach (var group in byNormalized)
        {
            var paths = group.Select(x => x.Path).ToList();
            if (paths.Count < 2) continue;

            yield return new DuplicateGroup(
                category,
                group.Key,
                paths,
                $"{paths.Count} folders all normalize to \"{group.Key}\" -- likely the same mod installed under multiple names/versions."
            );
        }
    }
}
