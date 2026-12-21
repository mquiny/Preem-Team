#!/usr/bin/env bash
# Gives the bot the Nexus bypass guard (rule 7) and the new-file watcher. Run by
# nexus-update.ps1. Changes only the files below, keeps copies of the old ones,
# and puts them back if the bot doesn't stay running.
set -euo pipefail

NEW="$(cd "$1" && pwd)"
BOT=/home/container
# The new files go first: the others load them.
FILES="moderation/nexusBypassGuard.js
utils/siteModUpdatesPublisher.js
services/NewFileWatcher.js
events/messageCreate.js
events/messageUpdate.js
events/ready.js
handlers/buttonHandlers.js
services/CollectionHealthService.js"

# What each file looked like before the update, ignoring Windows line endings.
# The bypass guard and the site publisher are new, so they have no entry.
declare -A BEFORE=(
  [services/NewFileWatcher.js]=6f6fd30b74f3e20782578664bf8ccb841c8775c062fe67b851737aa9fef948f1
  [events/messageCreate.js]=e2a9cef7e1cb8f71cac8529864bd60aa7bd2480202814b98dd0f0ff56c045466
  [events/messageUpdate.js]=0037399576102f6496380405793c1ea3b81852e6623cf549b0115cbc9fbec0cc
  [events/ready.js]=8a70d25f05b925236fd52d02af962c505292e5faebed1c95e3517ca95c61af31
  [handlers/buttonHandlers.js]=79c7b1c8575f702be8b5f00a2a8cec39b46e9ae95162bec48fa97253bb324681
  [services/CollectionHealthService.js]=b886f43e92c896dee45c97dbe349594de0af4c9ab6082e54345620449aa53464
)

if [ "$(id -u)" != 0 ]; then
  echo "Run this with sudo." >&2
  exit 1
fi

fingerprint() { tr -d '\r' < "$1" | sha256sum | cut -d' ' -f1; }

# The new code relies on these, which earlier updates put on the server.
missing=
[ -f "$BOT/utils/botDeletions.js" ] || missing="$missing utils/botDeletions.js"
[ -f "$BOT/utils/permissions.js" ] || missing="$missing utils/permissions.js"
grep -q DEV_IDS "$BOT/moderation/devPingGuard.js" 2>/dev/null || missing="$missing moderation/devPingGuard.js"
if [ -n "$missing" ]; then
  echo "Nothing was changed. The server's bot is missing something this update needs:"
  printf '  %s\n' $missing
  echo "Copy this message to Claude."
  exit 1
fi

# Stop if the server's bot has changes this update would write over.
different=
for f in $FILES; do
  [ -f "$NEW/$f" ] || { echo "Missing from the upload: $f" >&2; exit 1; }
  node --check "$NEW/$f"
  if [ -L "$BOT/$f" ]; then
    different="$different $f"
  elif [ -f "$BOT/$f" ]; then
    now="$(fingerprint "$BOT/$f")"
    # NewFileWatcher.js: the version deployed last time (it has the tidy scan
    # summary) is also fine, even if its fingerprint isn't recorded here.
    earlier=
    if [ "$f" = services/NewFileWatcher.js ] && grep -q SUMMARY_PAGE_CHARS "$BOT/$f" && ! grep -q siteModUpdatesPublisher "$BOT/$f"; then earlier=1; fi
    [ -n "$earlier" ] || [ "$now" = "${BEFORE[$f]:-}" ] || [ "$now" = "$(fingerprint "$NEW/$f")" ] || different="$different $f"
  elif [ -n "${BEFORE[$f]:-}" ]; then
    different="$different $f"
  fi
done
if [ -n "$different" ]; then
  echo "Nothing was changed. These files on the server aren't what was expected:"
  printf '  %s\n' $different
  echo "Copy this message to Claude."
  exit 1
fi

KEEP="/var/backups/ncrbot-code-$(date +%Y%m%d-%H%M%S)"
for f in $FILES; do
  if [ -f "$BOT/$f" ]; then
    install -D -m 600 "$BOT/$f" "$KEEP/$f"
  fi
done
for f in $FILES; do
  install -o ncrbot -g ncrbot -m 644 "$NEW/$f" "$BOT/$f"
done

echo "Restarting the bot and watching it for 20 seconds..."
systemctl restart ncrbot
sleep 20
if ! systemctl is-active --quiet ncrbot || [ "$(systemctl show -p NRestarts --value ncrbot)" != 0 ]; then
  journalctl -u ncrbot --since '-30s' --no-pager -o cat | tail -n 15
  for f in $FILES; do
    if [ -f "$KEEP/$f" ]; then
      install -o ncrbot -g ncrbot -m 644 "$KEEP/$f" "$BOT/$f"
    else
      rm -f "$BOT/$f"
    fi
  done
  systemctl restart ncrbot
  echo
  echo "The bot didn't stay running, so the old files are back. Copy the lines above to Claude."
  exit 1
fi

echo "The bot is updated and running."
echo "The first full scan of Preem Edition starts with the next hourly check and takes about a day."
