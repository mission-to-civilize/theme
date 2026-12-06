# Build brief: Mission to Civilize Ghost theme

## 1. What we're building

Mission to Civilize is a new, volunteer-run collective: a home for developers, designers, product managers and anyone else who wants to use technology to put good things into the world. Projects ("missions") range from weekend civic hacks to long-lived open platforms. Everything happens in the open on GitHub; chat is on Discord; the website and newsletter run on a self-hosted Ghost 6 instance.

This repo is the custom Ghost theme for that site. The first release needs to:

1. Render the approved homepage and /join page faithfully, on desktop and phones.
2. Turn visitors into newsletter subscribers (Ghost members), with clear, honest copy about what they're signing up for.
3. Handle Ghost's normal content (newsletter posts, pages) in the same visual language.
4. Be simple enough that a volunteer can clone it, run Ghost locally and change a CSS file within ten minutes.

## 2. Sources of truth

| What | Where | Notes |
|---|---|---|
| Homepage design and copy | `docs/handoff/design/home.html` | Approved "v2" homepage. Open it in a browser to see it. |
| /join design and copy | `docs/handoff/design/join.html` | Approved "Get involved" page. |
| Mobile layout | `docs/handoff/design/home-mobile.html` | **Layout only.** Its copy is the older v1 wording; where copy differs, `home.html` wins. |
| Tokens | `assets/css/tokens.css` (also `design/tokens.json`) | Colours for both light and dark (see 3c), fonts, sizes, spacing. |
| Brand rules | `docs/handoff/design/brand-book.md` | Voice, vocabulary, imagery, logo, accessibility. |
| Logo mark | `docs/handoff/design/logo-mark.svg`, `logo-mark-light.svg` | Stepped M with a raised cursor. Inline it as an SVG partial, with the blocks in `currentColor` and the cursor in `--accent-text`, so it works in both themes. |
| Images | `assets/images/` | Web-sized and ready to use. |
| Ghost theme docs | https://docs.ghost.org/themes | Check these instead of guessing. |

The design references use inline styles because they were exported from a design tool. **Don't copy the inline styles.** Rebuild them as classes in `assets/css/`, using the tokens.

## 2a. Build principles (apply to everything)

These come from the site owner and override convenience. CLAUDE.md has the working rules for each.

1. **Accessibility is a primary concern.** The target is zero accessibility issues (WCAG 2.2 AA), checked with axe, Lighthouse and the keyboard on every section. Some questions will be judgment calls. Those are **the owner's call, not the agent's**: stop, explain the options and ask.
2. **Speed.** The target is Lighthouse **100** in all four categories, on mobile, on every page type. It's a lofty goal, but results should be very close; anything under 100 is explained, and the owner decides whether it's acceptable.
3. **Mobile-first, section by section, small commits.** Build each section's mobile layout first, then larger breakpoints. Work through pages one section at a time, and commit each section on its own. No big-bang commits for whole pages, whole viewports or other large changes.
4. **IndieWeb and the fediverse.** Meet the indiewebify.me basics with microformats and `rel="me"`, and support Ghost's Social Web (ActivityPub). See section 3b.
5. **Content lives in Ghost**, judiciously. See section 3a.
6. **No repeated code.** Partials and shared classes for anything used twice.
7. **Respect the visitor's light/dark preference.** The site follows the system setting. Dark is the default and the brand's home, and light is a full, equal theme. See section 3c.

## 3. Decisions already made

- **Ghost 6, Handlebars theme, no build step.** Plain CSS and JS (with JSDoc), served as-is. Assets referenced with `{{asset}}`. See CLAUDE.md for the full rules.
- **Fonts are self-hosted.** The design uses Google Fonts families, but we don't load anything from Google. Download the variable `.woff2` files (Archivo with the width axis, Inter, JetBrains Mono) into `assets/fonts/` and commit each family's `OFL.txt` license. The `@font-face` rules are already in `tokens.css`; match their file names or update them. Subsetting to Latin is fine.
- **Content lives in Ghost, not in code (project principle).** The site owner wants simple text, link and image updates made in Ghost Admin, never through a code change. This applies to every page the site will ever have, not only the ones specced here; more pages are coming. The editor comes first, then settings, and templates last. Section 3a lays out how.
- **Routing.** Ship a `routes.yaml` in the repo root (the site owner uploads it in Ghost Admin → Settings → Labs). Target:
  ```yaml
  routes:
    /: home

  collections:
    /briefings/:
      permalink: /briefings/{slug}/
      template: index

  taxonomies:
    tag: /tag/{slug}/
    author: /author/{slug}/
  ```
  Posts (the newsletter archive) live under `/briefings/`; see open question 1 about that name. `/join/` is an ordinary Ghost **page** with the slug `join`, rendered by `page-join.hbs`, so part of its copy can be edited in Ghost's editor (see 3a).
