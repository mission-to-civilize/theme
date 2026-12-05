# Mission to Civilize

A home for motivated developers, designers and product managers — and anyone else — who use technology to put good things out in the world.

The brand borrows the language and look of mission control: a dark-first palette (with a light theme that follows the visitor's system setting), one signal-orange accent, wide uppercase display type and monospaced telemetry labels. It is a science organization's visual voice applied to a community of builders. This system was extracted from the Mission to Civilize homepage design.

## Voice and copy

Write like a flight controller who is also a friend: short, confident, plain. The mission-control vocabulary is part of the brand — use it on purpose, in labels and headings, and keep body copy human.

- **Headings carry the theme.** "From idea to orbit." "How we fly." "Suit up. We launch together." "Every mission needs more than one specialist."
- **Labels read like telemetry.** `MTC // Mission 001`, `Status: ● Recruiting crew`, `Payload`, `Trajectory`, `Cost to board`, `T−03 … T−00`, `Fig. 01`.
- **Vocabulary map:** members → *crew*; projects → *missions* (`MTC-001`); project status → *In flight / Pre-launch / Proposal*; process → *launch sequence*; principles → *flight rules* (`R.01`); sign-up → *boarding*.
- **crew vs. Crew.** Lowercase *crew* is the casual word for everyone involved ("a crew, a launchpad and a reason"). Capitalized **Crew** means only the voting members listed in `CREW.md`, as defined in GOVERNANCE.md ("join the Crew, our voting members"). Uppercase labels and headings can't show the difference, so whenever you mean the voting members, say it in sentence-case text and name the role. Don't swap in "community" for the casual sense: it's too generic.
- **Body copy stays plain.** "Pick a problem worth solving, and write down who it helps and how you'll know." No jargon a non-engineer wouldn't follow.
- Buttons are verbs, uppercase mono, with an arrow when they take you somewhere: `Join the crew →`, `Request boarding →`.
- Motto: **Ad astra per opera** — to the stars, through work.

## Visual foundations

**Colour.** Dark-first, with an equal light theme that follows the visitor's system setting (dark is the default when there's no preference). Colours are named by **role**, not by hue, and each role has a dark and a light value, so components never need their own light/dark rules. `bg` is the page and `text` is primary text. `accent-fill` (signal orange) is the only accent fill: primary buttons and one full-bleed orange section near the end of a page, always with `on-accent` text. Orange as text, icons or status dots uses `accent-text`, which deepens to `#B33A0C` in light mode because bright orange is too faint on a light page. Once per page, the `inverse-*` roles create a contrasting band (the Launch sequence section): light in dark mode, dark in light mode. Greys are functional: `text-secondary` for paragraphs, `text-label` for mono labels, `text-muted` only for the second clause of a big headline, `hairline` for decorative rules, and `input-border` for form fields. `alt-blue` and `alt-gold` are reserved, not in use.

**Type.** Three families, all open-source (SIL OFL) and self-hosted in the theme:
- **Archivo** at width 125% (`font-stretch: 125%`), uppercase, weights 700–900 — the display voice (logo text, headings, footer wordmark). Use the variable font with the width axis (wdth 62–125).
- **Inter** 400/500/600 — body text.
- **JetBrains Mono** 400/500, uppercase, letter-spacing 0.12em — labels, nav, buttons, captions.

Display sizes are fluid: hero `clamp(48px, 7.4vw, 112px)`, sections `clamp(36px, 4.4vw, 64px)`, footer wordmark `clamp(40px, 9.4vw, 140px)`.

**Shape and space.** Square corners everywhere (`radius-none`); only status dots are round. 1px `hairline` rules divide sections and grids, like an instrument panel. Content sits in a 1360px container with 40px gutters; sections breathe with 120–140px of vertical padding. Grids are joined, not floating: crew cards share 1px hairline gaps.

**Detail layer.** Small mono labels pinned to corners and edges — figure numbers on photos, coordinate-style tags, status lines above the hero — give the science feel. Use a few per screen, not on everything.

## Imagery

- **Hero:** the cropped astronaut with its stepped, transparent silhouette (`assets/images/astronaut-hero.webp`). The steps are part of the brand shape and read best on a dark background, so the hero band stays dark in both themes, as a fixed "stage".
- **Photography:** space-program imagery — suits, launches, orbit — with NASA or NASA-era subjects. **Do not use SpaceX imagery.** Avoid Challenger and Columbia launch photos. The "How we fly." panel uses `assets/images/how-we-fly-shuttle.jpg`.
- Credit Unsplash photos on the image: `Photo by <photographer> on Unsplash`, both names linked, mono, 10px, on a dark chip (`#0B0D10` at 72% opacity) in both themes, since it sits on the photo.

## Iconography

Inline stroke SVG, 1.5px stroke, 24px viewBox, square caps, coloured `text` (or `accent-text` for the one emphasised item). Simple geometric glyphs: code brackets, crosshair circle, trajectory line, plus. No emoji, no filled icon sets.

## Logo

A stepped M with a raised cursor. The M is built from square blocks on a 5 × 4 grid in `text`; beside it, an `accent-text` cursor floats above a thin `text` baseline "pad", so it reads as typing and lifting off at once. Set it to the left of "MISSION TO CIVILIZE" in Archivo 800, width 125%, letter-spacing 0.06em, with 12px between them and no divider. Because it uses role colours, the same inline mark follows light and dark automatically; for image files, use `mtc-mark-light.svg` on light backgrounds. The cursor stays beside the M; don't move it to the end of the wordmark. The mark is in `docs/handoff/design/logo-mark.svg` (dark grounds) and `logo-mark-light.svg` (light grounds).

## Components

- **Button** — primary (`accent-fill` with `on-accent` text) and secondary (`outline` border, `text` colour), both square, mono uppercase.
- **StatusLabel** — mono telemetry line with a coloured status glyph: `●` active, `◐` pending, `○` proposed.

## Accessibility

Every text pair meets 4.5:1 in both themes, except two that are restricted: `text-muted` (3.2:1 dark, 3.6:1 light) is for 24px+ display text only, and `wordmark` is decorative and must be `aria-hidden`. Form field borders use `input-border` (at least 3:1). Status dots and icons use `accent-text`, so they stay above 3:1 in light mode. Accessibility judgment calls are the owner's to make.
