// Enable custom stylesheets
user_pref("toolkit.legacyUserProfileCustomizations.stylesheets", true);

// Disable native popovers
user_pref("widget.macos.native-popovers", false);

// Disable acrylic sidebar
user_pref("zen.theme.acrylic-sidebar", false);

// Disable acrylic urlbar
user_pref("zen.theme.acrylic-urlbar", false);

// Disable sidebar blending
user_pref("widget.macos.sidebar-blend-mode.behind-window", false);

// Disable titlebar blending
user_pref("widget.macos.titlebar-blend-mode.behind-window", false);

// Disable window vibrancy
user_pref("zen.widget.macos.window-vibrancy", false);

// Disable content corners
user_pref("zen.theme.border-radius", 0);

// Disable content gap
user_pref("zen.theme.content-element-separation", 0);

// Disable rounded view
user_pref("zen.view.experimental-rounded-view", false);

// Hardware video layer
user_pref("gfx.core-animation.specialize-video", true);

// Disable backdrop blur
user_pref("layout.css.backdrop-filter.enabled", false);

// Disable accessibility engine
user_pref("accessibility.force_disabled", 1);

// Show full URLs
user_pref("browser.urlbar.trimURLs", false);
user_pref("browser.urlbar.trimHttps", false);

// Always float urlbar
user_pref("zen.urlbar.behavior", "float");

// Custom zoom steps
user_pref("toolkit.zoomManager.zoomValues", ".2,.3,.4,.5,.6,.7,.8,.85,.9,.95,1,1.05,1.1,1.2,1.3,1.4,1.5,1.6,1.7,1.8,1.9,2,2.2,2.4,2.6,2.8,3,4,5");

// Highlight all matches
user_pref("findbar.highlightAll", true);

// Yellow match highlight
user_pref("ui.textHighlightBackground", "#FFFF00");
user_pref("ui.textHighlightForeground", "#000000");

// Orange active match
user_pref("ui.textSelectAttentionBackground", "#FF9632");
user_pref("ui.textSelectAttentionForeground", "#000000");

// Disable page translations
user_pref("browser.translations.enable", false);

// Disable WebRender layer compositor on macOS
user_pref("gfx.webrender.layer-compositor", false);

// Disable corner shape
user_pref("layout.css.corner-shape.enabled", false);

// Disable content drag
user_pref("zen.view.drag-window-from-content", false);

// Disable swipe override
user_pref("zen.widget.macos.override-system-swipe-gestures", false);

// Disable favicon glow
user_pref("zen.theme.essentials-favicon-bg", false);

// Disable window material
user_pref("zen.widget.macos.window-material", 0);

// Prefer reduced transparency
user_pref("ui.prefersReducedTransparency", 1);

// Batch texture uploads
user_pref("gfx.webrender.batched-texture-uploads", true);

// Precache WebRender shaders
user_pref("gfx.webrender.precache-shaders", true);

// Enable scissored clears
user_pref("gfx.webrender.scissored-cache-clears.enabled", true);

// Suspend background video
user_pref("media.suspend-background-video.delay-ms", 2000);

// Disable window transforms
user_pref("widget.macos.window-transforms.disabled", true);

// GPU SVG filters
user_pref("gfx.webrender.svg-filter-effects", true);

// GPU SVG images
user_pref("gfx.webrender.svg-images", true);

// Optimize WebRender shaders
user_pref("gfx.webrender.use-optimized-shaders", true);

// Core Animation pool
user_pref("gfx.webrender.compositor.surface-pool-size", 8);

// Async canvas present
user_pref("gfx.canvas.accelerated.async-present", true);

// GPU canvas strokes
user_pref("gfx.canvas.accelerated.aa-stroke.enabled", true);

// Force GPU canvas
user_pref("gfx.canvas.accelerated.force-enabled", true);

// GPU WebRender paths
user_pref("gfx.webrender.paths", true);

// GPU SVG shapes
user_pref("gfx.webrender.svg-shapes", true);

// GPU SVG text
user_pref("gfx.webrender.svg-text", true);

// Enable WebGPU support
user_pref("dom.webgpu.enabled", true);
