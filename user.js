user_pref("toolkit.legacyUserProfileCustomizations.stylesheets", true);
user_pref("devtools.chrome.enabled", true);
user_pref("devtools.debugger.remote-enabled", true);
user_pref("browser.urlbar.trimWww", true);
// CSS backdrop-filter blur off, everywhere - websites AND Zen's own UI (the
// compact-mode sidebar glass is blur(42px) via backdrop-filter, so the sidebar
// is see-through without blur now). Off for heat: heavy sites redraw their
// blurred headers/panels on the GPU on every scroll. true to bring it back.
user_pref("layout.css.backdrop-filter.enabled", false);
user_pref("zen.view.hide-window-controls", false);
user_pref("zen.theme.content-element-separation", 0);
// user_pref("layout.css.devPixelsPerPx", 1.95);
// user_pref("zen.view.experimental-no-window-controls", true);
user_pref("widget.macos.native-popovers", false);
user_pref("widget.macos.native-context-menus", true);
user_pref("toolkit.zoomManager.zoomValues", "0.3,0.35,0.4,0.45,0.5,0.55,0.6,0.65,0.7,0.75,0.8,0.85,0.9,0.95,1,1.05,1.1,1.15,1.2,1.25,1.3,1.35,1.4,1.45,1.5,1.55,1.6,1.65,1.7,1.75,1.8,1.85,1.9,1.95,2,2.05,2.1,2.15,2.2,2.25,2.3,2.35,2.4,2.45,2.5,2.55,2.6,2.65,2.7,2.75,2.8,2.85,2.9,2.95,3,3.05,3.1,3.15,3.2,3.25,3.3,3.35,3.4,3.45,3.5,3.55,3.6,3.65,3.7,3.75,3.8,3.85,3.9,3.95,4,4.05,4.1,4.15,4.2,4.25,4.3,4.35,4.4,4.45,4.5,4.55,4.6,4.65,4.7,4.75,4.8,4.85,4.9,4.95,5");
// Urlbar: bookmarks/history before search suggestions.
// hideHeuristic must be false: when true, Firefox never inserts the first
// "Visit …" heuristic row, including bookmark-keyword matches (e.g. keyword
// "m" for Gmail). There is no pref to show that row only for keywords, so
// the "Search with…" heuristic also comes back for ordinary queries.
user_pref("browser.urlbar.showSearchSuggestionsFirst", false);
user_pref("browser.urlbar.experimental.hideHeuristic", false);
// Tab moves between results only, skipping each result's "..." menu button
// (still clickable; Shift+Delete removes a history result from the keyboard).
user_pref("browser.urlbar.resultMenu.keyboardAccessible", false);
// Cmd+T opens with an empty bar: Zen otherwise keeps what you typed (or the
// result you arrowed to) for 45s after Escape and puts it back on the next
// Cmd+T. 0 = clear right away.
user_pref("zen.urlbar.wait-to-clear", 0);
user_pref("browser.contentblocking.category", "strict");
user_pref("security.OCSP.enabled", 0);
user_pref("privacy.antitracking.isolateContentScriptResources", true);
user_pref("security.csp.reporting.enabled", false);
user_pref("security.tls.enable_0rtt_data", false);
user_pref("browser.xul.error_pages.expert_bad_cert", true);
user_pref("media.memory_cache_max_size", 65536);
user_pref("browser.sessionstore.interval", 60000);
/** SPECULATIVE LOADING ***/
user_pref("network.http.speculative-parallel-limit", 0);
user_pref("browser.newtab.preload", false);
user_pref("network.dns.disablePrefetch", true);
user_pref("network.dns.disablePrefetchFromHTTPS", true);
user_pref("browser.urlbar.speculativeConnect.enabled", false);
user_pref("browser.places.speculativeConnect.enabled", false);
user_pref("network.prefetch-next", false);
/** HTTPS-ONLY MODE ***/
user_pref("dom.security.https_only_mode", true);
user_pref("dom.security.https_only_mode_error_page_user_suggestions", true);
/** SAFE BROWSING ***/
user_pref("browser.safebrowsing.downloads.remote.enabled", false);
user_pref("extensions.getAddons.cache.enabled", false);
/** TELEMETRY ***/
// The rest of the old telemetry block is already locked off by Zen itself.
user_pref("datareporting.usage.uploadEnabled", false);
/** CRASH REPORTS ***/
user_pref("breakpad.reportURL", "");
user_pref("browser.tabs.crashReporting.sendReport", false);
/** MOZILLA UI ***/
user_pref("extensions.getAddons.showPane", false);
user_pref("extensions.htmlaboutaddons.recommendations.enabled", false);
user_pref("browser.discovery.enabled", false);
user_pref("browser.shell.checkDefaultBrowser", false);
user_pref("browser.newtabpage.activity-stream.asrouter.userprefs.cfr.addons", false);
user_pref("browser.newtabpage.activity-stream.asrouter.userprefs.cfr.features", false);
user_pref("browser.aboutConfig.showWarning", false);
user_pref("browser.startup.homepage_override.mstone", "ignore");
user_pref("browser.aboutwelcome.enabled", false);
user_pref("browser.profiles.enabled", true);

