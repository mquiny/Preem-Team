using PreemToolkit.Engine.Cleanup;
using PreemToolkit.Engine.Tests.TestHelpers;
using Xunit;

namespace PreemToolkit.Engine.Tests.Cleanup;

public class BackupManagerTests
{
    [Fact]
    public void MoveToBackup_MovesFilesAndFolders_OriginalsGone()
    {
        using var sandbox = new TempGameRoot();
        sandbox.CreateArchive("SomeMod.archive");
        sandbox.CreateRedscriptFolder("SomeScriptMod");
        var archivePath = Path.Combine(sandbox.Root, "archive", "pc", "mod", "SomeMod.archive");
        var folderPath = Path.Combine(sandbox.Root, "r6", "scripts", "SomeScriptMod");

        var manager = new BackupManager(sandbox.Root);
        var result = manager.MoveToBackup(new[] { archivePath, folderPath }, "test-op");

        Assert.False(File.Exists(archivePath));
        Assert.False(Directory.Exists(folderPath));
        Assert.Equal(2, result.Entries.Count);
        Assert.True(Directory.Exists(result.BackupRoot));
        Assert.True(File.Exists(Path.Combine(result.BackupRoot, "manifest.json")));
    }

    [Fact]
    public void MoveToBackup_NonexistentPath_SkippedSilently()
    {
        using var sandbox = new TempGameRoot();
        var manager = new BackupManager(sandbox.Root);

        var result = manager.MoveToBackup(new[] { Path.Combine(sandbox.Root, "does", "not", "exist.archive") }, "test-op");

        Assert.Empty(result.Entries);
    }

    [Fact]
    public void Restore_RoundTrip_FilesReturnToOriginalLocationWithOriginalContent()
    {
        using var sandbox = new TempGameRoot();
        sandbox.CreateArchive("SomeMod.archive");
        var archivePath = Path.Combine(sandbox.Root, "archive", "pc", "mod", "SomeMod.archive");
        File.WriteAllText(archivePath, "original content");

        var manager = new BackupManager(sandbox.Root);
        var result = manager.MoveToBackup(new[] { archivePath }, "test-op");
        Assert.False(File.Exists(archivePath));

        manager.Restore(result.BackupRoot);

        Assert.True(File.Exists(archivePath));
        Assert.Equal("original content", File.ReadAllText(archivePath));
    }

    [Fact]
    public void Restore_RefusesToOverwriteExistingFile()
    {
        using var sandbox = new TempGameRoot();
        sandbox.CreateArchive("SomeMod.archive");
        var archivePath = Path.Combine(sandbox.Root, "archive", "pc", "mod", "SomeMod.archive");

        var manager = new BackupManager(sandbox.Root);
        var result = manager.MoveToBackup(new[] { archivePath }, "test-op");

        // Something new now occupies the original spot (e.g. the user
        // reinstalled the mod since backing it up).
        File.WriteAllText(archivePath, "a newer version");

        Assert.Throws<InvalidOperationException>(() => manager.Restore(result.BackupRoot));
        // And the newer file must survive the failed restore attempt untouched.
        Assert.Equal("a newer version", File.ReadAllText(archivePath));
    }

    [Fact]
    public void ListBackups_ReturnsNewestFirst()
    {
        using var sandbox = new TempGameRoot();
        sandbox.CreateArchive("ModA.archive");
        sandbox.CreateArchive("ModB.archive");
        var manager = new BackupManager(sandbox.Root);

        var first = manager.MoveToBackup(new[] { Path.Combine(sandbox.Root, "archive", "pc", "mod", "ModA.archive") }, "op1");
        Thread.Sleep(1100); // backup folder names are timestamped to the second
        var second = manager.MoveToBackup(new[] { Path.Combine(sandbox.Root, "archive", "pc", "mod", "ModB.archive") }, "op2");

        var backups = manager.ListBackups();

        Assert.Equal(2, backups.Count);
        Assert.Equal(second.BackupRoot, backups[0]);
        Assert.Equal(first.BackupRoot, backups[1]);
    }

    [Fact]
    public void ListBackups_NoBackupsYet_ReturnsEmpty()
    {
        using var sandbox = new TempGameRoot();
        var manager = new BackupManager(sandbox.Root);

        Assert.Empty(manager.ListBackups());
    }
}
