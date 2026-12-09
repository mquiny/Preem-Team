using PreemToolkit.Engine.Diagnostics;
using PreemToolkit.Engine.Tests.TestHelpers;
using Xunit;

namespace PreemToolkit.Engine.Tests.Diagnostics;

public class LogScannerTests
{
    private static readonly List<LogPattern> TestPatterns = new()
    {
        new LogPattern("unresolved-fn", LogSource.RedscriptCompile, @"\[UNRESOLVED_FN\]", true, FindingSeverity.Error, "Missing dependency", "desc"),
        new LogPattern("generic-error", LogSource.RedscriptCompile, @"\[ERROR", true, FindingSeverity.Warning, "Unrecognized error", "desc"),
        new LogPattern("storage-revoked", LogSource.RedFileSystem, "Attempt to access storage .* several times.*revoked", true, FindingSeverity.Error, "Storage misuse", "desc"),
        new LogPattern("cet-nil", LogSource.CyberEngineTweaks, "attempt to call a nil value", false, FindingSeverity.Error, "Nil call", "desc"),
    };

    [Fact]
    public void Scan_MatchesSpecificPatternOverGenericFallback()
    {
        // Real line shape confirmed against an actual redscript_rCURRENT.log
        // this session -- a line matching both the specific UNRESOLVED_FN
        // pattern and the generic "[ERROR" catch-all should only be
        // reported once, as the specific one (pattern order matters).
        using var sandbox = new TempGameRoot();
        sandbox.WriteRedscriptLog(
            "[ERROR - Fri, 11 Sep 2026 22:26:37 +0100] [UNRESOLVED_FN] At Foo.reds:250:43:",
            "    let x = SomeMissingFunction();"
        );

        var findings = new LogScanner(TestPatterns).Scan(sandbox.Root);

        var finding = Assert.Single(findings);
        Assert.Equal("unresolved-fn", finding.PatternId);
        Assert.Equal(1, finding.LineNumber);
    }

    [Fact]
    public void Scan_FallsBackToGenericPatternForUnknownError()
    {
        using var sandbox = new TempGameRoot();
        sandbox.WriteRedscriptLog("[ERROR - Fri, 11 Sep 2026 22:26:37 +0100] [SOME_NEW_ERROR_TYPE] something else broke");

        var findings = new LogScanner(TestPatterns).Scan(sandbox.Root);

        var finding = Assert.Single(findings);
        Assert.Equal("generic-error", finding.PatternId);
        Assert.Equal(FindingSeverity.Warning, finding.Severity);
    }

    [Fact]
    public void Scan_FindsNewestRedFileSystemLog_NotAnOlderOne()
    {
        using var sandbox = new TempGameRoot();
        sandbox.WriteFile(Path.Combine("red4ext", "logs", "redfilesystem-2026-09-11-22-01-45.log"),
            "[info] Access to storage \"OldSession\" has been granted.");
        sandbox.WriteFile(Path.Combine("red4ext", "logs", "redfilesystem-2026-09-11-22-21-22.log"),
            "[error] Attempt to access storage \"PreemTerminal\" several times. Access has been permanently revoked.");

        var findings = new LogScanner(TestPatterns).Scan(sandbox.Root);

        var finding = Assert.Single(findings);
        Assert.Equal("storage-revoked", finding.PatternId);
        Assert.Contains("22-21-22", finding.SourceFile);
    }

    [Fact]
    public void Scan_CaseInsensitiveForPlainTextMatch()
    {
        using var sandbox = new TempGameRoot();
        sandbox.WriteFile(Path.Combine("bin", "x64", "plugins", "cyber_engine_tweaks", "scripting.log"),
            "[2026-09-12] [SomeMod] ATTEMPT TO CALL A NIL VALUE (global 'Foo')");

        var findings = new LogScanner(TestPatterns).Scan(sandbox.Root);

        Assert.Single(findings);
    }

    [Fact]
    public void Scan_MissingLogFiles_ReturnsEmpty()
    {
        using var sandbox = new TempGameRoot();

        var findings = new LogScanner(TestPatterns).Scan(sandbox.Root);

        Assert.Empty(findings);
    }
}