user_pref("browser.compactmode.show", true);

/** AI ***/
user_pref("browser.ml.enable", false);
user_pref("browser.ml.chat.enabled", false);
user_pref("browser.ml.chat.menu", false);
user_pref("browser.tabs.groups.smart.enabled", false);
user_pref("browser.ml.linkPreview.enabled", false);
user_pref("browser.ai.control.default", "blocked");
/** TRANSLATIONS ***/
// Built-in translator off (its URL bar icon and "Translate this page?" popup
// go with it) - pages are translated with the TWP extension instead.
user_pref("browser.translations.enable", false);
/** FULLSCREEN NOTICE ***/
user_pref("full-screen-api.transition-duration.enter", "0 0");
user_pref("full-screen-api.transition-duration.leave", "0 0");
user_pref("full-screen-api.warning.timeout", 2000);   // fullscreen banner shows 2s

/** PDF ***/
user_pref("browser.download.open_pdf_attachments_inline", true);

/** POWER ***/
// Fullscreen video in its own Core Animation layer that macOS shows directly -
// cheaper for the GPU. Firefox's default on Apple Silicon ("consistently works
// well"); the old M1 problems with it (bugs 1733148, 1738926, 1774939) were
// fixed in 2021-2022.
user_pref("gfx.core-animation.specialize-video", true);

/** MEMORY ***/
// Back/forward cache: keep at most 4 left pages in memory (default -1 = auto,
// up to 8) - "Back" is instant for the last 4 pages, further back reloads.
user_pref("browser.sessionhistory.max_total_viewers", 4);
// No per-site process isolation (Fission): the biggest RAM saving, but weaker
// protection against Spectre-type attacks between sites. Delete to restore.
// user_pref("fission.webContentIsolationStrategy", 0);
// user_pref("dom.ipc.processCount", 4);

/** NETWORK & CACHE (Betterfox "Fastfox") ***/
user_pref("browser.cache.memory.capacity", 131072); // memory cache 128 MB
// No on-disk HTTP cache (Betterfox Fastfox): fewer SSD writes. Pages
// re-fetch more often after a restart.
user_pref("browser.cache.disk.enable", false);
user_pref("network.http.max-persistent-connections-per-server", 10);
user_pref("network.http.pacing.requests.enabled", false); // don't hold back requests
user_pref("network.dnsCacheExpiration", 3600); // keep DNS answers 1 hour
user_pref("network.ssl_tokens_cache_capacity", 10240); // faster repeat TLS handshakes
// user_pref("gfx.canvas.accelerated.cache-items", 32768);
// user_pref("gfx.canvas.accelerated.cache-size", 4096);
// user_pref("gfx.content.skia-font-cache-size", 32);

/** GPU ***/
// Everything on the GPU, even where Firefox would fall back to the CPU
// (blocklisted driver, failed check). force-enabled skips those checks -
// if a site renders black/garbled or Zen crashes, delete that line first.
/*user_pref("gfx.webrender.all", true); // page drawing: WebRender on the GPU
user_pref("gfx.webrender.software", false); // never the CPU WebRender fallback
user_pref("gfx.webrender.compositor", true); // layers composited by macOS Core Animation
user_pref("gfx.webrender.compositor.force-enabled", true);
user_pref("layers.acceleration.force-enabled", true);
user_pref("media.hardware-video-decoding.enabled", true); // video decoded by the media engine
user_pref("media.hardware-video-decoding.force-enabled", true);
user_pref("gfx.canvas.accelerated", true); // <canvas> drawn on the GPU
user_pref("gfx.canvas.accelerated.force-enabled", true);
user_pref("webgl.force-enabled", true);
user_pref("dom.webgpu.enabled", true);
*/
/** LOOK ***/
// Translucent window (desktop blurred behind Zen). Was off because it made
// scrolling lag; back on now that the page clip-path mask is gone (see
// userChrome.css) - set to false if the lag or heat returns.
user_pref("zen.widget.macos.window-vibrancy", false);
// Let the translucent window show through the sidebar/toolbars. Without it
// Zen paints them fully opaque (alpha 1) even with vibrancy on; with it the
// toolbar base is drawn at alpha 0.6 (ZenGradientGenerator.mjs).
user_pref("zen.theme.acrylic-sidebar", false);
user_pref("zen.theme.acrylic-urlbar", false);

/**NAVIGATION**/
user_pref("browser.backspace_action", 0);

// Battery: no blurred favicon backdrop under the selected Essential
user_pref("zen.theme.essentials-favicon-bg", false);

