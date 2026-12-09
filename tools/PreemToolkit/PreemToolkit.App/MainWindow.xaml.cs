using System.Diagnostics;
using System.IO;
using System.Windows;
using Microsoft.Win32;
using PreemToolkit.Engine.Cleanup;
using PreemToolkit.Engine.Diagnostics;
using PreemToolkit.Engine.Scanning;

namespace PreemToolkit.App;

public partial class MainWindow : Window
{
    private string? _gameRoot;
    private bool _nukePreviewed;

    public MainWindow()
    {
        InitializeComponent();
    }

    // ---- Game folder selection --------------------------------------

    private void BrowseButton_Click(object sender, RoutedEventArgs e)
    {
        var dialog = new OpenFolderDialog
        {
            Title = "Select your Cyberpunk 2077 install folder",
        };

        if (dialog.ShowDialog() != true) return;

        _gameRoot = dialog.FolderName;
        GameFolderTextBox.Text = _gameRoot;
        _nukePreviewed = false;

        if (FullNukeTargets.LooksLikeCyberpunkInstall(_gameRoot))
        {
            FolderStatusText.Text = "✓ Looks like a valid Cyberpunk 2077 install";
            FolderStatusText.Foreground = System.Windows.Media.Brushes.Green;
        }
        else
        {
            FolderStatusText.Text = "✗ Doesn't look like a Cyberpunk 2077 install (no Cyberpunk2077.exe found)";
            FolderStatusText.Foreground = System.Windows.Media.Brushes.Red;
        }
    }

    /// <summary>
    /// Every tab's action button goes through this first -- refuses to
    /// run against no folder, or a folder that failed the install sanity
    /// check, rather than letting FullNukeTargets throw partway through
    /// an action the user already committed to.
    /// </summary>
    private bool TryGetValidatedGameRoot(out string gameRoot)
    {
        gameRoot = _gameRoot ?? "";

        if (string.IsNullOrEmpty(_gameRoot))
        {
            MessageBox.Show(this, "Select your Cyberpunk 2077 game folder first.", "No folder selected", MessageBoxButton.OK, MessageBoxImage.Warning);
            return false;
        }

        if (!FullNukeTargets.LooksLikeCyberpunkInstall(_gameRoot))
        {
            MessageBox.Show(this,
                "That folder doesn't look like a Cyberpunk 2077 install (no bin\\x64\\Cyberpunk2077.exe found). Double-check the path.",
                "Invalid folder", MessageBoxButton.OK, MessageBoxImage.Error);
            return false;
        }

        return true;
    }

    // ---- Duplicate scanner --------------------------------------------

    private void ScanDuplicatesButton_Click(object sender, RoutedEventArgs e)
    {
        if (!TryGetValidatedGameRoot(out var gameRoot)) return;

        var groups = new DuplicateModScanner().Scan(gameRoot);
        DuplicatesListView.ItemsSource = groups;
        DuplicatesSummaryText.Text = groups.Count == 0
            ? "No likely duplicates found."
            : $"{groups.Count} possible duplicate group(s) found -- review before removing anything by hand.";
    }

    // ---- Log scanner ----------------------------------------------------

    private void ScanLogsButton_Click(object sender, RoutedEventArgs e)
    {
        if (!TryGetValidatedGameRoot(out var gameRoot)) return;

        var patterns = LogPatternLoader.LoadEmbedded();
        var findings = new LogScanner(patterns).Scan(gameRoot);
        LogFindingsListView.ItemsSource = findings;
        LogsSummaryText.Text = findings.Count == 0
            ? "No known issues found in the game's logs."
            : $"{findings.Count} finding(s) -- newest logs only, from your most recent play session.";
    }

    // ---- Cache cleaner --------------------------------------------------

    private void ClearCacheButton_Click(object sender, RoutedEventArgs e)
    {
        if (!TryGetValidatedGameRoot(out var gameRoot)) return;

        var cachePath = CacheCleaner.GetCachePath(gameRoot);
        if (cachePath is null)
        {
            CacheStatusText.Text = "No r6/cache folder found -- nothing to clear.";
            return;
        }

        var confirm = MessageBox.Show(this,
            "This moves r6\\cache (including r6\\cache\\modded) to a backup folder. The game rebuilds it automatically next launch. Continue?",
            "Clear cache", MessageBoxButton.YesNo, MessageBoxImage.Question);
        if (confirm != MessageBoxResult.Yes) return;

        var backupManager = new BackupManager(gameRoot);
        var result = new CacheCleaner().ClearCache(gameRoot, backupManager);
        CacheStatusText.Text = result.Entries.Count > 0
            ? $"Cache moved to backup: {result.BackupRoot}"
            : "No r6/cache folder found -- nothing to clear.";
    }

