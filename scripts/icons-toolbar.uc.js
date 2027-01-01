// ==UserScript==
// @name        Zen Glyphs - Toolbar icons
// @include     main
// ==/UserScript==
// Each entry: [selector, icon file name, optional test that returns false to skip it]
(() => {
  // Leave buttons alone while Zen Tweaks is styling them.
  const menuFree = () =>
    !["zen", "custom"].includes(Services.prefs.getStringPref("zen-tweaks-menuicon-mode", ""));
  const historyFree = () =>
    !Services.prefs.getBoolPref("zen-tweaks-historyanim-enabled", false);

  (window.zenGlyphsIcons ||= {}).toolbar = [
    ["#back-button", "back"],
    ["#forward-button", "forward"],
    ["#reload-button", "reload"],
    ["#stop-button", "stop"],
    ["#home-button", "home"],
    ["#sidebar-button, #zen-toggle-compact-mode", "sidebar"],
    [':root[zen-compact-mode="true"] #zen-toggle-compact-mode', "sidebar-hidden"],
    ["#zen-expand-sidebar-button", "sidebar-expand"],
    [':root[zen-sidebar-expanded="true"] #zen-expand-sidebar-button', "sidebar-collapse"],
    ["#PanelUI-menu-button", "menu", menuFree],
    ["#nav-bar-overflow-button", "overflow"],
    ["#preferences-button", "settings"],
    ["#developer-button", "developer"],
    ["#screenshot-button", "screenshot"],
    ["#library-button, #zen-library-button", "library"],
    ["#history-panelmenu", "history", historyFree],
    ["#sync-button", "sync"],
  ];
  window.__zenGlyphs?.render();
})();
