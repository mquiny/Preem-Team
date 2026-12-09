namespace PreemToolkit.Engine.Diagnostics;

public enum LogSource
{
    RedscriptCompile,   // r6/logs/redscript_rCURRENT.log
    Red4Ext,            // red4ext/logs/red4ext.log
    RedFileSystem,      // red4ext/logs/redfilesystem-*.log (timestamped, scan the newest)
    CyberEngineTweaks,  // bin/x64/plugins/cyber_engine_tweaks/scripting.log
}

public enum FindingSeverity
{
    Info,
    Warning,
    Error,
}

/// <summary>
/// One known error signature and what it means. The pattern list itself
/// lives in LogPatterns.json, not hardcoded here, so it can grow from
/// real-world reports without a code change/rebuild -- same reasoning as
/// the Preem-Team site's manual-entries.json/manual-exclusions.json.
/// </summary>
public record LogPattern(
    string Id,
    LogSource LogSource,
    string MatchPattern,
    bool IsRegex,
    FindingSeverity Severity,
    string Title,
    string Description
);

public record LogFinding(
    string PatternId,
    LogSource LogSource,
    FindingSeverity Severity,
    string Title,
    string Description,
    string SourceFile,
    int LineNumber,
    string RawLine
);
