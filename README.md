# Jimenez Scapez (WordPress block theme)

Black, gold and copper block theme for jimenezscapez.com. Works with the Jimenez Scapez Core plugin.

## Updates
WordPress checks the `main` branch of this repository. When the `Version:` line in `style.css` is higher than the installed version, Appearance > Themes shows **Update now**.

## Releasing
1. Raise `Version:` in `style.css` and `JIMENEZ_THEME_VERSION` in `functions.php` to the same new number.
2. Commit and push to `main`. No tag is needed.

Third-party library in `lib/plugin-update-checker`: Plugin Update Checker by Janis Elsts, MIT license.

## 1.1.0: Stone look

- Limestone and stone grounds across the site; the dark bands in the middle of pages are now light stone panels. Heroes stay black. Headings use Manrope.
- Paver pages (home, hardscaping, outdoor living, paver driveways, pool decking, retaining walls, water and fire features, and the town pages for paver patios, outdoor living and pool decks) lay 12 x 32 inch pavers behind the hero and show the "Lit after dark" sunset section before the closing estimate band.
- Landscape lighting gets the sunset section under a black hero. Every other page has a plain black hero.
- To change which pages get the animations, edit `jimenez_theme_paver_slugs()` in `inc-scenes.php`.
- The sunset scene is a 3D render and says so on the page.

## 1.1.1: full footer
- Footer lists all 14 services, every town and county page, the Blog and About.
- A footer saved earlier in the Site Editor hides theme updates. On the first admin page load, 1.1.1 moves that old copy to the trash (Appearance > Editor can restore it) only if it lacks the new links.
- Tables in posts get borders and scroll sideways on phones.
