using System.Text.Json;

namespace PreemToolkit.Engine.Cleanup;

public record BackupManifestEntry(string OriginalRelativePath, bool WasDirectory);

public record BackupResult(string BackupRoot, IReadOnlyList<BackupManifestEntry> Entries);

/// <summary>
/// Every destructive action in this app goes through here, never a raw
/// File.Delete/Directory.Delete -- nothing is ever permanently removed by
/// the app itself. Instead, files/folders are MOVED into a timestamped
/// backup folder under the game root, with a plain-JSON manifest recording
/// exactly what came from where, so restoration is possible even without
/// the app (or this class) if something ever goes wrong. Same approach
/// the existing Nexus "Mod Remover" tool uses.
/// </summary>
public class BackupManager
{
    public const string BackupFolderName = "_PreemToolkit_Backup";
    private const string ManifestFileName = "manifest.json";

    private readonly string _gameRoot;

    public BackupManager(string gameRoot)
    {
        _gameRoot = gameRoot;
    }

    /// <summary>
    /// Moves each given absolute path (file or directory) into a fresh
    /// backup folder, preserving its path relative to the game root.
    /// Paths that no longer exist by the time this runs are silently
    /// skipped (already gone -- nothing to back up), not an error.
    /// </summary>
    public BackupResult MoveToBackup(IEnumerable<string> absolutePaths, string operationLabel)
    {
        var timestamp = DateTime.Now.ToString("yyyy-MM-dd_HH-mm-ss");
        var backupRoot = Path.Combine(_gameRoot, BackupFolderName, $"{timestamp}_{Sanitize(operationLabel)}");
        Directory.CreateDirectory(backupRoot);

        var entries = new List<BackupManifestEntry>();

        foreach (var absolutePath in absolutePaths)
        {
            var isDirectory = Directory.Exists(absolutePath);
            var isFile = File.Exists(absolutePath);
            if (!isDirectory && !isFile) continue;

            var relative = Path.GetRelativePath(_gameRoot, absolutePath);
            var destination = Path.Combine(backupRoot, relative);
            Directory.CreateDirectory(Path.GetDirectoryName(destination)!);

            if (isDirectory)
                Directory.Move(absolutePath, destination);
            else
                File.Move(absolutePath, destination);

            entries.Add(new BackupManifestEntry(relative, isDirectory));
        }

        WriteManifest(backupRoot, operationLabel, timestamp, entries);

        return new BackupResult(backupRoot, entries);
    }

    /// <summary>
    /// Reverses one backup: moves everything it recorded back to its
    /// original location relative to the game root. Refuses (throws,
    /// rather than overwriting) if something already occupies the
    /// original spot -- e.g. the user reinstalled that mod since backing
    /// it up -- so a restore can never silently clobber newer files.
    /// </summary>
    public void Restore(string backupRoot)
    {
        var manifest = ReadManifest(backupRoot);

        foreach (var entry in manifest.Entries)
        {
            var source = Path.Combine(backupRoot, entry.OriginalRelativePath);
            var destination = Path.Combine(_gameRoot, entry.OriginalRelativePath);

            if (Directory.Exists(destination) || File.Exists(destination))
            {
                throw new InvalidOperationException(
                    $"Cannot restore \"{entry.OriginalRelativePath}\" -- something already exists there. " +
                    "Remove or rename it first if you're sure you want to restore this backup.");
            }

            Directory.CreateDirectory(Path.GetDirectoryName(destination)!);

            if (entry.WasDirectory)
                Directory.Move(source, destination);
            else
                File.Move(source, destination);
        }
    }

    public IReadOnlyList<string> ListBackups()
    {
        var root = Path.Combine(_gameRoot, BackupFolderName);
        if (!Directory.Exists(root)) return Array.Empty<string>();

        return Directory.GetDirectories(root)
            .Where(d => File.Exists(Path.Combine(d, ManifestFileName)))
            .OrderByDescending(d => d, StringComparer.Ordinal) // timestamp-prefixed, newest first
            .ToList();
    }

    private static string Sanitize(string label)
    {
        var invalid = Path.GetInvalidFileNameChars();
        return new string(label.Select(c => invalid.Contains(c) ? '_' : c).ToArray());
    }

    private static void WriteManifest(string backupRoot, string operationLabel, string timestamp, List<BackupManifestEntry> entries)
    {
        var manifest = new BackupManifest(operationLabel, timestamp, entries);
        var json = JsonSerializer.Serialize(manifest, new JsonSerializerOptions { WriteIndented = true });
        File.WriteAllText(Path.Combine(backupRoot, ManifestFileName), json);
    }

    private static BackupManifest ReadManifest(string backupRoot)
    {
        var path = Path.Combine(backupRoot, ManifestFileName);
        var json = File.ReadAllText(path);
        return JsonSerializer.Deserialize<BackupManifest>(json)
            ?? throw new InvalidDataException($"{path} did not deserialize to a valid manifest.");
    }

    private record BackupManifest(string OperationLabel, string Timestamp, List<BackupManifestEntry> Entries);
}
