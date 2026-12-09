using PreemToolkit.Engine.Cleanup;
using PreemToolkit.Engine.Tests.TestHelpers;
using Xunit;

namespace PreemToolkit.Engine.Tests.Cleanup;

public class CacheCleanerTests
{
    [Fact]
    public void ClearCache_MovesEntireCacheFolderToBackup()
    {
        using var sandbox = new TempGameRoot();
        var cacheDir = sandbox.CreateFakeCache();
        var manager = new BackupManager(sandbox.Root);

        var result = new CacheCleaner().ClearCache(sandbox.Root, manager);

        Assert.False(Directory.Exists(cacheDir));
        Assert.Single(result.Entries);
        Assert.True(result.Entries[0].WasDirectory);
        // The modded subfolder must have moved along with everything else --
        // this is a whole-directory move, not a shallow one.
        Assert.True(File.Exists(Path.Combine(result.BackupRoot, "r6", "cache", "modded", "final.redscripts")));
    }

    [Fact]
    public void ClearCache_NoCacheFolder_ReturnsEmptyResultWithoutError()
    {
        using var sandbox = new TempGameRoot();
        var manager = new BackupManager(sandbox.Root);

        var result = new CacheCleaner().ClearCache(sandbox.Root, manager);

        Assert.Empty(result.Entries);
    }

    [Fact]
    public void ClearCache_ThenRestore_BringsCacheBackIntact()
    {
        using var sandbox = new TempGameRoot();
        var cacheDir = sandbox.CreateFakeCache();
        var manager = new BackupManager(sandbox.Root);

        var result = new CacheCleaner().ClearCache(sandbox.Root, manager);
        manager.Restore(result.BackupRoot);

        Assert.True(Directory.Exists(cacheDir));
        Assert.Equal("fake modded cache", File.ReadAllText(Path.Combine(cacheDir, "modded", "final.redscripts")));
    }
}
