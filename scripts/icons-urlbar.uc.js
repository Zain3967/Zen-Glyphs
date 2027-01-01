// ==UserScript==
// @name        Zen Glyphs - Address bar icons
// @include     main
// ==/UserScript==
// Each entry: [selector, icon file name, optional test that returns false to skip it]
(() => {
  const box = '#identity-box[pageproxystate="valid"]';

  (window.zenGlyphsIcons ||= {}).urlbar = [
    [`${box}:is(.verifiedDomain, .mixedActiveBlocked) #identity-icon`, "lock"],
    [`${box}:is(.notSecure, .mixedActiveContent, .httpsOnlyErrorPage) #identity-icon`, "lock-open"],
    ["#zen-site-data-icon-button image", "site-controls"],
    ["#reader-mode-button-icon, #zen-site-data-header-reader-mode", "reader"],
    ["#translations-button-icon", "translate"],
    ["#star-button, #zen-bookmark-button, #zen-site-data-header-bookmark", "bookmark"],
    ["#star-button[starred]", "bookmark-filled"],
    ["#zen-copy-current-url-button, #zen-copy-url-button image", "link"],
    ["#zen-site-data-header-share", "share"],
    ["#zen-site-data-header-screenshot", "screenshot"],
    ["#zen-site-data-header-boost", "boost"],
    ["#zen-site-data-actions", "more"],
  ];
  window.__zenGlyphs?.render();
})();
