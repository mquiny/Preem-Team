using PreemToolkit.Engine.Diagnostics;
using Xunit;

namespace PreemToolkit.Engine.Tests.Diagnostics;

public class LogPatternLoaderTests
{
    [Fact]
    public void LoadEmbedded_LoadsTheRealShippedPatternFile()
    {
        // This is the actual code path the App project uses at runtime
        // (see the comment on LoadEmbedded() for why it's embedded rather
        // than a loose copied file). Guards against a silent JSON/enum
        // casing mismatch in the real file -- LogScannerTests uses
        // hand-built in-memory patterns, which wouldn't catch a typo in
        // LogPatterns.json itself, e.g. "logSource" vs "LogSource", or an
        // enum value that doesn't match LogSource's member names.
        var patterns = LogPatternLoader.LoadEmbedded();

        Assert.NotEmpty(patterns);
        Assert.All(patterns, p =>
        {
            Assert.False(string.IsNullOrWhiteSpace(p.Id));
            Assert.False(string.IsNullOrWhiteSpace(p.MatchPattern));
            Assert.False(string.IsNullOrWhiteSpace(p.Title));
        });
        // Every Id must be unique -- a duplicate would mean two patterns
        // silently shadow each other depending on iteration order.
        Assert.Equal(patterns.Select(p => p.Id).Distinct().Count(), patterns.Count);
    }
}
