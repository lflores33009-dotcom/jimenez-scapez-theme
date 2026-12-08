# Jimenez Scapez (WordPress block theme)

Black, gold and copper block theme for jimenezscapez.com. Works with the Jimenez Scapez Core plugin.

## Updates
WordPress checks this repository for a newer tagged version (for example `v1.0.3`). When one exists, Appearance > Themes shows **Update now**.

## Releasing
1. Raise `Version:` in `style.css` and `JIMENEZ_THEME_VERSION` in `functions.php`.
2. Commit to `main`, then tag the same number: `git tag v1.0.3 && git push origin v1.0.3`.

Third-party library in `lib/plugin-update-checker`: Plugin Update Checker by Janis Elsts, MIT license.