// Arc-style find highlights (jan-voe/zen-arc-findbar): all matches yellow,
// the current match orange. Applied on every start; change here or in about:config.
user_pref("findbar.highlightAll", true);
user_pref("ui.textHighlightBackground", "#FFFF00");
user_pref("ui.textHighlightForeground", "#000000");
user_pref("ui.textSelectAttentionBackground", "#FF9632");
user_pref("ui.textSelectAttentionForeground", "#000000");

user_pref("full-screen-api.macos-native-full-screen", false);
/** SCROLL SMOOTHNESS: same compositing path as Firefox on macOS **/
// Native compositor = Core Animation layers (Firefox and Zen default on macOS).
// false made WebRender redraw and present the WHOLE window every frame
// (no partial updates) - the main reason scrolling was choppier than in
// Firefox and drew more power. The "false" tip from Zen issue #9290 comes
// from a Windows/NVIDIA bug (bugzilla 1642269), not macOS.
//   https://mozillagfx.wordpress.com/2019/10/22/dramatically-reduced-power-usage-in-firefox-70-on-macos-with-core-animation/
user_pref("gfx.webrender.compositor", true);
user_pref("gfx.webrender.compositor.force-enabled", false); // Firefox default
// ProMotion back to 120 Hz like Firefox (0 = display rate; overrides the 60
// left in prefs.js from about:config). Idle pages draw no frames, so 120 Hz
// costs extra only while scrolling/animating. Set 60 to save battery.
user_pref("widget.macos.sidebar-blend-mode.behind-window", false); // no blending with what is behind the window
user_pref("widget.macos.titlebar-blend-mode.behind-window", false);

/** SMOOTH SCROLL **/
// Betterfox Instant Scrolling is the option recommended for 60 Hz:
//   https://github.com/yokoffing/Betterfox/blob/main/Smoothfox.js
// Zen skips Smoothfox wheel/MSD prefs on macOS (native APZ trackpad):
//   https://github.com/yokoffing/Betterfox/blob/main/zen/user.js
//   https://github.com/zen-browser/desktop (prefs/smoothscroll.yaml, !XP_MACOSX)
// Instant's mousewheel.default.delta_multiplier_y=275 is for Windows/Linux
// mice and would make the Mac trackpad too fast, so the default 100 is kept.
user_pref("apz.overscroll.enabled", true);
user_pref("general.smoothScroll", true);
// user_pref("general.smoothScroll.msdPhysics.enabled", true);
// Instant for programmatic scrolls (scrollIntoView). Zen's urlbar calls
// scrollIntoView({behavior:"smooth"}) when the highlight wraps; CSS cannot
// override that. Trackpad/wheel/page/line scrolling stays smooth.
user_pref("general.smoothScroll.other", false);
user_pref("zen.view.experimental-rounded-view", false);
// Same as macOS "Reduce Motion": Zen skips Glance/space/urlbar motion
// (gReduceMotion). Pages also see prefers-reduced-motion.
user_pref("ui.prefersReducedMotion", 1);
// Compact mode: no slide of the page when the sidebar appears or hides.
user_pref("zen.view.compact.animate-sidebar", false);

// Remove the frame around web content (rounded clip breaks WebRender picture caching -> laggy scroll, extra power)
user_pref("zen.theme.border-radius", 0);

/** SHELL vs PAGE: keep Zen's UI from touching the web content area **/
// Research 2026-11-28 (Zen 1.24.3b omni.ja + zen-browser/desktop source):
//   https://github.com/zen-browser/desktop/issues/6302  (picture caching)
//   https://github.com/zen-browser/desktop/blob/dev/src/zen/common/sys/ui/ZenProgressBar.sys.mjs
//   https://github.com/zen-browser/desktop/blob/dev/src/widget/cocoa/nsCocoaWindow-mm.patch
// Loading pill: Zen inserts an animated element INSIDE the page's container
// (.browserSidebarContainer) while a tab loads, with an infinite pulse
// animation on top of the page. Firefox has nothing there. The reload/stop
// button still shows loading. true to bring it back.
user_pref("zen.view.enable-loading-indicator", true);
// Only switches the native vibrancy material (already off) to follow window
// focus and repaints the app background on every focus change. Firefox parity.
user_pref("zen.view.grey-out-inactive-windows", false);
// Startup fade-in: Zen sets opacity:0 on #browser children (the page area
// included) and animates it back at launch. Startup only; no fade at launch now.
user_pref("zen.watermark.enabled", false);

// URLBAR: bookmarks first
user_pref("places.frecency.bookmarkVisitBonus", 500);
user_pref("places.frecency.unvisitedBookmarkBonus", 500);

user_pref("browser.urlbar.maxRichResults", 12);

// SIDEBAR: no dimmed icons for unloaded tabs
user_pref("browser.tabs.fadeOutExplicitlyUnloadedTabs", false);
user_pref("browser.tabs.fadeOutUnloadedTabs", false);
