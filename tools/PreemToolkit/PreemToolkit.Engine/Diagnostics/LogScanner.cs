using System.Text.RegularExpressions;

namespace PreemToolkit.Engine.Diagnostics;

/// <summary>
/// Read-only scan of the game's own log files against a known-pattern
/// list. Never writes anything -- purely diagnostic, same reasoning as
/// DuplicateModScanner.
/// </summary>
public class LogScanner
{
    private readonly IReadOnlyList<LogPattern> _patterns;

    public LogScanner(IReadOnlyList<LogPattern> patterns)
    {
        _patterns = patterns;
    }

    /// <summary>
    /// Resolves each LogSource to the actual file on disk that should be
    /// scanned for it, relative to the game root. RedFileSystem's own log
    /// is timestamped per-launch (redfilesystem-YYYY-MM-DD-HH-mm-ss.log,
    /// confirmed against real files) -- always scan the newest one, not
    /// all of them, since older ones are from previous sessions.
    /// </summary>
    public static string? ResolveLogFile(string gameRoot, LogSource source)
    {
        switch (source)
        {
            case LogSource.RedscriptCompile:
                return ExistingOrNull(Path.Combine(gameRoot, "r6", "logs", "redscript_rCURRENT.log"));

            case LogSource.Red4Ext:
                return ExistingOrNull(Path.Combine(gameRoot, "red4ext", "logs", "red4ext.log"));

            case LogSource.RedFileSystem:
                return NewestMatchingFile(Path.Combine(gameRoot, "red4ext", "logs"), "redfilesystem-*.log");

            case LogSource.CyberEngineTweaks:
                return ExistingOrNull(Path.Combine(gameRoot, "bin", "x64", "plugins", "cyber_engine_tweaks", "scripting.log"));

            default:
                return null;
        }
    }

    private static string? ExistingOrNull(string path) => File.Exists(path) ? path : null;

    private static string? NewestMatchingFile(string directory, string searchPattern)
    {
        if (!Directory.Exists(directory)) return null;

        return Directory.GetFiles(directory, searchPattern)
            .OrderByDescending(f => f, StringComparer.Ordinal) // filenames embed a sortable timestamp
            .FirstOrDefault();
    }

    public IReadOnlyList<LogFinding> Scan(string gameRoot)
    {
        var findings = new List<LogFinding>();

        foreach (var sourceGroup in _patterns.GroupBy(p => p.LogSource))
        {
            var logFile = ResolveLogFile(gameRoot, sourceGroup.Key);
            if (logFile is null) continue;

            var patterns = sourceGroup.ToList();
            var lines = File.ReadAllLines(logFile);

            for (var i = 0; i < lines.Length; i++)
            {
                var line = lines[i];

                // First match wins -- patterns are expected to be ordered
                // most-specific-first within a source (see
                // LogPatterns.json), so a line that matches both a
                // specific pattern and a generic catch-all only gets
                // reported once, as the specific one.
                foreach (var pattern in patterns)
                {
                    var isMatch = pattern.IsRegex
                        ? Regex.IsMatch(line, pattern.MatchPattern)
                        : line.Contains(pattern.MatchPattern, StringComparison.OrdinalIgnoreCase);

                    if (!isMatch) continue;

                    findings.Add(new LogFinding(
                        pattern.Id,
                        pattern.LogSource,
                        pattern.Severity,
                        pattern.Title,
                        pattern.Description,
                        logFile,
                        i + 1,
                        line
                    ));
                    break;
                }
            }
        }

        return findings;
    }
}
