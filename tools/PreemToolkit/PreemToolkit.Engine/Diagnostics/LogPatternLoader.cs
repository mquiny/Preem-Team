using System.Text.Json;
using System.Text.Json.Serialization;

namespace PreemToolkit.Engine.Diagnostics;

public static class LogPatternLoader
{
    private static readonly JsonSerializerOptions Options = new()
    {
        PropertyNameCaseInsensitive = true,
        Converters = { new JsonStringEnumConverter() },
    };

    public static IReadOnlyList<LogPattern> LoadFromFile(string path)
    {
        var json = File.ReadAllText(path);
        return Deserialize(json, path);
    }

    /// <summary>
    /// Loads LogPatterns.json from the assembly's own embedded resources
    /// -- the real path the App project uses at runtime, since a loose
    /// copied file can't be relied on across a project reference (see the
    /// comment on the EmbeddedResource item in PreemToolkit.Engine.csproj).
    /// Looks the resource name up by suffix rather than hardcoding the
    /// full "PreemToolkit.Engine.Diagnostics.LogPatterns.json" name, so a
    /// namespace/folder rename can't silently break this at runtime with
    /// no compile-time warning.
    /// </summary>
    public static IReadOnlyList<LogPattern> LoadEmbedded()
    {
        var assembly = typeof(LogPatternLoader).Assembly;
        var resourceName = assembly.GetManifestResourceNames()
            .SingleOrDefault(n => n.EndsWith("LogPatterns.json", StringComparison.Ordinal))
            ?? throw new InvalidOperationException(
                "No embedded resource ending in \"LogPatterns.json\" was found in " +
                $"{assembly.GetName().Name} -- check the EmbeddedResource item in the .csproj.");

        using var stream = assembly.GetManifestResourceStream(resourceName)!;
        using var reader = new StreamReader(stream);
        var json = reader.ReadToEnd();
        return Deserialize(json, resourceName);
    }

    private static IReadOnlyList<LogPattern> Deserialize(string json, string source)
    {
        return JsonSerializer.Deserialize<List<LogPattern>>(json, Options)
            ?? throw new InvalidDataException($"{source} did not deserialize to a pattern list.");
    }
}