    // ---- Full nuke --------------------------------------------------------

    private void PreviewNukeButton_Click(object sender, RoutedEventArgs e)
    {
        if (!TryGetValidatedGameRoot(out var gameRoot)) return;

        var targets = new FullNuke().PreviewWithDescriptions(gameRoot);
        NukePreviewListView.ItemsSource = targets
            .Select(t => new NukePreviewRow(t.AbsolutePath, t.Description))
            .ToList();

        _nukePreviewed = true;
        NukeSummaryText.Text = targets.Count == 0
            ? "Nothing found to remove -- this install may already be clean."
            : $"{targets.Count} item(s) will be moved to a backup folder if you confirm below.";

        UpdateNukeExecuteButtonState();
    }

    private void ConfirmNukeCheckBox_Changed(object sender, RoutedEventArgs e)
    {
        UpdateNukeExecuteButtonState();
    }

    private void UpdateNukeExecuteButtonState()
    {
        ExecuteNukeButton.IsEnabled = _nukePreviewed && ConfirmNukeCheckBox.IsChecked == true;
    }

    private void ExecuteNukeButton_Click(object sender, RoutedEventArgs e)
    {
        if (!TryGetValidatedGameRoot(out var gameRoot)) return;

        var finalConfirm = MessageBox.Show(this,
            "Last chance -- this will move every item in the preview list to a backup folder now. Continue?",
            "Confirm full removal", MessageBoxButton.YesNo, MessageBoxImage.Warning);
        if (finalConfirm != MessageBoxResult.Yes) return;

        var backupManager = new BackupManager(gameRoot);
        var result = new FullNuke().Execute(gameRoot, backupManager);

        _nukePreviewed = false;
        ConfirmNukeCheckBox.IsChecked = false;
        NukePreviewListView.ItemsSource = null;
        NukeSummaryText.Text = $"Done -- {result.Entries.Count} item(s) moved to backup.";

        var openIt = MessageBox.Show(this,
            $"Moved {result.Entries.Count} item(s) to:\n{result.BackupRoot}\n\nOpen that folder now?",
            "Done", MessageBoxButton.YesNo, MessageBoxImage.Information);
        if (openIt == MessageBoxResult.Yes)
        {
            Process.Start(new ProcessStartInfo(result.BackupRoot) { UseShellExecute = true });
        }
    }

    // ---- Restore --------------------------------------------------------

    private void RefreshBackupsButton_Click(object sender, RoutedEventArgs e)
    {
        if (!TryGetValidatedGameRoot(out var gameRoot)) return;

        var backups = new BackupManager(gameRoot).ListBackups();
        BackupsListBox.ItemsSource = backups;
    }

    private void RestoreBackupButton_Click(object sender, RoutedEventArgs e)
    {
        if (!TryGetValidatedGameRoot(out var gameRoot)) return;

        if (BackupsListBox.SelectedItem is not string backupPath)
        {
            MessageBox.Show(this, "Select a backup from the list first.", "No backup selected", MessageBoxButton.OK, MessageBoxImage.Warning);
            return;
        }

        var confirm = MessageBox.Show(this,
            $"Restore everything from:\n{backupPath}\n\nback to its original location?",
            "Confirm restore", MessageBoxButton.YesNo, MessageBoxImage.Question);
        if (confirm != MessageBoxResult.Yes) return;

        try
        {
            new BackupManager(gameRoot).Restore(backupPath);
            MessageBox.Show(this, "Restore complete.", "Done", MessageBoxButton.OK, MessageBoxImage.Information);
            RefreshBackupsButton_Click(sender, e);
        }
        catch (InvalidOperationException ex)
        {
            MessageBox.Show(this, ex.Message, "Restore failed", MessageBoxButton.OK, MessageBoxImage.Error);
        }
    }

    private record NukePreviewRow(string Path, string Description);
}
