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

## 1.1.2: estimate buttons (`inc-cta.php`)
- On a page with its own form, every estimate button goes to that form (12 service pages and the Cost guide sent people to the home page).
- Phones get a gold estimate button at the top of the page, above Call. Buttons are full width there and 17px text everywhere.
- The email address in the footer stays on one line on wide screens.
- The phone bar hides while the form or another estimate button is on screen.
- Analytics gets an `estimate_click` event with the button's words and place.

## 1.1.3: closing buttons and footer counties
- The gold phone button at the top of a page copies the words of that page's last estimate button (set by plugin 1.3.2, editable on the page), with "Free site visit and written quote. No obligation." under it.
- Footer: Salem County and Burlington County are links on their own lines.

## 1.1.8
- Footer line says South Jersey instead of Bridgeton.

## 1.1.7

Footer links the new paver patios page.

## 1.1.6

Home page night section names the services and towns and sits above the service area band. Smaller hero heading on short, narrow phones.

## 1.1.5
- The footer, 404 page, project pages and form messages say "we".
