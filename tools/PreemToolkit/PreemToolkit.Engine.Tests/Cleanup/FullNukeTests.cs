using PreemToolkit.Engine.Cleanup;
using PreemToolkit.Engine.Tests.TestHelpers;
using Xunit;

namespace PreemToolkit.Engine.Tests.Cleanup;

public class FullNukeTests
{
    [Fact]
    public void LooksLikeCyberpunkInstall_RealisticInstall_ReturnsTrue()
    {
        using var sandbox = new TempGameRoot();
        sandbox.CreateRealisticInstall();

        Assert.True(FullNukeTargets.LooksLikeCyberpunkInstall(sandbox.Root));
    }

    [Fact]
    public void LooksLikeCyberpunkInstall_EmptyFolder_ReturnsFalse()
    {
        using var sandbox = new TempGameRoot();

        Assert.False(FullNukeTargets.LooksLikeCyberpunkInstall(sandbox.Root));
    }

    [Fact]
    public void ResolveExistingPaths_WrongFolder_Throws()
    {
        using var sandbox = new TempGameRoot();
        // Not a Cyberpunk install at all -- just some random files, the
        // kind of mistake a user could make pointing this at the wrong
        // drive/folder.
        sandbox.WriteFile("Documents.txt", "oops");

        Assert.Throws<InvalidOperationException>(() => FullNukeTargets.ResolveExistingPaths(sandbox.Root));
    }

    [Fact]
    public void Preview_NeverIncludesProtectedPaths()
    {
        using var sandbox = new TempGameRoot();
        sandbox.CreateRealisticInstall();

        var preview = new FullNuke().Preview(sandbox.Root);

        var protectedPaths = new[]
        {
            Path.Combine(sandbox.Root, "archive", "pc", "content"),
            Path.Combine(sandbox.Root, "archive", "pc", "ep1"),
            Path.Combine(sandbox.Root, "bin", "x64", "PhysX3_x64.dll"),
            Path.Combine(sandbox.Root, "bin", "x64", "dbghelp.dll"),
            Path.Combine(sandbox.Root, "bin", "x64", "Cyberpunk2077.exe"),
            Path.Combine(sandbox.Root, "tools", "redmod"),
            Path.Combine(sandbox.Root, "r6", "config", "settings"),
            Path.Combine(sandbox.Root, "r6", "config", "inputUserMappings.xml"),
        };

        foreach (var protectedPath in protectedPaths)
        {
            Assert.DoesNotContain(protectedPath, preview);
        }
    }

    [Fact]
    public void Preview_IncludesEveryRemovalTarget()
    {
        using var sandbox = new TempGameRoot();
        sandbox.CreateRealisticInstall();

        var preview = new FullNuke().Preview(sandbox.Root);

        var expectedTargets = new[]
        {
            Path.Combine(sandbox.Root, "archive", "pc", "mod"),
            Path.Combine(sandbox.Root, "r6", "scripts"),
            Path.Combine(sandbox.Root, "r6", "tweaks"),
            Path.Combine(sandbox.Root, "r6", "cache"),
            Path.Combine(sandbox.Root, "r6", "config", "cybercmd"),
            Path.Combine(sandbox.Root, "r6", "config", "redsUserHints"),
            Path.Combine(sandbox.Root, "red4ext"),
            Path.Combine(sandbox.Root, "bin", "x64", "plugins", "cyber_engine_tweaks"),
            Path.Combine(sandbox.Root, "bin", "x64", "winmm.dll"),
            Path.Combine(sandbox.Root, "bin", "x64", "version.dll"),
            Path.Combine(sandbox.Root, "bin", "x64", "global.ini"),
            Path.Combine(sandbox.Root, "bin", "x64", "LICENSE"),
            Path.Combine(sandbox.Root, "mods"),
        };

        Assert.Equal(expectedTargets.Length, preview.Count);
        foreach (var expected in expectedTargets)
        {
            Assert.Contains(expected, preview);
        }
    }

    [Fact]
    public void Execute_MovesTargetsAndLeavesProtectedPathsInPlace()
    {
        using var sandbox = new TempGameRoot();
        sandbox.CreateRealisticInstall();
        var backupManager = new BackupManager(sandbox.Root);

        new FullNuke().Execute(sandbox.Root, backupManager);

        // Removed.
        Assert.False(Directory.Exists(Path.Combine(sandbox.Root, "archive", "pc", "mod")));
        Assert.False(Directory.Exists(Path.Combine(sandbox.Root, "red4ext")));
        Assert.False(File.Exists(Path.Combine(sandbox.Root, "bin", "x64", "winmm.dll")));

        // Untouched.
        Assert.True(Directory.Exists(Path.Combine(sandbox.Root, "archive", "pc", "content")));
        Assert.True(Directory.Exists(Path.Combine(sandbox.Root, "archive", "pc", "ep1")));
        Assert.True(File.Exists(Path.Combine(sandbox.Root, "bin", "x64", "Cyberpunk2077.exe")));
        Assert.True(File.Exists(Path.Combine(sandbox.Root, "bin", "x64", "PhysX3_x64.dll")));
        Assert.True(Directory.Exists(Path.Combine(sandbox.Root, "tools", "redmod")));
        Assert.True(File.Exists(Path.Combine(sandbox.Root, "r6", "config", "settings", "options.json")));
        Assert.True(File.Exists(Path.Combine(sandbox.Root, "r6", "config", "inputUserMappings.xml")));
    }

    [Fact]
    public void Execute_ThenRestore_BringsEverythingBackIntact()
    {
        using var sandbox = new TempGameRoot();
        sandbox.CreateRealisticInstall();
        var backupManager = new BackupManager(sandbox.Root);

        var result = new FullNuke().Execute(sandbox.Root, backupManager);
        backupManager.Restore(result.BackupRoot);

        Assert.True(Directory.Exists(Path.Combine(sandbox.Root, "red4ext", "plugins", "SomePlugin")));
        Assert.Equal("mod archive", File.ReadAllText(Path.Combine(sandbox.Root, "archive", "pc", "mod", "SomeMod.archive")).Trim());
        Assert.True(File.Exists(Path.Combine(sandbox.Root, "bin", "x64", "winmm.dll")));
    }
}
