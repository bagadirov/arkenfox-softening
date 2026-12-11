#!/usr/bin/env bash
# macOS only. Turns off Firefox Nova (crappy rounded UI) with autoconfig. Works in ~FF162 while the old UI code still exists.
# Usage: sh disable-nova.sh        -> install
#        sh disable-nova.sh undo   -> remove

set -e
RES="/Applications/Firefox.app/Contents/Resources"
[ -d "$RES" ] || { echo "Firefox.app not found in /Applications"; exit 1; }

if [ "$1" = "undo" ]; then
    rm -f "$RES/defaults/pref/autoconfig.js" "$RES/mozilla.cfg"
    echo "Removed. Quit Firefox and open it again."
    exit 0
fi

mkdir -p "$RES/defaults/pref"

printf '%s\n' \
    '// autoconfig' \
    'pref("general.config.filename", "mozilla.cfg");' \
    'pref("general.config.obscure_value", 0);' \
    > "$RES/defaults/pref/autoconfig.js"

printf '%s\n' \
    '// first line must be a comment' \
    'unlockPref("browser.nova.enabled");' \
    'lockPref("browser.nova.enabled", false);' \
    > "$RES/mozilla.cfg"

echo "Done. Quit Firefox and open it again."
echo "If Nova comes back after a Firefox update, run this script again."
