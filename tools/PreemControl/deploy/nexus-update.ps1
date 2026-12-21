# Gives the bot on your server the Nexus bypass guard (rule 7) and the new-file
# watcher. Sends only those code files: never your .env, settings or data.
param(
  [Parameter(Mandatory = $true)][string]$Server,
  [string]$User = 'ubuntu',
  [string]$Bot = (Join-Path $HOME 'Documents\PreemBot-work')
)

$key = Join-Path $HOME '.ssh\preem_vps'
$target = "$User@$Server"

function Stop-Update($message) {
  Write-Host "`n$message" -ForegroundColor Red
  exit 1
}

$files = @(
  'moderation/nexusBypassGuard.js',
  'utils/siteModUpdatesPublisher.js',
  'services/NewFileWatcher.js',
  'events/messageCreate.js',
  'events/messageUpdate.js',
  'events/ready.js',
  'handlers/buttonHandlers.js',
  'services/CollectionHealthService.js'
)
foreach ($f in $files) {
  if (-not (Test-Path (Join-Path $Bot $f))) { Stop-Update "Can't find $f in $Bot" }
}

Write-Host 'Sending the update to the server...'
$package = Join-Path $env:TEMP 'preem-nexus-update.tgz'
tar -czf $package -C $Bot $files
if ($LASTEXITCODE -ne 0) { Stop-Update 'Could not pack the files.' }
$script = Join-Path $PSScriptRoot 'nexus-update.sh'
scp -i $key $package $script "${target}:"
if ($LASTEXITCODE -ne 0) { Stop-Update 'Could not copy the files to the server.' }
Remove-Item $package

ssh -t -i $key $target 'rm -rf nexus-upload && mkdir nexus-upload && tar -xzf preem-nexus-update.tgz -C nexus-upload && sudo bash nexus-update.sh nexus-upload'
if ($LASTEXITCODE -ne 0) { Stop-Update 'The update stopped. Copy the messages above to Claude.' }

Write-Host "`nDone." -ForegroundColor Green
