# Zen Glyphs

New Icons, Lucide and Tabler icons for Zen Browser, with adjustable stroke width and non-scaling stroke.

Replaces toolbar, sidebar, address bar and Settings page icons, and adds icons to menus. The New Icons versions of some menu and Settings icons are Lucide shapes redrawn on a 16px grid.

## Adding an icon

1. Copy any file in `icons/lucide/` and replace the shapes inside `<g id="icon">`. Do the same in `icons/tabler/`, and add a 16px version to `icons/newicons/`.
2. Add `["#selector", "file-name"]` to `scripts/icons-toolbar.uc.js`, `scripts/icons-urlbar.uc.js` or `scripts/icons-menus.uc.js`.

Install with [Sine](https://github.com/CosmoCreeper/Sine) using `Zain3967/Zen-Glyphs` (JavaScript from unofficial sources must be allowed).

## Credits

- [New Icons](https://github.com/qumeqa/zen-icons) by qumeqa, used and modified with permission, see `licenses/new-icons.txt`
- [Context Menu Icons](https://github.com/Starry-AXQG/Context-Menu-Icons) by Starry-AXQG, menu icon method adapted under the MIT license, see `licenses/context-menu-icons.txt`
- [Lucide](https://lucide.dev), see `licenses/lucide.txt`
- [Tabler Icons](https://tabler.io/icons), see `licenses/tabler.txt`
