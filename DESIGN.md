# Preem Team design system

Source of truth for the look of preem.team. Read it before changing `mkdocs.yml`,
`docs/stylesheets/` or `overrides/`. It lives outside `docs/`, so it is not published.

## Ground rules

- Material for MkDocs stays. No React, no Tailwind, no build step beyond `mkdocs`.
- One scheme only: `slate` (dark). The reason is written in `mkdocs.yml`.
- Readability beats decoration. Neon is for headings, borders and actions, never body text.

## Where this came from

Made with the `ui-ux-pro-max` skill. Kept from its advice: HUD layout, one clear
primary action, one message per card, visible focus, reduced motion, 375 to 1440 px.
Not taken: its purple and rose palette, Orbitron headings and WebGL effects. The site
already has an identity (pink, cyan, yellow, Rajdhani), and 3D effects cost speed on
a docs site.

## Tokens

Defined in `docs/stylesheets/extra.css` under `:root`. Use the variable, not the hex.

| Token | Value | Use |
| --- | --- | --- |
| `--pt-neon-cyan` | `#00f6ff` | links, h1, info edges, focus ring |
| `--pt-neon-pink` | `#ff2e97` | h2, primary action, hover edge |
| `--pt-neon-yellow` | `#f4ff2e` | h3, highlights |
| `--pt-ok` | `#78ffa0` | compatibility and success status |
| `--pt-void` | `#0a0a12` | page and header base, text on pink or cyan |
| `--pt-panel` | `rgba(14, 14, 26, 0.86)` | cards, tables, hero |
| `--pt-line` | `rgba(0, 246, 255, 0.22)` | borders |
| `--pt-radius` | `0.4rem` | corners |

Type: Rajdhani for text, JetBrains Mono for code, labels and HUD chrome.
Spacing steps: 0.4, 0.8, 1.2, 1.6, 2.4 rem.
Body text is 17px: the root size is raised in `extra.css`, so size things in `rem` or `em`.

## Layout

Every page has a text column of up to `52rem`, with or without sidebars. Top-level tabs with a single
page have no left sidebar (`scripts/pt_wide.py`). Set widths in `extra.css` for the whole
site, not page by page.

## Components

- **Top bar**: no logo (the Home tab is the way back). Every tab must stay visible from `1280px` up. The tabs have the bar to themselves (one strip below it holds an open search box on the left, the figures in the middle, sign-in, Discord and Collection on the right), in the Inversionz font with every letter the same size. Corners are sharp everywhere; nothing is rounded. Page titles (h1) use the same font without the blocks; all other text keeps its own fonts. Staff get a yellow "Admin Panel" button in place of the sign-in. Page changes play a short relic glitch (`page-glitch.js`): a mild blue one, or a fuller red one on the install, update, clean and nuclear install guides; never strobing, and off for reduced motion.

- **HUD hero** (`.pt-hero`, `docs/index.md`): kicker line, title, one-sentence pitch,
  status badge, buttons. Install is primary (filled pink), Discord is secondary (outline).
- **Status badge** (`.pt-status`): game version and collection revision. It is filled in at
  build time by `scripts/pt_status.py` from the highest revision in the changelog.
  Never type a version into a page by hand.
- **Quick-start cards** (`.pt-quick`): four at most, numbered, whole card is the link.
- **Cards** (`.grid.cards`): panel background, line border, pink edge on hover.
- **Showcase grid** (`.pt-showcase-month`): 4:5 frames showing the whole picture (`object-fit: contain`, never cropped), click opens
  the full picture. Styling only, so `scripts/apply-showcase.js` keeps working.
- **Changelog**: solid panels, one divided row per change with the name in cyan.
  Styling only, so `scripts/apply-changelog.js` keeps working.
- **Keys**: write `++ctrl+a++` (renders as `<kbd>`), not backticks.
- **Paths, file names, commands**: backticks. They may wrap, so they never widen a phone.
- **Tables**: full width, scroll sideways on small screens.
- **Admonitions**: `tip` for help, `warning` for risk, `danger` for data loss.

## Checklist before merging

- Text contrast at least 4.5:1.
- Every link and button reachable by keyboard with a visible focus ring.
- No sideways page scroll at 375 px.
- Motion off under `prefers-reduced-motion`.
- Bump the `?v=` number in `mkdocs.yml` for every CSS or JS file you edit.
