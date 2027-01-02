// ==UserScript==
// @name        Zen Glyphs - Settings page icons
// @include     main
// ==/UserScript==
// Each entry: [list of original icon addresses, icon file name]
(() => {
  const B = "chrome://browser/skin/";
  const P = `${B}preferences/`;
  const N = `${B}notification-icons/`;
  const G = "chrome://global/skin/icons/";

  (window.zenGlyphsIcons ||= {}).settings = [
    // Sidebar and page headers
    [[`${B}zen-icons/settings.svg`, `${G}settings.svg`], "settings"],
    [[`${P}category-general.svg`], "tools"],
    [[`${B}fxa/avatar-empty.svg`, `${B}personal-info-16.svg`], "account"],
    [[`${B}home.svg`], "home"],
    [[`${P}category-search.svg`], "find"],
    [[`${P}category-privacy-security.svg`, `${B}controlcenter/tracking-protection.svg`], "lock"],
    [[`${B}login.svg`], "passwords"],
    [[`${G}eye.svg`], "eye"],
    [[`${B}downloads/downloads.svg`], "downloads"],
    [[`${G}cursor-arrow.svg`], "cursor"],
    [[`${P}category-accessibility.svg`], "accessibility"],
    [[`${B}translations.svg`], "translate"],
    [[`${B}permissions.svg`], "site-controls"],
    [[`${B}labs-16.svg`], "flask"],
    [["chrome://mozapps/skin/extensions/extension.svg"], "extensions"],
    [[`${G}help.svg`], "help"],
    // Section headings and rows
    [[`${B}contrast.svg`], "theme"],
    [[`${B}customize.svg`], "tools"],
    [[`${B}window.svg`, `${B}window-firefox.svg`], "new-window"],
    [[`${B}sidebar-expanded.svg`], "sidebar"],
    [[`${B}tabs.svg`, `${B}open-tabs.svg`, `${B}zen-icons/selectable/layers.svg`], "all-tabs"],
    [[`${B}lightning-bolt.svg`], "boost"],
    [[`${B}history.svg`], "history"],
    [[`${B}bookmark.svg`, `${B}bookmark-hollow.svg`], "bookmark"],
    [[`${B}sync.svg`], "sync"],
    [[`${B}import.svg`], "import"],
    [[`${B}payment-methods-16.svg`], "card"],
    [[`${N}geo.svg`], "location"],
    [[`${N}camera.svg`], "camera"],
    [[`${N}microphone.svg`], "microphone"],
    [[`${N}speaker.svg`], "volume"],
    [[`${N}desktop-notification.svg`], "bell"],
    [[`${N}autoplay-media.svg`], "play"],
    [[`${G}defaultFavicon.svg`, "chrome://devtools/skin/images/globe.svg"], "globe"],
    [[`${G}link.svg`], "link"],
    [[`${G}reload.svg`], "reload"],
    // Buttons
    [[`${G}arrow-right.svg`], "forward"],
    [[`${G}arrow-left.svg`], "back"],
    [[`${G}arrow-down.svg`], "chevron-down"],
    [[`${G}open-in-new.svg`], "external"],
    [[`${G}close.svg`], "stop"],
    [[`${G}delete.svg`], "trash"],
    [[`${G}edit-outline.svg`], "edit"],
    [[`${G}plus.svg`], "new-tab"],
    [[`${G}arrow-counterclockwise-16.svg`], "undo"],
  ];
  window.__zenGlyphs?.render();
})();