- **Newsletter signup uses Ghost's members forms.** Mark the form with `data-members-form`, the email input with `data-members-email`, and an error element with `data-members-error`. Ghost adds `loading`, `success` or `error` classes to the form. Style all three states: a success message that says to check your inbox, and a readable error. Check the members docs (https://docs.ghost.org/themes/members) for the right `data-members-form` value for a free signup. The same partial is used on the homepage and on /join. Each page has one form, so give each input a unique `id`.
- **Navigation comes from Ghost's Navigation settings** (Settings → Navigation). The header renders the **primary** navigation and the footer renders the **secondary** navigation, so links can be added, renamed or reordered without code. The header's signal button is not a nav item: its label and link are custom settings. Set up the defaults in local Ghost to match the design: primary is Mission `/#mission`, How it works `/#sequence`, Crew `/#crew`, Missions `/#classes`; secondary is Mission, Crew, Missions, Get involved `/join/`. The footer adds GitHub and Discord links after the secondary navigation from `github_org_url` and `discord_invite_url`, so each URL lives in one place. Use root-relative URLs so they work from every page. Homepage section ids: `mission`, `sequence`, `crew`, `classes`, `join`. Document these defaults in the README so the site owner can set them up on production.
- **Card styles.** `config.card_assets` is `true`, so Ghost loads its default CSS for editor cards. Add theme styles for the image width classes (`kg-width-wide`, `kg-width-full`) and anything else gscan asks for, and restyle cards (callouts, bookmarks, buttons) to fit the dark theme.
- **Brand colours and fonts are not settings.** They're settled brand decisions, tuned as a set for contrast, and they change through `tokens.css` and a reviewed pull request. See "Style options" in section 3a.
- **Partials for anything used twice.** Any markup that appears in more than one template, or more than once on a page, is a partial: header, footer, logo, buttons, signup form, section heading (label + title), status label, post card, icons. Pass values into partials as parameters (`{{> "button" label=... url=... style="secondary"}}`) instead of copying markup with small differences. The same goes for CSS: shared patterns are shared classes driven by the tokens, not repeated declarations.

## 3a. Editable content: editor first, settings second

**Goal:** the site owner can change everything simple from Ghost Admin, with no code changes or deploys, and can create **new** pages without asking a developer. Treat this as a core requirement, not polish. It applies to every template in this theme and to every page added after this brief.

**But be judicious.** Making text editable isn't free. Custom settings are capped at 20 for the whole theme, every setting is another field in Ghost Admin, and every editable value is a place the design can break. The aim is the *right* things editable, not everything. Decide each piece of text deliberately with the test below, and record the reasoning in the milestone summary.

### The test: where does this text go?

Ask three questions: **How often will it realistically change? Who will change it? Should a change be reviewed?**

| Put it… | When | Examples |
|---|---|---|
| **In the editor** (page or post fields) | It's prose, it belongs to one page, or the page already has a natural field for it (title, excerpt, feature image with its alt text and caption, body). It costs nothing from the settings budget, so prefer it. | Page headings and intros, FAQs, the homepage hero (from a `home` page, see below), every future page. |
| **In a built-in Ghost setting** | Ghost already has a field for it. | Site title, description, favicon, social images, header and footer links (Navigation). |
| **In a custom setting** | It's short, it isn't owned by any one page's content, it will **actually** change (not "might someday"), and the editor has no natural home for it. | Links that don't exist yet (Discord, GitHub), the main call-to-action, a swappable image and its credit. |
| **In the template** | It's structural, tied to the layout or code, part of the brand voice that rarely changes, or a commitment that should only change with review (and Git history is the review). | Section labels and numbers (`01 — The mission`), form labels, the launch-sequence steps, role cards, flight rules, the "We never sell or share your address" promise, the motto. |

Rules of thumb:
- **Prefer a page field to a setting.** If a page could hold the text (title, excerpt, feature image, content), use it before spending a setting.
- **"Might change someday" isn't a reason.** Hard-coded text is one small pull request away. Make something a setting when changes are expected, or when the value doesn't exist yet (like a Discord invite).
- **No toggles for hypotheticals.** Don't add show/hide switches for sections nobody has asked to hide.
- **Policies and promises stay in code,** where changes are reviewed and recorded, unless the owner says otherwise.

