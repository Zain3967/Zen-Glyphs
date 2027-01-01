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
    // Customize toolbar buttons
    ['#save-page-button', "save-page"],
    ['#print-button', "print"],
    ['#find-button', "find"],
    ['#open-file-button', "open-file"],
    ['#zoom-out-button', "zoom-out"],
    ['#zoom-in-button', "zoom-in"],
    ['#cut-button', "cut"],
    ['#copy-button', "copy"],
    ['#paste-button', "paste"],
    ['#characterencoding-button', "text-encoding"],
    ['#email-link-button', "email"],
    ['#logins-button', "passwords"],
    ['#send-tab-button', "send-tab"],
    ['#panic-button', "forget"],
    ['#privatebrowsing-button', "private-window"],
    ['#firefox-view-button', "firefox-view"],
    ['#import-button', "import"],
    ['#new-window-button', "new-window"],
    ['#fullscreen-button, #fullscreen-button[checked]', "fullscreen"],
    ['#bookmarks-menu-button', "bookmarks-menu"],
    [':root:not([fxastatus="signedin"]) #fxa-toolbar-menu-button', "account"],
    ['#downloads-button, #downloads-indicator-anchor', "downloads"],
    ['#alltabs-button', "all-tabs"],
    ['#zen-create-new-button', "create-new"],
    ['#new-tab-button', "new-tab"],
    ["#share-tab-button", "share"],
  ];
  window.__zenGlyphs?.render();
})();
