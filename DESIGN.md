# Jimenez Scapez design system (v1.0)

Landscape design and build, Bridgeton NJ. Owner Vicente Jimenez on every job. English and Spanish.
Mode: Persuade (marketing site whose one action is a free estimate). The project gallery is Experience.

## World

Night garden at dusk: obsidian ground, warm brass light, deep forest shadow. It comes from the logo
(a brass maple-leaf line on black, a white geometric wordmark, tracked brass "LANDSCAPE DESIGN") and
from where the work is seen: patios, walls and lighting in the evening, when the owner is showing the yard.
Light sections are warm limestone, the material of the pavers themselves.

## Tokens

| Token | Value | Use |
|---|---|---|
| `--ink` | #0D0C0B | Dark ground, text on light |
| `--ink-2` | #161513 | Raised dark surface |
| `--brass` | #D4B266 | Logo gold: rules, focus, accents on dark |
| `--brass-deep` | #8C6A2B | Brass for text on light (AA) |
| `--brass-grad` | #A8803A → #E7CF8B → #C99A52 | Primary button fill, hairlines, progress |
| `--forest` | #1C3328 | Shadow tone in grounds |
| `--limestone` | #F3EFE8 | Light ground |
| `--stone` | #E7E1D6 | Alternate light ground |
| `--bone` | #F2EEE7 | Text on dark |
| `--mist` | #BDB6AA | Secondary text on dark (4.5:1+ on ink) |
| `--slate` | #514C45 | Secondary text on light (4.5:1+ on limestone) |

Type: Jost variable (display 300-400 at large sizes, 500 for small headings; matches the wordmark),
Inter 400/500/600 for body and UI. Display tracks at -0.02em, never below -0.04em. Measure 65ch.

Radius: 2px on photographs' inner frame, 14px on panels, pills for buttons and chips.

## Rules

- No eyebrow labels above headings (existing `.js-eyebrow` paragraphs are hidden by the theme).
- No gradient text; emphasis is solid brass (`.js-gold-text`).
- Glass only where it does a job: the header bar, the phone call bar, the estimate panel, gallery
  controls and lightbox chrome.
- Gradients live in grounds (brass and forest light in dark sections) and in the primary button and hairlines.
- Linked service cards render as an editorial index (rows on hairlines), not a wall of boxes.
- Photographs lead. Every photo slot fills from the owner's Projects; until then it shows a quiet
  brand panel with no placeholder text for visitors (editors still see what belongs there).
- Notes marked `.js-confirm` show to logged-in editors only.

## Motion (Emil Kowalski, taste skill values)

- Ease `cubic-bezier(.2,.8,.2,1)` for UI; `cubic-bezier(.22,1,.36,1)` for entrances; never ease-in.
- Hover: buttons step 1px and press to scale .985 (90ms); linked cards lift 2px; photos zoom 1.03
  inside their frame (600ms in, 400ms out). Hover only on fine pointers.
- Hero enters once: headline lines rise from masks (700ms, 80ms apart), then lead and actions.
- Scroll: photographs reveal with a clip-path curtain (900ms) and settle from 1.06; section headings
  rise once. Cards and body text never fade in on scroll.
- Lightbox opens from the clicked photo (scale .96 + fade, 220ms), closes in 160ms.
- `prefers-reduced-motion`: everything rests visible; only opacity cross-fades remain.
