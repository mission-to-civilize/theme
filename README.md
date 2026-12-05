# Mission to Civilize Ghost theme

The theme for [missiontocivilize.org](https://missiontocivilize.org). Ghost 6 runs the whole public site: the homepage, `/join/`, pages, the briefings (newsletter posts) and member signups. This repo holds only the theme; the Ghost server and its configuration live elsewhere.

- Plain Handlebars, CSS and JavaScript, with no build step: what's in the repo is what Ghost serves.
- Dark first with an equal light theme, following each visitor's system setting.
- Built to WCAG 2.2 AA, and to Lighthouse 100 on mobile.
- Self-hosted fonts and no third-party requests from the theme.

Writing posts and building pages in Ghost Admin is covered in the **[content guide](docs/CONTENT-GUIDE.md)**. This README covers running, configuring and deploying the theme.

## Run it locally

You need [Docker](https://www.docker.com/) and [Node.js](https://nodejs.org/) (the current LTS).

```sh
git clone https://github.com/mission-to-civilize/theme.git
cd theme
npm install          # installs gscan, the theme checker (the only dependency)
npm run ghost:up     # starts Ghost 6 at http://localhost:2368 with this folder as a theme
```

Then, once:

1. Open http://localhost:2368/ghost and create a local admin account.
2. **Settings → Design & branding → Change theme:** activate `mission-to-civilize`.
3. Do the [Ghost setup](#ghost-setup) below, as you would on the live site.

Edits to `.hbs`, CSS and JS show on the next page load. Restart Ghost after adding a new template file or changing `package.json`.

| Command | What it does |
|---|---|
| `npm run ghost:up` | Starts local Ghost in Docker |
| `npm run ghost:restart` | Restarts it (new templates, `package.json` changes) |
| `npm run ghost:logs` | Ghost's logs: look here first when a page doesn't render |
| `npm run ghost:down` | Stops it. The data stays in the `ghost-content` Docker volume; `docker compose -f compose.dev.yaml down -v` wipes it |
| `npm test` | Runs gscan, and checks the private page's copy of the styles is current. It must report no errors |
| `npm run private-styles` | Refreshes that copy. Run it after changing `tokens.css`, `site.css` or `partials/fonts.hbs` (see [Private mode](#private-mode)) |

Local Ghost can't send email, so signup forms show Ghost's error message locally. That's expected. Staff login codes by email are turned off locally for the same reason.

## Ghost setup

Do this once on each site (local and live).

### Routes

Upload `routes.yaml` from this repo in **Settings → Labs → Routes**. It sets the homepage to `home.hbs` and puts the posts under `/briefings/`. It isn't part of the theme zip, so upload it again whenever it changes.

### Navigation

**Settings → Navigation.** Use root-relative URLs so they work from every page.

| Menu | Label | URL |
|---|---|---|
| Primary (header) | Mission | `/#mission` |
| | How it works | `/#sequence` |
| | Crew | `/#crew` |
| | Missions | `/#classes` |
| Secondary (footer) | Mission | `/#mission` |
| | Crew | `/#crew` |
| | Missions | `/#classes` |
| | Get involved | `/join/` |

The header's orange button isn't a menu item: it comes from the `cta_*` settings below. The footer adds GitHub and Discord after the secondary menu, from their settings.

### Pages

| Slug | What it feeds |
|---|---|
| `home` | The homepage hero: the page **title** is the heading, the **excerpt** the paragraph under it, and the **feature image** (with its alt text and caption) the photo. It isn't linked anywhere. Without it, the hero uses the approved copy and photo built into the theme. |
| `join` | `/join/`: the **title** ("Come aboard."), the **excerpt** (the intro) and the **content**, the "Good to know" questions, each one a Heading 3 followed by its answer. |
| `briefings` (optional) | Its title and excerpt become the heading and intro of the `/briefings/` list. |
| `components` (optional, for developers) | With the **Components** template, a sheet of every theme component. |

### Built-in settings the theme uses

- **Title and description** (Settings → General): the site title appears in the header, footer and microformats; the description is the homepage's meta description.
- **Publication icon** (Settings → Design & branding → Brand): the favicon.
- **Accent colour** (Settings → Design & branding → Brand): set it to `#FF5A1F` so Portal and emails match. The theme itself doesn't read it.
- **Members / Portal** must be on for the signup forms to work.

### Private mode

Before launch, the site can be locked: **Settings → General → Make this site private**, with an access code. Every address then shows the theme's private page (`private.hbs`): "Get the briefing", the newsletter signup (members can still sign up while the site is locked), and the access code field. A right code takes the visitor to the page they asked for.

While the site is private, Ghost won't serve the theme's own files (CSS, fonts, scripts) to anyone without the code, so the private page carries all the styles and fonts inline. That copy is `partials/private-styles.hbs`, written by `npm run private-styles` from `tokens.css`, `site.css` and `partials/fonts.hbs`. Don't edit it by hand; `npm test` fails while it's out of date.

Locally, Ghost runs on plain HTTP and Chrome refuses its access cookie, so a right code sends you back to the private page. On HTTPS (staging and live) it works.

### Theme settings

**Settings → Design & branding → Site-wide** (and **Homepage**). The theme uses **10 of the 20** custom settings Ghost allows. New ones need a reason (see `docs/handoff/BRIEF.md`, section 3a). Every setting has a default, and an empty link hides whatever uses it.

| Setting | Type | Controls | Default |
|---|---|---|---|
| `cta_label` | text | The header's orange button label (the arrow is added) | Get involved |
| `cta_url` | text | Where that button goes | `/join/` |
| `cta_style` | select | That button's look: Signal (filled orange) or Outline | Signal |
| `discord_invite_url` | text | Discord invite: footer link and "Join the Discord" buttons | empty (hidden) |
| `github_org_url` | text | GitHub organization: footer link and `rel="me"` | empty (hidden) |
| `github_issues_url` | text | "Browse on GitHub" / "Browse open issues" | empty (hidden) |
| `github_proposals_url` | text | "Propose a project" (GitHub Discussions) | empty (hidden) |
| `governance_url` | text | "How governance works" link | empty (hidden) |
| `post_feed_style` | select | How `/briefings/`, tag and author pages list posts: List (date, title, excerpt) or Cards (a grid with feature images) | List |
| `status_text` (Homepage) | text | The status line at the top of the homepage hero | All mission sizes cleared |

Brand colours and fonts aren't settings: they live in `assets/css/tokens.css`, tuned together for contrast in both themes, and change through a reviewed pull request.

## Deploys

Pushing to `main` deploys the theme to the live site with GitHub Actions (`.github/workflows/deploy.yml`), using Ghost's official deploy action. It zips the theme without the dev files (docs, workflows, this README, the local Docker setup), uploads it and activates it.

Deploys are switched off until the site is ready. To switch them on:

1. In Ghost Admin, **Settings → Integrations → Add custom integration** (name it "GitHub deploys").
2. In the GitHub repository, **Settings → Secrets and variables → Actions**:
   - Secrets: `GHOST_ADMIN_API_URL` (the integration's API URL) and `GHOST_ADMIN_API_KEY` (its Admin API key).
   - Variables: `DEPLOY_ENABLED` = `true`.

You can also deploy by hand from the Actions tab (**Deploy theme → Run workflow**), or upload a zip in **Settings → Design & branding → Change theme → Upload theme**.

Every pull request and push to `main` runs gscan (`.github/workflows/check.yml`); it fails on any gscan error.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md): how we work, and the rules the theme is built to (code, content, design, copy, accessibility, performance). The original plan is in [docs/handoff/BRIEF.md](docs/handoff/BRIEF.md). The approved designs and brand book are in `docs/handoff/design/`.

## Decisions on record

Choices the site owner made where the guidelines left room. The code comments at each place give the details.

**Accessibility and design**
- The homepage hero is a fixed dark "stage" in both themes: the astronaut cutout's stepped edges read best on dark.
- The hero photo's credit sits where the design had the "[ Altitude: 0 m ]" tag. An uploaded hero image without alt text is treated as decorative.
- The flight-rules photo is a toy-model composite, so its alt text says "toy", and it's never captioned as a real launch.
- Outline buttons and the menu button use the stronger `--input-border` edge (3:1 or better) instead of the design's fainter `--outline`.
- The mission-scale line is read out as one short text description, worded by the theme and approved.
- Pages with their title hidden keep the title as a heading for screen readers only, so every page has one main heading.
- The private page carries its own inline copy of every style and the fonts (about 100 KB compressed), because Ghost won't serve theme files to visitors without the access code. The copy is generated and checked by `npm test`, so it can't drift from the stylesheets.
- The editor's colour pickers in header, signup and callout cards are overridden by the brand colours (only "Accent" counts), so cards work in light and dark mode and keep their contrast.

**Content and copy**
- The homepage hero's main button jumps to the page's own signup (`#join`); the header button uses `cta_url`.
- The design's "// No rocket required" line above the homepage heading is removed. The hero keeps the room it took, so the spacing is unchanged.
- The footer links read "GitHub" and "Discord".
- The organization's `h-card` leaves out `u-logo` for now.

**Accepted Lighthouse gaps** (mobile; everything else scores 100)
- SEO 92 on archives, tags without a description and authors without a bio: Ghost writes no meta description for them.
- Performance 97 on `/briefings/` while Ghost's sample post "Coming soon" exists: its image loads from `static.ghost.org`. Deleting the post fixes it.
- SEO 58 on the private page while the site is locked: Ghost blocks search engines from the whole site (`robots.txt` is `Disallow: /`), and the page has no meta description. Blocking search engines is the point of a locked site.
- Ghost itself loads Portal and search scripts from `cdn.jsdelivr.net`. That's server configuration, not the theme.

## License

The theme is MIT licensed (see `package.json`). The fonts (Archivo, Inter and JetBrains Mono) are under the SIL Open Font License; their licenses are in `assets/fonts/`.
