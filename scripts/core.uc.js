// ==UserScript==
// @name        Zen Glyphs - core
// @include     main
// ==/UserScript==
// Builds one stylesheet from the icon lists in icons-*.uc.js. Load order does not matter.
(() => {
  try { window.__zenGlyphs?.dispose(); } catch {}

  const GROUPS = ["toolbar", "urlbar", "menus"];
  const PREFS = [
    "zen-glyphs-library",
    "zen-glyphs-stroke",
    "zen-glyphs-nonscaling",
    ...GROUPS.map(group => `zen-glyphs-${group}-enabled`),
    "zen-tweaks-menuicon-mode",
    "zen-tweaks-historyanim-enabled",
  ];

  const root = document.documentElement;
  const sheet = new CSSStyleSheet();

  const render = () => {
    const set = Services.prefs.getStringPref("zen-glyphs-library", "newicons");
    let stroke = Services.prefs.getStringPref("zen-glyphs-stroke", "auto");
    // New Icons are drawn at 1.5, Lucide and Tabler at 2
    if (stroke === "auto") stroke = set === "newicons" ? "150" : "200";
    const fixed = Services.prefs.getBoolPref("zen-glyphs-nonscaling", false) ? "-fixed" : "";
    const rules = [];

    for (const group of GROUPS) {
      const enabled = Services.prefs.getBoolPref(`zen-glyphs-${group}-enabled`, true);
      root.setAttribute(`zen-glyphs-${group}-enabled`, enabled);
      if (!enabled) continue;

      for (const [selector, name, test] of window.zenGlyphsIcons?.[group] ?? []) {
        if (test && !test()) continue;
        const url = `url("chrome://zen-glyphs/content/${set}/${name}.svg#w${stroke}${fixed}")`;
        if (group === "menus") {
          // Menu entries have a hidden icon slot. App menu entries are toolbar buttons.
          const item = `:is(menu, menuitem):is(${selector})`;
          rules.push(`${item} { --menuitem-icon: ${url} !important; }
          ${item}:not([type="checkbox"], [type="radio"]) > .menu-icon {
            content: var(--menuitem-icon) !important;
            display: flex !important;
            visibility: visible !important;
            -moz-context-properties: fill, fill-opacity;
          }
          toolbarbutton:is(${selector}) {
            list-style-image: ${url} !important;
            -moz-context-properties: fill, fill-opacity;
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
    sheet.replaceSync(rules.join("\n"));
  };

  document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
  PREFS.forEach(pref => Services.prefs.addObserver(pref, render));

  const dispose = () => {
    PREFS.forEach(pref => Services.prefs.removeObserver(pref, render));
    GROUPS.forEach(group => root.removeAttribute(`zen-glyphs-${group}-enabled`));
    document.adoptedStyleSheets = [...document.adoptedStyleSheets].filter(s => s !== sheet);
    window.removeEventListener("unload", dispose);
  };
  window.__zenGlyphs = { render, dispose };
  window.addEventListener("unload", dispose, { once: true });
  render();
})();
