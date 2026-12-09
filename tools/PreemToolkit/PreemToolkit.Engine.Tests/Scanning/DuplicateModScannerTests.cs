using PreemToolkit.Engine.Scanning;
using PreemToolkit.Engine.Tests.TestHelpers;
using Xunit;

namespace PreemToolkit.Engine.Tests.Scanning;

public class DuplicateModScannerTests
{
    [Theory]
    [InlineData("Zenitex Armor Pads", "zenitex armor pads")]
    [InlineData("Zenitex Armor Pads_v2", "zenitex armor pads")]
    [InlineData("Zenitex Armor Pads (1)", "zenitex armor pads")]
    [InlineData("Zenitex Armor Pads-old", "zenitex armor pads")]
    [InlineData("Zenitex Armor Pads 1.3.2", "zenitex armor pads")]
    [InlineData("Zenitex Armor Pads_backup", "zenitex armor pads")]
    [InlineData("SomeMod", "somemod")]
    public void Normalize_StripsVersionAndBackupDecoration(string input, string expected)
    {
        Assert.Equal(expected, DuplicateModScanner.Normalize(input));
    }

    [Fact]
    public void Normalize_DoesNotStripBareTrailingNumber()
    {
        // Real example from the Preem Team collection data: a car mod
        // whose actual name ends in a model year, not a version. A bare
        // trailing integer with no "v" prefix and no decimal point is
        // deliberately left alone -- see the comment on
        // DuplicateModScanner's NormalizationPatterns for why.
        Assert.Equal("honda beat 1996", DuplicateModScanner.Normalize("Honda Beat 1996"));
    }

    [Fact]
    public void Scan_FlagsDuplicateArchiveFiles()
    {
        using var sandbox = new TempGameRoot();
        sandbox.CreateArchive("ZenitexArmorPads.archive");
        sandbox.CreateArchive("ZenitexArmorPads_v2.archive");
        sandbox.CreateArchive("SomeOtherMod.archive");

        var groups = new DuplicateModScanner().Scan(sandbox.Root);

        var group = Assert.Single(groups);
        Assert.Equal(ModLocationCategory.ArchiveXL, group.Category);
        Assert.Equal(2, group.Paths.Count);
    }

    [Fact]
    public void Scan_FlagsDuplicateRedscriptFolders()
    {
        using var sandbox = new TempGameRoot();
        sandbox.CreateRedscriptFolder("AutoDriveEnhanced");
        sandbox.CreateRedscriptFolder("AutoDriveEnhanced_old");
        sandbox.CreateRedscriptFolder("Shift");

        var groups = new DuplicateModScanner().Scan(sandbox.Root);

        var group = Assert.Single(groups);
        Assert.Equal(ModLocationCategory.Redscript, group.Category);
        Assert.Equal(2, group.Paths.Count);
    }

    [Fact]
    public void Scan_NoDuplicates_ReturnsEmpty()
    {
        using var sandbox = new TempGameRoot();
        sandbox.CreateArchive("ModA.archive");
        sandbox.CreateArchive("ModB.archive");
        sandbox.CreateRedscriptFolder("ModC");

        var groups = new DuplicateModScanner().Scan(sandbox.Root);

        Assert.Empty(groups);
    }

    [Fact]
    public void Scan_MissingDirectories_DoesNotThrow()
    {
        using var sandbox = new TempGameRoot();
        // Nothing created at all -- none of the mod folders exist yet.

        var groups = new DuplicateModScanner().Scan(sandbox.Root);

        Assert.Empty(groups);
    }
}
