namespace PreemToolkit.Engine.Cleanup;

/// <summary>
/// The low-risk middle ground between "do nothing" and a full nuke:
/// r6/cache/ (compiled script cache, both vanilla's own and modded's
/// r6/cache/modded/ subfolder) is always safe to remove -- the game
/// rebuilds it automatically on next launch. A stale cache here is one of
/// the most common causes of "I updated my mods and now the game
/// crashes/mods don't work" reports, and clearing it fixes that without
/// touching a single actual mod file.
/// </summary>
public class CacheCleaner
{
    /// <summary>Absolute path to r6/cache, or null if it doesn't exist.</summary>
    public static string? GetCachePath(string gameRoot)
    {
        var path = Path.Combine(gameRoot, "r6", "cache");
        return Directory.Exists(path) ? path : null;
    }

    /// <summary>
    /// Moves r6/cache into a backup via the given BackupManager. Returns
    /// an empty result (no error) if there's no cache folder to clear --
    /// that's a valid, harmless state (e.g. first launch after a full
    /// nuke), not a failure.
    /// </summary>
    public BackupResult ClearCache(string gameRoot, BackupManager backupManager)
    {
        var cachePath = GetCachePath(gameRoot);
        if (cachePath is null)
        {
            return new BackupResult(string.Empty, Array.Empty<BackupManifestEntry>());
        }

        return backupManager.MoveToBackup(new[] { cachePath }, "cache-clear");
    }
}
