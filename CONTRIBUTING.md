# Contributing to the theme

Thanks for helping. Start with the [README](README.md) to get the theme running in local Ghost. This page covers how we work, how the code is laid out, and the rules every change has to meet.

## How to work

- **Branch from `main` and open a pull request.** `main` deploys to the live site, so nothing lands there without review. The gscan check must pass.
- **Small commits, one change each,** with a plain message saying what and why: "Add the error page", "Fix the menu button's focus ring". Refactors go in their own commits, never mixed with new features.
- **Mobile first.** Base styles are for the smallest screens; wider layouts are added with `min-width` media or container queries. Never build the desktop version and squeeze it down.
- **Section by section.** Build a page one section at a time: the markup and phone styles, then the wider layouts, then check it (see the checklist below) and commit.
- **Ask when it's a judgment call.** If an accessibility or design question has no clear right answer (alt text for a brand image, a borderline contrast or target size), don't decide it silently. Explain the options to the site owner, and record their decision in a code comment and in the README's "Decisions on record".

## Where things are

| Path | What's there |
|---|---|
| `*.hbs` | Page templates: `home`, `page-join`, `index` (briefings), `post`, `page`, `custom-wide`, `custom-no-header`, `tag`, `author`, `error`, `private` (the locked-site page), and `custom-components` (the component sheet) |
| `partials/` | Everything used more than once, with its parameters documented at the top. `home/` and `join/` hold those pages' sections |
| `assets/css/tokens.css` | Every colour, font, size and space, for dark and light |
| `assets/css/site.css` | All other CSS, in `@layer reset, base, layout, components, sections, content, utilities` |
| `assets/js/` | Two small ES modules: `menu.js` (the mobile menu) and `editor-cards.js` (accessibility fixes for Ghost's toggle and signup card markup) |
| `scripts/private-styles.mjs` | Writes `partials/private-styles.hbs`, the private page's inline copy of the styles and fonts. Not part of the theme zip |
| `assets/fonts/` | Self-hosted variable fonts and their licenses |
| `docs/CONTENT-GUIDE.md` | The guide for editors. Update it when you change what an editor card or template does |
| `docs/handoff/` | The original brief and the approved designs and brand book. Don't edit `design/`: those are the references we match |

## The rules

### Code
- **No build step.** Plain CSS and plain JavaScript, served as-is. No bundler, PostCSS, Sass, Tailwind, Babel, TypeScript or CSS framework. The only dependencies are dev-only test tools (gscan, Lighthouse, axe); ask before adding anything else.
- **JavaScript is plain JS with JSDoc types,** as native ES modules (`<script type="module">`), and kept small. Don't use JavaScript for anything HTML or CSS can do.
- **Don't repeat markup or styles.** Anything used in more than one place is a partial in `partials/`, with values passed as parameters (`{{> "button" label=... href=...}}`), not a copy with small differences. Shared visual patterns are shared CSS classes, or a selector added to an existing rule.
- **CSS uses the tokens.** Every colour, font, size and space comes from `tokens.css`. No hex values anywhere else.
- **Light and dark both work.** The site follows the visitor's system setting, and dark is the default. Components use the **role** tokens (`--bg`, `--text`, `--accent-text`…), never the `--palette-*` ones, so they never need their own colour-scheme rules. Check every change in both modes.
- **Keep the private page's styles current.** While the site is private, Ghost won't serve theme files to visitors without the access code, so `private.hbs` uses an inline copy of the styles and fonts, `partials/private-styles.hbs`. After changing `tokens.css`, `site.css` or `partials/fonts.hbs`, run `npm run private-styles` and commit the result. Never edit the partial by hand.
- **Reference assets with `{{asset}}`** (`{{asset "css/site.css"}}`) so Ghost adds cache-busting.
- **No third-party requests from the theme:** no Google Fonts, CDNs, analytics or embeds. Fonts are self-hosted in `assets/fonts/`.
- **Never commit local Ghost data or any secret.**

### Content
- **Content lives in Ghost, not in code.** The site owner should be able to change text, links, images and simple layout from Ghost Admin without a pull request. In order of preference:
  1. **The Ghost editor:** page and post content, titles, excerpts and feature images.
  2. **Built-in Ghost settings:** site title, description, icon, Navigation.
  3. **Custom theme settings** in `package.json`, for short values the editor has no home for and that will actually change. Ghost allows only 20 for the theme's whole life (10 are used), so a new one needs a real reason: "might change someday" isn't one.
  4. **Templates,** only for structural or tightly designed copy the editor can't reproduce, and for promises and policies whose changes should be reviewed.
- **Every setting has a sensible default,** and an empty value never breaks the page. Document new settings in the README and editor conventions in `docs/CONTENT-GUIDE.md`.
- **Editor cards are styled on-brand.** Ghost's own CSS for bookmark, button, callout, header, signup and toggle cards is switched off (`card_assets.exclude` in `package.json`), and they're styled in `site.css`. The other cards use Ghost's CSS. gscan checks that the classes of excluded cards are styled.

### Design
- **Style options are pre-designed variants.** A look-and-feel setting is a `select` that picks between variants designed in advance, built as token-driven CSS modifier classes. Never add free colour pickers or font choices.
- **Brand colours and fonts aren't settings.** They change through `tokens.css` and a reviewed pull request.
- **The brand, in short:** dark first with an equal light theme, one signal-orange accent, square corners everywhere, 1px hairline rules, a 1360px container with 40px gutters. Display type is Archivo at width 125%, uppercase; labels, navigation and buttons are JetBrains Mono, uppercase, letter-spaced; body text is Inter. Icons are inline stroke SVGs (1.5px stroke, 24px grid), never an icon font or emoji. Imagery is space-program themed, never SpaceX, and every Unsplash photo carries its credit on the image. The full brand book is `docs/handoff/design/brand-book.md`.

### Copy
- **Copy the wording exactly from the designs** (`docs/handoff/design/`). Don't rewrite or "improve" it; flag concerns instead.
- **crew vs. Crew.** Lowercase *crew* means everyone involved. Capitalized **Crew** means only the voting members listed in `CREW.md`. In uppercase labels the two look the same, so the formal meaning must always be spelled out in sentence-case text.
- **Don't call the people in the org a "community".** Say *crew*.
- **Bracketed text like `[Mission name]` is a placeholder.** Leave it bracketed until the real text is decided, and list it in your pull request.

### Accessibility
The goal is zero accessibility issues, to WCAG 2.2 AA.
- **Contrast:** text 4.5:1, or 3:1 for text 24px and larger and for UI parts such as borders and focus rings, in both light and dark mode. Form fields use `--input-border`. `--text-muted` is only for text 24px and larger; `--wordmark` only for decorative, hidden elements.
- **Semantic HTML first:** landmarks (`header`, `nav`, `main`, `footer`), one `h1` per page, headings in order, lists for lists. ARIA only where HTML can't express it.
- **Real links and buttons:** `<a href>` to go somewhere, `<button>` to do something. Every form field has a visible `<label>`. Icon-only buttons have an `aria-label`. Decorative SVGs are `aria-hidden="true"`.
- **Focus** is visible on every interactive element, using `--focus`, in a logical order, with a "Skip to content" link first.
- **Touch targets** are at least 44px. **Motion** respects `prefers-reduced-motion`. **Colour** is never the only way information is shown.
- **Reflow:** everything works from 320px wide and at 200% zoom, with no sideways scrolling or clipped text.
- **Images** have meaningful alt text, or `alt=""` if they're decorative.

### Performance
The target is 100 in all four Lighthouse categories on mobile, on every page type. Anything less needs an explanation the site owner accepts.
- **CSS:** one small stylesheet plus the tokens; nothing large inlined.
- **Fonts:** self-hosted variable `woff2`, subset to Latin, `font-display: swap`, preloading only what's above the fold.
- **Images:** responsive through `{{img_url}}` with `srcset` and `sizes`, `width` and `height` set, modern formats where Ghost provides them, lazy-loaded below the fold, and the main image of a page loaded with `fetchpriority="high"`.
- **No layout shift:** reserve space for images and anything that loads late.

### IndieWeb
- `rel="me"` on links to profiles the organization controls (the GitHub org), in the head and footer.
- The footer is the organization's `h-card`; posts are `h-entry`s and post lists are an `h-feed`.
- Microformats classes go on existing markup. Never add markup just to carry them.

## Before you open a pull request

Check every page you touched, in local Ghost:

- [ ] `npm test` reports no errors (the only expected warning is about custom fonts). It also fails if you changed the styles without running `npm run private-styles`.
- [ ] `npx @axe-core/cli <url>` reports no issues, in both light and dark mode (switch your system appearance).
- [ ] `npx lighthouse <url> --view` scores 100 in all four categories on mobile, or the pull request explains why not.
- [ ] At 320px and 1440px wide, in light and dark: nothing scrolls sideways or gets clipped. Also check 200% zoom.
- [ ] By keyboard alone: everything can be reached in a sensible order, and focus is always visible.
- [ ] Contrast, touch targets and motion follow the accessibility rules above.
- [ ] New or changed components are on the component sheet (`custom-components.hbs`; give a page the **Components** template to see it).

To test editor cards, make a draft post that uses them all. Delete your test content afterwards, and if you changed any theme settings, put them back as they were.
