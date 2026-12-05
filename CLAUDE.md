# Mission to Civilize Ghost theme

The custom Ghost 6 theme for missiontocivilize.org. Ghost runs the whole public site: homepage, /join, pages, newsletter posts and member signups. This repo holds only the theme. The Ghost server and its config live elsewhere and are never in this repo.

The build plan, decisions and acceptance criteria are in `docs/handoff/BRIEF.md`. Read it before starting any milestone.

## Commands

| Command | What it does |
|---|---|
| `npm install` | Installs gscan (the only dependency) |
| `npm run ghost:up` | Starts local Ghost in Docker at http://localhost:2368 with this repo mounted as the theme |
| `npm run ghost:restart` | Restart Ghost. Needed after adding a new template file or changing `package.json` |
| `npm run ghost:logs` | Ghost's logs. Check here first when something doesn't render |
| `npm run ghost:down` | Stops local Ghost. Its data stays in the `ghost-content` Docker volume; `docker compose -f compose.dev.yaml down -v` wipes it |
| `npm test` | Runs gscan on the theme, and checks `partials/private-styles.hbs` is current. Must report no errors before any commit |
| `npm run private-styles` | Regenerates `partials/private-styles.hbs` (the private page's inline styles and fonts). Run after changing `tokens.css`, `site.css` or `partials/fonts.hbs` |
| `npx lighthouse <url> --view` | Lighthouse report for a page (mobile by default). Check it at the end of every section |
| `npx @axe-core/cli <url>` | Automated accessibility scan. Must be clean at the end of every section |

First run: open http://localhost:2368/ghost, create a local admin account, then Settings → Design → Change theme → activate `mission-to-civilize`. Upload `routes.yaml` in Settings → Labs, set up Settings → Navigation, and create pages with the slugs `home` and `join` (details in BRIEF.md sections 3 and 3a).

Local Ghost notes (`compose.dev.yaml`): Ghost's data lives in a named Docker volume, never inside the repo, because Ghost validates the whole theme folder and its own data would fail that check. A small entrypoint wrapper stops Ghost's startup `chown` from walking into this repo. Staff login codes by email are turned off locally because local Ghost can't send mail.

## Hard rules

- **No build step.** Plain CSS and plain JavaScript, served as-is. No bundler, PostCSS, Sass, Tailwind, Babel, TypeScript or CSS framework. The only allowed dependencies are dev-only test tools (gscan, Lighthouse, axe). Ask before adding anything else.
- **JavaScript is plain JS with JSDoc types**, as native ES modules (`<script type="module">`). Keep it small: the site is mostly static HTML.
- **Don't repeat markup or styles.** Anything used in more than one place is a partial in `partials/`, with values passed as parameters (`{{> "button" label=... url=...}}`), not a copy with small differences. Shared visual patterns are shared CSS classes. If you're about to copy a block, make it a partial or class instead.
- **CSS uses the tokens.** Every colour, font, size and space comes from `assets/css/tokens.css` custom properties. No hard-coded hex values outside tokens.css. Native nesting and `@layer` are fine.
- **Light and dark both work.** The site follows the visitor's system setting; dark is the default. Components use **role tokens only** (`--bg`, `--text`, `--accent-text`…), never `--palette-*` tokens, so they never need their own colour-scheme rules. Check every section in both modes. Details are in BRIEF.md 3c.
- **Content lives in Ghost, not in code.** This is a project-wide principle for every page, now and later, not just the ones in the brief. The site owner should be able to change text, links, images and simple layout from Ghost Admin without a pull request. In order of preference:
  1. **The Ghost editor:** page and post content, titles, excerpts and feature images. Build templates that render `{{content}}`, and style every editor card so new pages can be made in the editor alone.
  2. **Built-in Ghost settings:** site title, description, icon, Navigation.
  3. **Custom theme settings** (`package.json` → `config.custom`) for short values the editor has no home for and that will actually change: the CTA, external URLs that don't exist yet, swappable images and their credits. **Ghost allows only 20 for the whole theme, forever,** so treat them as scarce: launch with no more than 12, and never add one without the justification described in BRIEF.md 3a.
  4. **Templates,** only for structural or tightly designed copy the editor can't reproduce.

  Decide each piece of text deliberately: how often will it really change, who changes it, and should a change be reviewed? Prose and anything with a natural page field goes in the editor. Structural copy, stable brand voice, and promises or policies (reviewed through Git) stay in templates. "Might change someday" is not a reason to make something a setting. The full test is in BRIEF.md section 3a.

  Every setting has a sensible default, and an empty value never breaks the page. Document settings (with a count of how many are used) and editor conventions in the README and `docs/CONTENT-GUIDE.md`.
- **Reference assets with `{{asset}}`** (`{{asset "css/site.css"}}`) so Ghost adds cache-busting.
- **No third-party requests from the theme.** Fonts are self-hosted in `assets/fonts/`. No Google Fonts, CDNs, analytics or embeds. If Ghost itself injects third-party requests through `{{ghost_head}}` (for example Portal or search scripts from a CDN), don't hack around them in the theme: list them in the milestone summary, since fixing them is server configuration.
- **Never commit local Ghost data or any secret.** Ghost's data is in a Docker volume, outside the repo; `.ghost/` stays git-ignored in case an old setup left one behind.
- **Don't edit `docs/handoff/design/`.** Those are the approved design references. Match them; don't change them.

## Design rules

- **Style options are pre-designed variants.** Look-and-feel settings are `select` settings that choose between variants designed in advance, implemented as token-driven CSS modifier classes (for example `cta_style`: Signal / Outline). Never add free colour pickers or font choices.
- **Brand colours and fonts are not editable settings,** and the theme doesn't support Ghost's built-in Typography picker (it would load fonts from a third party and override the brand). Brand changes go through `tokens.css`. Ghost's own accent colour is set to `#FF5A1F` in Admin for Portal and emails; the theme doesn't read it. Details are in BRIEF.md 3a, "Style options".

The full brand book is `docs/handoff/design/brand-book.md`. The short version:
- Dark-first with an equal light theme, one signal-orange accent, square corners everywhere, 1px hairline rules, a 1360px container with 40px gutters.
- Display type is Archivo at `font-stretch: 125%`, uppercase. Labels, nav and buttons are JetBrains Mono, uppercase, letter-spacing 0.12em. Body is Inter.
- Icons are inline stroke SVG (1.5px stroke, 24px viewBox), never an icon font or emoji.
- Imagery is space-program themed. Never SpaceX imagery. Every Unsplash photo carries its credit on the image.

## Copy rules

- **Copy the wording exactly from the design references** (`docs/handoff/design/home.html`, `join.html`). Don't rewrite or "improve" copy; flag concerns instead.
- **crew vs. Crew.** Lowercase "crew" means everyone involved. Capitalized "Crew" means only the voting members in `CREW.md`. In uppercase labels the two look the same, so the formal meaning must always be spelled out in sentence-case text.
- **Never use the word "community"** for the people in the org.
- Bracketed text like `[Mission name]` is a placeholder. Leave it bracketed and list it in the milestone summary.

## Accessibility: a primary requirement

The goal is **zero accessibility issues**, not "mostly accessible". Target WCAG 2.2 AA.

- Text contrast 4.5:1 (3:1 for 24px+ text and for UI components), **in both light and dark mode**. Form fields use `--input-border` (3:1 or better). `--text-muted` only on 24px+ text. `--wordmark` only on decorative, `aria-hidden` elements.
- Semantic HTML first: landmarks (`header`, `nav`, `main`, `footer`), one `h1` per page, headings in order, lists for lists. ARIA only where HTML can't express it.
- Real `<a href>` for links and `<button>` for actions. Every form input has a visible `<label>`. Icon-only buttons have `aria-label`. Decorative SVGs are `aria-hidden="true"`.
- Visible focus styles on every interactive element, using `--focus`. A logical focus order and a "Skip to content" link.
- Touch targets at least 44px. Respect `prefers-reduced-motion`. No information conveyed by colour alone.
- Works from 320px wide and at 200% zoom with no horizontal scrolling or clipped text.
- Every image has meaningful alt text, or `alt=""` if it's decorative.
- Check every section with axe and Lighthouse, and by keyboard alone, before committing it.

**Judgment calls belong to the owner, not to you.** When an accessibility question has no clear right answer (for example, alt text wording for a brand image, whether a decorative element should be announced, or a design detail that's borderline on contrast or target size), don't decide it silently. Stop, explain the trade-off with the options, and ask. Record the owner's decision in the code comment or the README.

## Performance: Lighthouse 100s

The target is **100 in all four Lighthouse categories** (Performance, Accessibility, Best Practices, SEO) on every page type, measured on **mobile**. Anything below 100 needs a specific explanation in the milestone summary, and the owner decides whether it's acceptable.

- **The minimum JavaScript.** No JS for anything CSS or HTML can do. Scripts are `type="module"` (deferred by default) and small.
- **Small, non-blocking CSS.** One stylesheet (plus tokens), no unused frameworks. Inline nothing large.
- **Fonts:** self-hosted variable `woff2`, subset to Latin, `font-display: swap`, preload only the fonts above the fold, with fallback metrics tuned so text doesn't shift when they load.
- **Images:** always responsive via `{{img_url}}` with `srcset`/`sizes` and Ghost's image size config, `width` and `height` set, modern formats where Ghost provides them, lazy-loaded below the fold, and the hero image high-priority (`fetchpriority="high"`).
- **No layout shift.** Reserve space for images, embeds and anything that loads late.
- **Measure as you go,** at the end of every section, not at the end of the project.

## IndieWeb and the fediverse

The site should be a good IndieWeb citizen (use https://indiewebify.me for the checks) and work with Ghost's Social Web (ActivityPub) features. The details are in BRIEF.md section 3b. In short:
- **`rel="me"`** on links to profiles the org controls (the GitHub org, any future social profile), in the head and footer.
- **An `h-card`** for the organization on the homepage.
- **`h-entry`** markup on posts (title, content, author, published date, permalink), plus `h-feed` on post lists.
- The microformats classes go on the existing markup. Never add extra markup just to carry them.

## Working style: mobile-first, section by section, small commits

- **Mobile-first.** Base styles are for the smallest screens; larger layouts are added with `min-width` media (or container) queries. Never build the desktop version and squeeze it down.
- **Section by section.** Pages are built one section at a time (header, hero, telemetry strip, and so on). For each section: build the markup and the mobile styles, then the larger breakpoints. Then check it with axe, Lighthouse and the keyboard, and commit.
- **Small, logical commits.** One section, component or fix per commit, with a plain message saying what and why (for example, "Add hero section, mobile layout"). Never commit a whole page, a whole viewport, or a mix of unrelated changes at once. Refactors go in their own commits, separate from new features.
- **Milestones.** Work one milestone at a time from BRIEF.md. At the end of each, run `npm test`, axe and Lighthouse on every affected page, check the pages in local Ghost at 360px and 1440px, then stop and summarize:
  - what was built, and the Lighthouse scores
  - any accessibility judgment calls waiting for the owner
  - what differs from the design and why
  - placeholders and open questions
- When Ghost behaviour is unclear, check the official docs at https://docs.ghost.org/themes rather than guessing.
