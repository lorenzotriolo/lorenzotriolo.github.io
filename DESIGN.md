# Design system: Lorenzo Triolo portfolio

Direction chosen without real-site references (UXKIN not connected): structure borrowed from common
academic/analyst portfolios, look decided from the subject (football data, statistics).
Feeling: calm, precise, a bit editorial. Not a startup page.

## Color (CSS variables in css/style.css)
| Token | Light | Dark | Role |
|---|---|---|---|
| --bg | #F4F1EA | #0E1613 | page background (paper / night pitch) |
| --surface | #FBF9F4 | #141F1A | cards |
| --ink | #14201B | #ECEAE2 | body text and headings |
| --muted | #55615A | #A3AEA7 | secondary text |
| --line | #D9D4C7 | #26342D | borders, dividers |
| --primary | #0F3D2E | #8FD9B0 | buttons, links, pitch lines |
| --on-primary | #F4F1EA | #0E1613 | text on primary |
| --accent | #D98E1F | #F0B34A | decoration only (dots, highlights) |
| --accent-ink | #8A5A00 | #F0B34A | accent used as text |

Text contrast is at least 4.5:1 in both themes. Accent is never used as body text in light mode.

## Typography
- Display: Newsreader (serif), weights 400 / 500, tight tracking.
- Body: Inter, 400 / 500 / 600, 17px base, line height 1.65, measure max 68ch.
- Labels and figures: JetBrains Mono, 12-13px, uppercase labels with letter spacing.
- Scale: 13 / 15 / 17 / 20 / 28 / clamp(36-64) / clamp(48-96).

## Spacing, shape
- 4px base scale (4, 8, 12, 16, 24, 32, 48, 72, 112). Container 1120px. Section padding 72-112px.
- Radius 6px (cards, chips), 999px (buttons). One soft shadow in light mode, borders only in dark.

## Components
- Buttons: primary (filled), secondary (outline), quiet (text link with underline). Visible focus ring (2px primary, 3px offset).
- Cards: surface + 1px line border, hover lifts border color only.
- Chips: filter buttons with aria-pressed.
- Hero visual: SVG pitch with an illustrative passing network, labeled as illustrative.

## Imagery
- No stock photos. Portrait slot reserved (to be added). Inline SVG only for the hero.
- No emoji as icons. Simple inline SVG icons for GitHub / LinkedIn / mail / download.

## Motion
- Passing-network lines draw once on load. Disabled under prefers-reduced-motion.