### Where content lives, in order of preference

1. **The Ghost editor.** Page and post titles, excerpts, feature images and body content. Templates render `{{title}}`, `{{custom_excerpt}}`, `{{feature_image}}` and `{{content}}` wherever the design allows, instead of hard-coded text.
2. **Built-in Ghost settings.** Site title, description, publication icon (favicon), cover and social card images, and Navigation (see section 3). Use `@site` values; don't duplicate them as custom settings.
3. **Custom theme settings.** Short things the editor can't hold: links, button labels, status lines, swappable images and their credits, show/hide toggles.
4. **Templates.** Only structural or tightly designed copy the editor can't reproduce, such as the homepage's card grids.

When a design seems to need hard-coded text, first look for a way to get it from the editor: a page's title or excerpt, a toggle card, a header card. If there isn't one, say so in the milestone summary.

### Making the editor powerful enough for future pages

- **Every editor card is styled on-brand.** A page built only from cards should look like it belongs: header cards (as full-width section intros), callouts (as telemetry-style notes), buttons (as brand buttons), toggles (as FAQ rows), images at all three widths, galleries, bookmarks, signup cards, dividers, code and quotes.
- **Selectable page templates.** Besides `page.hbs` (the reading layout), add `custom-*.hbs` templates that editors pick from the Template dropdown in a page's settings. At minimum:
  - `custom-wide.hbs`: a wider content column for landing-style pages built from cards.
  - `custom-no-header.hbs`: content only, no title block, for pages that open with a header card.

  Propose others if the designs suggest them.
- **A content guide.** Write `docs/CONTENT-GUIDE.md` for non-developers: how to build a new page, which template to choose, which card produces which on-brand pattern (for example, "use a toggle card for each FAQ question"), image sizes, and the crew/Crew and voice rules from the brand book.

### The two pages in this brief

- **/join** (`page-join.hbs`) is a Ghost page. Its h1 is the page **title** ("Come aboard."), the intro paragraph is the page's **excerpt**, and the "Good to know" FAQ is the page's **content**, written as toggle cards or headings and paragraphs. Only the three "ways aboard" rows and the Becoming Crew steps are template-driven, because they're tightly designed. Their links come from settings. Seed the local page with the approved copy from `join.html`.
- **The homepage** keeps most of its structure in templates, because its grids and scale cards can't be built in the editor. Its hero comes from the editor instead of settings: create a Ghost page with the slug `home` (it isn't linked anywhere; `/` is rendered by `home.hbs`) and have `home.hbs` read it with `{{#get "pages" filter="slug:home" limit="1"}}`:
  - page **title** → the hero h1 ("Put good things into the world.")
  - page **excerpt** → the hero paragraph
  - page **feature image**, with its alt text → the hero image
  - If the page is missing or a field is empty, fall back to the approved copy and the default image from the theme.

  Seed the local `home` page with the approved copy. In M2, also propose whether the mission statement section's paragraphs could come from the `home` page's content without hurting the design.

### Custom theme settings

