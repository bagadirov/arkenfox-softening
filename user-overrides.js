/******
 * user-overrides.js — updated July 2026
 * Goes on top of arkenfox user.js v144 (https://github.com/arkenfox/user.js)
 *
 * Changes from your original file:
 *   - removed dead prefs that did nothing anymore (history_expire_days,
 *     cookie.lifetimePolicy, old clearOnShutdown.*/cpd.* names)
 *   - rebuilt "clear on shutdown" so it actually works now
 *   - fixed 2 settings that were weaker than arkenfox's own default
 *   - DNT -> GPC (DNT is basically dead, nobody respects it anymore)
 *   - added: DNS over HTTPS via Quad9, letterboxing
 *   - turned RFP off — it was breaking Cloudflare/captcha checks on a lot of sites
 ******/

/*** STARTUP / SESSIONS ***/

/* resume session on restart — your choice, less private than blank page but convenient */
user_pref("browser.startup.page", 3);

/* keep some "undo closed tab" history */
user_pref("browser.sessionstore.max_tabs_undo", 15);

/* don't save form/cookie data into session store — arkenfox default, your old file
 * had this turned off, fixed it back */
user_pref("browser.sessionstore.privacy_level", 2);

/* note: history_expire_days doesn't exist since Firefox 4 (2011), no working
 * replacement — if you want limited history, just clear it manually or on shutdown */

user_pref("browser.sessionstore.restore_pinned_tabs_on_demand", true);

user_pref("places.history.enabled", true); // same as Firefox default anyway, harmless

/*** TRACKING SIGNAL ***/

/* GPC instead of DNT — DNT is dead weight now, GPC is the modern signal that's
 * actually legally binding in places like California */
user_pref("privacy.globalprivacycontrol.enabled", true);

/*** CLEAR ON SHUTDOWN ***/

/* clears cache + cookies/site data when Firefox closes, keeps history and downloads.
 * want to stay logged into a site? add an exception instead of turning this whole
 * block off: padlock icon on the site > Permissions > Cookies > Allow */
user_pref("privacy.sanitize.sanitizeOnShutdown", true);
user_pref("privacy.clearOnShutdown_v2.cache", true);
user_pref("privacy.clearOnShutdown_v2.historyFormDataAndDownloads", false);
user_pref("privacy.clearOnShutdown_v2.browsingHistoryAndDownloads", false);
user_pref("privacy.clearOnShutdown_v2.downloads", false);
user_pref("privacy.clearOnShutdown_v2.formdata", true);
user_pref("privacy.clearOnShutdown_v2.cookiesAndStorage", true);
user_pref("privacy.sanitize.timeSpan", 0);

/*** FINGERPRINTING ***/

/* RFP is OFF now. It was the reason Cloudflare / Turnstile captchas looped forever
 * and never let you through — this is a known long-running issue, not just you.
 * Cloudflare's bot-check leans hard on canvas/WebGL fingerprints, and RFP blocks
 * exactly those, so it reads "no real fingerprint" as "probably a bot".
 *
 * You're not unprotected though — FPP (a lighter, less disruptive fingerprint
 * randomizer) is already on by default from ETP Strict mode in the base arkenfox
 * file, no override needed. It won't cause the captcha loops. */
// user_pref("privacy.resistFingerprinting", true);
// user_pref("privacy.resistFingerprinting.pbmode", true);

/* if some OTHER site (not Cloudflare) breaks and you still want RFP just for that
 * one, you can turn RFP back on above and exempt problem sites here instead:
 * user_pref("privacy.resistFingerprinting.exemptedDomains", "example.com,*.example.org"); */

/* letterboxing doesn't need RFP to work, and it wasn't the thing causing captcha
 * loops, so keeping it */
user_pref("privacy.resistFingerprinting.letterboxing", true);

user_pref("privacy.resistFingerprinting.block_mozAddonManager", true);

/*** DNS ***/

/* DNS over HTTPS through Quad9 — your DNS requests get encrypted, so your ISP
 * (or anyone on the network) can't see which sites you're resolving.
 * mode 3 = only use DoH, no fallback to regular DNS */
user_pref("network.trr.mode", 3);
user_pref("network.trr.uri", "https://dns.quad9.net/dns-query");

/*** MISC / PERFORMANCE (not privacy-related) ***/

user_pref("network.http.max-persistent-connections-per-server", 30); // just speed

user_pref("browser.cache.disk.enable", false); // same as arkenfox default anyway

user_pref("browser.pocket.enabled", false);
user_pref("extensions.pocket.enabled", false);

user_pref("browser.urlbar.suggest.topsites", false);

user_pref("browser.shell.checkDefaultBrowser", false);
