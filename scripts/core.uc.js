// ==UserScript==
// @name        Zen Glyphs - core
// @include     main
// ==/UserScript==
// Builds one stylesheet from the icon lists in icons-*.uc.js. Load order does not matter.
(() => {
  try { window.__zenGlyphs?.dispose(); } catch {}

  const GROUPS = ["toolbar", "urlbar", "menus", "settings"];
  const PREFS = [
    "zen-glyphs-library",
    "zen-glyphs-stroke",
    "zen-glyphs-nonscaling",
    ...GROUPS.map(group => `zen-glyphs-${group}-enabled`),
    "zen-tweaks-menuicon-mode",
    "zen-tweaks-historyanim-enabled",
  ];

  // Menu entries that draw their own icon, and entries showing a checkmark
  const OWN_ICON = ".menuitem-iconic, .menu-iconic";
  const CHECKED = "[checked]";

  const root = document.documentElement;
  const sheet = new CSSStyleSheet();

  // Settings icons sit inside shadow roots, which only a user sheet can reach
  const sss = Cc["@mozilla.org/content/style-sheet-service;1"]
    .getService(Ci.nsIStyleSheetService);
  let settingsUri = null;

  const setSettingsSheet = css => {
    if (settingsUri && sss.sheetRegistered(settingsUri, sss.USER_SHEET)) {
      sss.unregisterSheet(settingsUri, sss.USER_SHEET);
    }
    settingsUri = css ? Services.io.newURI(`data:text/css;charset=UTF-8,${encodeURIComponent(css)}`) : null;
    if (settingsUri && !sss.sheetRegistered(settingsUri, sss.USER_SHEET)) {
      sss.loadAndRegisterSheet(settingsUri, sss.USER_SHEET);
    }
  };

  const render = () => {
    const set = Services.prefs.getStringPref("zen-glyphs-library", "newicons");
    let stroke = Services.prefs.getStringPref("zen-glyphs-stroke", "auto");
    // New Icons are drawn at 1.5, Lucide and Tabler at 2
    if (stroke === "auto") stroke = set === "newicons" ? "150" : "200";
    const fixed = Services.prefs.getBoolPref("zen-glyphs-nonscaling", false) ? "-fixed" : "";
    const rules = [];
    const menuSelectors = [];
    const settingsRules = [];

    for (const group of GROUPS) {
      const enabled = Services.prefs.getBoolPref(`zen-glyphs-${group}-enabled`, true);
      root.setAttribute(`zen-glyphs-${group}-enabled`, enabled);
      if (!enabled) continue;

      for (const [selector, name, test] of window.zenGlyphsIcons?.[group] ?? []) {
        if (test && !test()) continue;
        const url = `url("chrome://zen-glyphs/content/${set}/${name}.svg#w${stroke}${fixed}")`;
        if (group === "settings") {
          // Here the "selector" is a list of original icon addresses
          const images = selector.map(src => `img[src="${src}"]`).join(", ");
          // Move the original picture out of view and draw ours behind it
          settingsRules.push(`${images} {
            object-position: -999px -999px !important;
            background: ${url} center / contain no-repeat !important;
            -moz-context-properties: fill, fill-opacity !important;
            fill: currentColor !important;
          }`);
          if (name === "find") {
            settingsRules.push(`input.with-icon {
              background-image: ${url} !important;
              -moz-context-properties: fill, fill-opacity !important;
            }`);
          }
          continue;
        }
        if (group === "menus") {
          menuSelectors.push(selector);
          const item = `:is(menu, menuitem):is(${selector})`;
          // Method from Context Menu Icons (MIT): paint the icon on the entry itself.
          // !important: Zen and themes set their own background and fill on menu entries.
          rules.push(`${item}:not(${OWN_ICON}, ${CHECKED}) {
            background-image: ${url} !important;
            background-repeat: no-repeat !important;
            background-origin: content-box !important;
            background-position: left center !important;
            background-size: 16px !important;
            -moz-context-properties: fill, fill-opacity !important;
            fill: currentColor !important;
          }
          ${item}:not(${OWN_ICON}, ${CHECKED}):dir(rtl) {
            background-position: right center !important;
          }
          /* Unticked checkboxes: drop the empty checkmark slot */
          ${item}:is([type="checkbox"], [type="radio"]):not([checked]) > .menu-icon {
            display: none !important;
          }
          /* Entries that already have an icon slot, such as the Back/Reload row */
          ${item}:is(${OWN_ICON}) {
            --menuitem-icon: ${url} !important;
            list-style-image: ${url} !important;
          }
          ${item}:is(${OWN_ICON}) > .menu-icon {
            content: var(--menuitem-icon) !important;
            -moz-context-properties: fill, fill-opacity;
          }
          /* App menu entries are toolbar buttons */
          toolbarbutton:is(${selector}) {
            list-style-image: ${url} !important;
            -moz-context-properties: fill, fill-opacity;
          }
          /* New Icons and Tabler have more padding than Lucide, so enlarge them a little */
          toolbarbutton:is(${selector}) > .toolbarbutton-icon {
            scale: ${set === "lucide" ? "1" : "var(--zen-glyphs-menu-icon-scale, 1.1)"};
          }`);
          continue;
        }
        // !important: Zen sets its own list-style-image on these elements
        rules.push(`${selector} {
          list-style-image: ${url} !important;
          -moz-context-properties: fill, fill-opacity;
        }`);
      }
    }
    // Make room for the icon, and keep text aligned across the same menu
    if (menuSelectors.length) {
      rules.push(`menupopup:has(> :is(menu, menuitem):is(${menuSelectors.join(", ")}))
        > :is(menu, menuitem, menucaption):not(${OWN_ICON}, ${CHECKED})
        > :is(.menu-text, .menu-highlightable-text) {
        padding-inline-start: var(--zen-glyphs-menu-text-offset, 24px) !important;
      }`);
    }
    sheet.replaceSync(rules.join("\n"));
    setSettingsSheet(settingsRules.length
      ? `@-moz-document url-prefix("about:preferences"), url-prefix("about:settings") {
        ${settingsRules.join("\n")}
      }`
      : "");
  };

  document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
  PREFS.forEach(pref => Services.prefs.addObserver(pref, render));

  const dispose = event => {
    if (event?.type !== "unload") setSettingsSheet("");
    PREFS.forEach(pref => Services.prefs.removeObserver(pref, render));
    GROUPS.forEach(group => root.removeAttribute(`zen-glyphs-${group}-enabled`));
    document.adoptedStyleSheets = [...document.adoptedStyleSheets].filter(s => s !== sheet);
    window.removeEventListener("unload", dispose);
  };
  window.__zenGlyphs = { render, dispose };
  window.addEventListener("unload", dispose, { once: true });
  render();
})();