Constraints to design around (https://docs.ghost.org/themes/custom-settings):
- A theme can have **at most 20 custom settings**, ever, across all current and future pages. **Launch with no more than 12**, so there's room for pages that don't exist yet.
- The types are `select`, `boolean`, `color`, `image` and `text`. Text settings are single fields, good for a label, URL or one sentence, not paragraphs.
- Keys are lowercase `snake_case`, and **renaming a key later loses its saved value**, so choose names carefully.
- `"group": "homepage"` puts a setting under the Homepage tab in Ghost Admin; without a group it's site-wide. Read values with `{{@custom.key}}`.

**Proposed settings: 10 of 20.** Each one passed the test above. Defaults are the approved copy. If you think a setting should be added or removed, argue for it in the M0 summary rather than changing the list on your own.

| Key | Type | Group | Default / purpose | Why it's a setting |
|---|---|---|---|---|
| `cta_label` | text | site-wide | "Get involved". Header button and hero primary button (the theme adds the arrow). | The main call to action will be tuned as recruiting evolves. |
| `cta_url` | text | site-wide | `/#join`. Where those buttons go. | Same. |
| `discord_invite_url` | text | site-wide | Discord button and footer link. Hidden when empty. | Doesn't exist yet; invite links get rotated. |
| `github_org_url` | text | site-wide | Footer GitHub link. Hidden when empty. | Not final yet. |
| `github_contribute_url` | text | site-wide | "Browse open issues" / "Browse on GitHub". Hidden when empty. | Not final yet. Renamed from `github_issues_url` because GitHub has no org-wide issues page; it points to the org's Projects page for now. |
| `github_proposals_url` | text | site-wide | "Propose a project". Hidden when empty. | Not final yet (a Discussions category). |
| `governance_url` | text | site-wide | "How governance works" / "Read the governance doc". Hidden when empty. | Not final yet; may move between repo and site. |
| `status_text` | text | homepage | "All mission sizes cleared". The hero status line. | Meant to change: it's the "live status" voice of the site (for example, a launch or a call for help). |
| `cta_style` | select | site-wide | Options "Signal" (default) and "Outline". The style of the header button and the hero's primary button. | A pre-designed style choice (see "Style options" below). |
| `post_feed_style` | select | site-wide | Options "List" (default) and "Cards". How the briefings archive and tag/author pages show posts. | Depends on how many posts have feature images, which nobody knows yet. |

**Considered and left out:**
- Brand colours and fonts as free choices: see "Style options" below.
- The hero heading, paragraph and image: they come from the `home` page instead, which costs no settings.
- The hero eyebrow ("// No rocket required"): stable brand voice, so it's in the template.
- The signup note ("Unsubscribe anytime. We never sell or share your address."): a privacy promise that should only change with review and in step with the privacy policy, so it's in the template.
- A toggle to hide the Mission scale section: nobody has asked to hide it.
- The "How we fly" photo and its credit: the photo is final, so it's a theme asset (`assets/images/how-we-fly-shuttle.jpg`) with its credit written into the template.

### Style options: pre-designed variants, not free choices

The owner can change the *look* of things from Admin, but only by choosing between **variants designed and checked in advance**. Use `select` settings, never colour pickers, font lists or free-form style values. Each variant is a CSS modifier class driven by the tokens, such as `.button--signal` and `.button--outline`, so every option is on-brand and readable by construction. The `select` value only chooses the class (`{{#match @custom.cta_style "Outline"}}`).

**At launch:**
- **`cta_style`:** "Signal" (filled orange, the default) or "Outline" (1px border, `--text` text; see the open judgment call in 3c). It applies to the header button and the hero's primary button, through the shared button partial.
- **`post_feed_style`:** "List" (the default: mono date, Archivo title, excerpt, hairline separators) or "Cards" (a grid with feature images, square corners and hairline gaps, like the crew cards). It applies to `/briefings/`, tag and author pages through the shared post-list partial.

**Good candidates for later,** if a need shows up. Each needs every variant designed and contrast-checked first, and each has to pass the test above and count against the 20:
- An accent palette choice (for example "Signal orange" or "Visor gold"). A colour variant is a full tested set (accent, its partner for light backgrounds, and the text colour on it), not one swapped hex value.
- A choice of background treatment for the sign-up section (signal or dark).

**Not settings at all:**
- **Brand colours and fonts as free choices.** The palette is one balanced system: every pair is checked for contrast, the orange has a darker partner for light backgrounds, and the headings depend on Archivo's width axis. Raw colour or font settings would let one click break readability or the identity. Brand changes go through `tokens.css` in a reviewed pull request.
- **Ghost's accent colour** (Settings → Design & branding → Brand) is still set to `#FF5A1F`. Ghost uses it for its signup and account popup (Portal) and in newsletter emails, so they match the site. The theme itself doesn't read it.
- **Ghost's built-in Typography picker isn't supported.** If a font is picked there, Ghost loads it from an outside font service and overrides the brand fonts. Leave Typography at "Theme default". Without support, gscan and Ghost Admin show a warning that the theme doesn't support custom fonts. That's expected: note it in the README.

### Rules for every setting

- **Empty values never break the page.** An empty link setting hides its link or button; it never renders `href=""` or `#`. An empty image setting falls back to the theme's default image. An empty text setting falls back to the approved default copy in the template, or hides the element if it's optional.
- **Image settings render through `{{img_url}}`** with sizes, so uploads get resized. Every image keeps width and height to avoid layout shift. Alt text comes from a sensible default in the template, since image settings have no alt field.
- **Document every setting** in the README: a table with key, where it appears in Ghost Admin, what it controls, and its default. Include the Navigation defaults and the `join` page setup. Editor conventions go in `docs/CONTENT-GUIDE.md`.
- **Adding a setting later needs a reason.** Any future setting has to pass the test above, and the pull request should say why it can't be a page field or hard-coded. Keep a running count in the README (for example, "11 of 20 used").

## 3b. IndieWeb and the fediverse

**IndieWeb** (checks at https://indiewebify.me):

| Level | Requirement | Who does it |
|---|---|---|
| 1 | Own domain | Done (missiontocivilize.org). |
| 1 | `rel="me"` links to the org's other profiles | Theme: put `rel="me"` on links to profiles the org controls (the GitHub org from `github_org_url`, and any future social profile), and output a matching `<link rel="me">` in the head when the setting is filled in. Not on the Discord invite, since it isn't a profile. For the check to pass, the GitHub org's profile must link back to the site (owner task). |
| 2 | `h-card` on the homepage | Theme: mark up the organization on the existing header or footer markup: `h-card` with `p-name` (site title), `u-url` (site URL), `u-logo` (the logo or publication icon) and `p-note` (site description). |
| 2 | `h-entry` on posts | Theme: `post.hbs` gets `h-entry` with `p-name`, `e-content`, `p-summary` (excerpt), `u-url` (permalink), `dt-published` (`<time datetime>`), `dt-updated`, `p-author h-card`, `u-featured` (feature image) and `p-category` (tags). Post lists (`index.hbs`, tags, authors) are an `h-feed` of `h-entry` items. Use the same pattern on pages where it fits. |
| 2 | Send Webmentions | Not theme work. Ghost advertises its own Webmention endpoint automatically (it's built for Ghost's Recommendations feature), so don't add another endpoint or a service like webmention.io. Find out whether Ghost sends Webmentions for links in posts and report back. If it doesn't, it's an open question. |
| 3 | Reply contexts and showing received Webmentions | Out of scope for now. Ghost stores incoming mentions but doesn't expose them to themes. Flag it if that has changed. |

Microformats classes go on the markup that's already there. Don't add hidden or duplicate markup to carry them. Verify each page with indiewebify.me's checkers (or a microformats parser) once it's running locally.

**Fediverse** (Ghost 6 Social Web / ActivityPub):
- **Server side, not this repo:** the owner turns on Social Web and fixes routing. Ghost's ActivityPub needs four paths routed to the ActivityPub service: `/.ghost/activitypub/*`, `/.well-known/webfinger`, `/.well-known/nodeinfo` and `/.well-known/atproto-did`. Ghost's Docker setup routes them through Caddy, which the production setup currently turns off. That's tracked separately as server work.
- **Theme side:** add a "Follow on the fediverse" link that shows the site's handle (for example `@index@missiontocivilize.org`), in the footer and on /join's "ways aboard" if it fits the design. Find out whether Ghost exposes the handle or profile URL to themes. If it doesn't, propose a `fediverse_handle` text setting in the M0 summary; it would be the 11th setting.
- Locally, Social Web won't federate, so build the link and test the markup only.

## 3c. Light and dark

The site follows the visitor's system setting (`prefers-color-scheme`). **Dark is the default**, so visitors with no preference get the brand as designed; light applies when the system asks for it. The approved designs only show dark, so the light theme comes from the tokens rather than from separate mockups.

**How it's built:**
- **`tokens.css` has two layers.** *Palette* tokens are the raw brand colours. *Role* tokens say what a colour is for: `--bg`, `--text`, `--text-secondary`, `--text-label`, `--text-muted`, `--accent-fill`, `--accent-text`, `--on-accent`, `--hairline`, `--outline`, `--input-border`, `--wordmark`, `--focus`, and the `--inverse-*` set for the one contrasting band per page. The roles switch values in a single `@media (prefers-color-scheme: light)` block. **Components use role tokens only, never palette tokens,** so no component needs its own light/dark rules.
- Every role pair is contrast-checked in both themes. The ratios are noted in `tokens.css`.
- Set `color-scheme: dark light` (already in `tokens.css`) and `<meta name="color-scheme" content="dark light">`, so form controls and scrollbars match. Add a `theme-color` meta for each scheme (`#0B0D10` and `#F5F5F0`).
- **Orange in light mode:** bright orange (`--accent-fill`) stays for buttons and the full-bleed sign-up section, where dark text sits on it. Orange *text*, icons and status dots use `--accent-text`, which becomes the darker `#B33A0C` in light mode, because bright orange is only 2.85:1 on a light background.
- **The contrasting band flips.** The Launch sequence section is light in dark mode and becomes dark in light mode, via the `--inverse-*` roles.
- **The logo** uses `currentColor` for its blocks and baseline, and `--accent-text` for the cursor, so one inline SVG works in both themes (compare `logo-mark.svg` and `logo-mark-light.svg`).
- **Photos don't change.** The shuttle photo works on both.
- **The homepage hero stays dark in both themes** (owner's decision). The astronaut cutout's stepped edges read best on dark, so the hero band is a fixed dark "stage". Put the `.scheme-dark` class from `tokens.css` on the hero section and give it `background: var(--bg)`; everything inside then uses the dark roles automatically. The header above it follows the page theme as usual.
- **No manual toggle in this release.** The site simply follows the system. A toggle would need JavaScript, a remembered preference and a way to avoid a flash of the wrong theme; see open questions.
- **Not in this repo's control:** Ghost's signup popup (Portal) and newsletter emails have their own styling. Note anything that looks off in light mode in the milestone summary.

**Accessibility fix that came out of this:** form field borders in the original dark design (`#3A3F47`) are only 1.84:1 against the background, below the 3:1 that WCAG requires for identifying a form field. All inputs use `--input-border` (3.9:1 dark, 4.5:1 light).

**Judgment call still open:**
- **Outline button borders.** In dark mode the outline-button border is 1.84:1 (light: 2.94:1). The button's text already identifies it, so the border may count as decorative. Alternatively, use `--input-border` for it too, which is more visible but heavier. The owner will decide after seeing them. When the button component is built (M1), show both versions side by side in both themes in the milestone summary, use `--outline` until the owner decides, and keep the choice to a single token swap.

## 4. Templates to build

| File | Renders | Notes |
|---|---|---|
| `default.hbs` | Shared shell | `<html lang="en">`, `{{ghost_head}}`, `{{ghost_foot}}`, `{{body_class}}`, header and footer partials, CSS and the module script via `{{asset}}`. |
| `home.hbs` | `/` | The v2 homepage, one partial per section (see 5). |
| `page-join.hbs` | `/join/` | The Get involved page. Title, excerpt and content come from the `join` page (see 3a); the rest follows `join.html`. |
| `custom-wide.hbs`, `custom-no-header.hbs` | Any page that selects them | Editor-built landing pages (see 3a). |
| `index.hbs` | `/briefings/` | Required. A list of newsletter posts in the brand style: mono date labels, Archivo titles, hairline separators, Ghost pagination. |
| `post.hbs` | A post | Required. Readable article layout (about 68ch measure), feature image with caption, Ghost card support, and the signup partial at the end. |
| `page.hbs` | A Ghost page | Same reading layout as posts, without dates. Used for things like a privacy policy. |
| `tag.hbs`, `author.hbs` | Archives | Optional. Reuse `index.hbs`'s list partial. |
| `error.hbs` (or `error-404.hbs`) | Errors | On-brand: mono status line (`Status: ● Signal lost`), short message, link home. |
| `partials/` | Pieces | Anything used twice (see section 3). Suggested: `header`, `footer`, `logo`, `button`, `section-heading`, `status-label`, `signup-form`, `post-card`, `icons/*`, plus `home/*` and `join/*` folders for page sections. |

## 5. The homepage, section by section

Follow `home.html` for exact copy and layout. In order:

1. **Header:** logo partial + the site title (`@site.title`, set to "Mission to Civilize"), primary navigation, and the signal button from `cta_label` / `cta_url`.
2. **Hero:** the mono status line (`status_text`), the "// No rocket required" eyebrow, then the h1, lead paragraph and image from the `home` page (see 3a), "Get involved →" and "Find your mission" buttons, and the stepped astronaut image with its `Fig. 01` caption and the coordinates-style tag. The astronaut's stepped, transparent edges are part of the brand, so keep it on the dark ground. Load this image eagerly; lazy-load everything below the fold.
3. **Telemetry strip:** four cells (Crew, Payload, Trajectory, Cost to board) with hairline dividers. Two columns on phones.
4. **01 The mission:** large statement with a muted second clause, then two paragraphs.
5. **02 Launch sequence:** the one contrasting band (`--inverse-*` roles: light in dark mode, dark in light mode). Four steps T−03 … T−00.
6. **03 The crew:** four role cards in a grid joined by 1px hairline gaps, each with an inline SVG icon.
7. **04 Mission scale:** three cards, each with a Weekend ——● Years scale line (dot at about 8%, 50% and 92%) and a "For example" line.
8. **05 Flight rules:** the shuttle photo (`assets/images/how-we-fly-shuttle.jpg`, final) beside five numbered rules. Its credit sits on the image, written into the template: "Photo by Iván Martínez Díaz on Unsplash", with both names linked (URLs are in `home.html`). The photo is a toy-model composite, so never caption it as a real launch.
9. **06 Boarding:** the full-bleed signal section with three columns: newsletter form, Discord, GitHub. The Crew sentence in the third column stays exactly as written.
10. **Footer:** the decorative wordmark (`aria-hidden`, `--wordmark` colour), the motto "Ad astra per opera — to the stars, through work", the © line with the current year, the secondary navigation, then GitHub and Discord links from their settings. The footer's "Get involved" goes to `/join/`.

## 6. Phones and the mobile menu

Use `home-mobile.html` as the layout guide at 390px:
- The header becomes logo + a square 44px menu button with a hamburger icon.
- The hero image moves above the headline and runs edge to edge.
- Grids become single columns; the telemetry strip becomes 2 × 2; buttons go full width.
- **Menu open state** (not visible in the reference): a panel drops below the header with the primary navigation as full-width rows, each numbered (01, 02, …) right-aligned in `--text-label`, separated by hairlines, followed by the full-width CTA button. The menu button swaps to a close (×) icon. Implement it as a real `<button aria-expanded aria-controls>`. Close it on link click and on Escape. It must work without JavaScript too; a `<details>` element or a no-JS fallback that shows the links is fine.

Use a mobile-first, fluid layout with a few breakpoints. It should look right from 320px to 1440px+ wide, not just at the two reference widths.

## 7. Milestones

Stop after each one, summarize, and wait for review. Within a milestone, work and commit **one section or component at a time**, mobile layout first (see 2a). Run axe and Lighthouse at the end of each section, not just at the end of the milestone.

**M0: Running.** Move `docs/handoff/workflows/check.yml` and `deploy.yml` into `.github/workflows/` (they couldn't be written there directly), then delete the empty `docs/handoff/workflows/` folder. `npm install`; local Ghost starts with `npm run ghost:up`; the theme activates. Minimal `default.hbs`, `index.hbs`, `post.hbs`. `npm test` passes. Add all the custom settings from section 3a to `package.json` with their defaults, and set up local Ghost's Navigation to match section 3.
*Done when:* the theme activates in local Ghost, all settings appear in Ghost Admin → Settings → Design with the right groups and defaults, and gscan reports no errors.

**M1: Foundation.** In this order, one commit or more each:
1. Fonts, self-hosted, subset, with licenses and tuned fallback metrics.
2. `tokens.css` loaded and `assets/css/site.css` base styles: reset, typography, layout container, focus styles, skip link, `color-scheme` and `theme-color` metas.
3. Shared components: buttons (both `cta_style` variants plus on-signal), mono labels, status labels, section heading, hairlines.
4. The logo partial.
5. The header, mobile first, including the menu.
6. The footer, including `rel="me"` and the organization's `h-card`.

*Done when:* every page shows the correct header and footer from 320px to 1440px **in both light and dark mode**; axe reports no issues in either mode; Lighthouse is 100 (or each gap is explained) on a basic page; keyboard focus is visible everywhere; the theme makes no third-party requests (check the Network tab, and list any that Ghost itself injects).

**M2: Homepage.** `home.hbs` and its section partials, matching `home.html` and the mobile layout. Build and commit **one section at a time**, in page order: hero, telemetry strip, mission, launch sequence, crew, mission scale, flight rules, boarding (signup). Each is mobile first, then larger screens, then checked in light and dark mode with axe and Lighthouse before its commit.
*Done when:* side by side with `docs/handoff/design/home.html` at 1440px, the copy matches exactly and the layout matches closely; it works at 390px; the signup form creates a member in local Ghost and shows its success state; changing the `home` page's title, excerpt and feature image, and every homepage setting (including clearing each one), updates the page without breaking it; both `cta_style` variants look right in the header and hero; axe reports no issues; Lighthouse mobile is 100 in every category, or each gap is explained.

**M3: /join.** `page-join.hbs` and `routes.yaml`, matching `join.html`, with the title, intro and FAQ coming from the `join` page. Section by section, as in M2.
*Done when:* `/join/` renders from a Ghost page with the slug `join`; editing that page's title, excerpt and content changes the page; the footer link works; empty link settings hide their buttons.

**M4: Content templates and the editor.** `index.hbs` (briefings list), `post.hbs`, `page.hbs`, `custom-wide.hbs`, `custom-no-header.hbs`, archives, the error page, on-brand styles for every editor card, and `docs/CONTENT-GUIDE.md`.
*Done when:*
- Ghost's sample posts and a test post using every editor card (header, image at all three widths, gallery, callout, bookmark, button, toggle, signup, divider, quote, code) look on-brand and readable.
- A sample landing page built **only in the editor**, using `custom-wide.hbs` and no code changes, looks like part of the site.
- Both `post_feed_style` variants (List and Cards) look right with and without feature images.
- Posts and post lists pass indiewebify.me's `h-entry` and `h-card` checks (or a microformats parser), and the homepage passes the `h-card` and `rel="me"` checks.
- Pagination works, and gscan reports no errors. The only warning left is the expected one about custom fonts (see 3a).

**M5: Final audit.** Accessibility and speed are checked in every section along the way. This milestone re-checks the whole site together:
- **Accessibility:** a full manual pass of every page type in both light and dark mode: keyboard only, a screen reader (VoiceOver), 200% zoom, 320px width, reduced motion and contrast.
- **Performance:** Lighthouse mobile on `/`, `/join/`, `/briefings/`, a post, a page and the error page.
- **Browsers:** current Safari, Chrome and Firefox, plus iOS Safari via responsive mode.

*Done when:* axe reports zero issues on every page type; every accessibility judgment call has the owner's decision recorded; Lighthouse is 100 in every category on every page type, or each gap is explained and accepted by the owner; nothing scrolls sideways at 320px.

**M6: Repo hygiene.**
- **README:** what this is, local setup, how deploys work, how to contribute, the settings guide (every custom setting with the count used, the Navigation defaults, and the `home` and `join` page setup), and a link to `docs/CONTENT-GUIDE.md`.
- **CONTRIBUTING notes** for the theme.
- **Workflows:** confirm `.github/workflows/check.yml` runs gscan and fails on errors (adjust the command if gscan's exit code doesn't fail the job). Confirm `deploy.yml`'s exclude list keeps `docs/` and dev files out of the zip.
- **Screenshots:** add `assets/screenshot-desktop.jpg` and `assets/screenshot-mobile.jpg`, referenced from `package.json`.

*Done when:* someone new can follow the README from clone to running theme.

## 8. Open questions (ask, don't decide)

1. **Name of the post archive.** `/briefings/` matches the newsletter ("Get the briefing"). Confirm it, or say `/blog/`.
2. **Real URLs** for Discord, the GitHub org, issues, the proposals category and the governance doc. They're custom settings, so leave them empty until the owner fills them in.
3. **Mission cards** on the homepage use example projects. Keep them until there are real missions.
4. **Privacy policy page:** the signup copy promises "We never sell or share your address." There should be a privacy page to link from the footer. Flag this when you reach M4.
5. **Webmentions:** whether Ghost sends them for links in posts, and whether received ones can be shown (see 3b).
6. **Fediverse handle:** whether Ghost exposes it to themes, or whether it needs a setting (see 3b).
7. **Third-party scripts Ghost injects:** any that show up in the Network tab, such as Portal or search scripts loaded from a CDN, affect speed and privacy. List them so the server can be configured to serve them itself.
8. **A manual light/dark toggle:** not in this release (see 3c). Raise it if following the system setting turns out not to be enough.
9. **Newsletter selection:** if Ghost ends up with more than one newsletter, the signup form may need `data-members-newsletter`. Use the default newsletter for now.

## 9. Out of scope

- Anything on the server: Docker setup, Cloudflare, Mailgun, backups, Social Web routing.
- Paid memberships, donation pages and the "Support us" page.
- A dynamic mission directory. Missions are hard-coded examples for now.
- Changing the approved designs. Raise design concerns in the milestone summary instead.

## 10. Deploying (for later)

Deploys go through `.github/workflows/deploy.yml`, which uses Ghost's official GitHub Action and is switched off until the site owner:
1. creates a Custom Integration in Ghost Admin → Integrations,
2. adds its Admin API URL and Admin API key as repo secrets `GHOST_ADMIN_API_URL` and `GHOST_ADMIN_API_KEY`,
3. sets the repo variable `DEPLOY_ENABLED` to `true`.

Never ask for, print or commit these values.
