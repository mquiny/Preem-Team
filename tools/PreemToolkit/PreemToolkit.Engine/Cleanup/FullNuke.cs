namespace PreemToolkit.Engine.Cleanup;

/// <summary>
/// Orchestrates a full "revert to vanilla": everything FullNukeTargets
/// resolves gets moved to backup in one operation. Preview() and
/// Execute() deliberately share the same resolution path (both go
/// through FullNukeTargets.ResolveExistingPaths, which enforces the
/// install sanity check) so what the UI shows in a confirmation screen
/// can never drift from what actually gets moved.
/// </summary>
public class FullNuke
{
    /// <summary>
    /// Returns exactly what Execute() would move, without moving anything.
    /// The App project should always show this to the user and require
    /// explicit confirmation before ever calling Execute().
    /// </summary>
    public IReadOnlyList<string> Preview(string gameRoot)
    {
        return FullNukeTargets.ResolveExistingPaths(gameRoot);
    }

    /// <summary>Same as Preview(), with each path's description attached -- what the UI actually shows.</summary>
    public IReadOnlyList<(string AbsolutePath, string Description)> PreviewWithDescriptions(string gameRoot)
    {
        return FullNukeTargets.ResolveExistingTargets(gameRoot);
    }

    public BackupResult Execute(string gameRoot, BackupManager backupManager)
    {
        var paths = FullNukeTargets.ResolveExistingPaths(gameRoot);
        return backupManager.MoveToBackup(paths, "full-nuke");
    }
}
