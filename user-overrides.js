/* user-overrides.js for arkenfox v144 - only differences. Run prefsCleaner after updating */

/*** SESSIONS / HISTORY ***/
user_pref("browser.sessionstore.max_tabs_undo", 15);
user_pref("privacy.clearOnShutdown_v2.browsingHistoryAndDownloads", true); // clear history + downloads on exit (FF136+)
user_pref("privacy.clearOnShutdown_v2.historyFormDataAndDownloads", true); // same for older Firefox / ESR
user_pref("privacy.clearOnShutdown_v2.downloads", true);

// stay logged in: Ctrl+I > Permissions > cookies > Allow (disables partitioning for that site)

/*** GPC ***/
user_pref("privacy.globalprivacycontrol.enabled", true); // replaces DNT, arkenfox keeps it off

/*** FINGERPRINTING ***/
user_pref("privacy.resistFingerprinting", false); // Cloudflare captcha loops; resets old value
user_pref("privacy.resistFingerprinting.pbmode", false);
user_pref("privacy.resistFingerprinting.letterboxing", false);

/*** DNS ***/
user_pref("network.trr.mode", 3); // DoH only; if hotel/airport Wi-Fi login fails, use 2
user_pref("network.trr.uri", "https://dns.quad9.net/dns-query");
user_pref("network.trr.custom_uri", "https://dns.quad9.net/dns-query");

/*** OTHER ***/
user_pref("browser.urlbar.suggest.topsites", false);
user_pref("browser.shell.checkDefaultBrowser", false);
user_pref("toolkit.legacyUserProfileCustomizations.stylesheets", true); // load chrome/userChrome.css (square tabs)
