// ==UserScript==
// @name        Zen Glyphs
// @include     main
// ==/UserScript==
(() => {
  try { window.__zenGlyphs?.dispose(); } catch {}

  const PREFS = ["zen-glyphs-library", "zen-glyphs-stroke", "zen-glyphs-nonscaling"];
  // selector -> icon file name
  const ICONS = { "#back-button": "back" };

  const sheet = new CSSStyleSheet();

  const render = () => {
    const set = Services.prefs.getStringPref(PREFS[0], "lucide");
    const stroke = Services.prefs.getStringPref(PREFS[1], "200");
    const fixed = Services.prefs.getBoolPref(PREFS[2], false) ? "-fixed" : "";
    // !important: Zen sets its own list-style-image on these buttons
    sheet.replaceSync(Object.entries(ICONS).map(([selector, name]) =>
      `${selector} { list-style-image: url("chrome://zen-glyphs/content/${set}/${name}.svg#w${stroke}${fixed}") !important; }`
    ).join("\n"));
  };

  render();
  document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
  PREFS.forEach(pref => Services.prefs.addObserver(pref, render));

  const dispose = () => {
    PREFS.forEach(pref => Services.prefs.removeObserver(pref, render));
    document.adoptedStyleSheets = [...document.adoptedStyleSheets].filter(s => s !== sheet);
    window.removeEventListener("unload", dispose);
  };
  window.__zenGlyphs = { dispose };
  window.addEventListener("unload", dispose, { once: true });
})();
