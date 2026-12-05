# Contributing to the theme

Thanks for helping. Start with the [README](README.md) to get the theme running in local Ghost. The full rules are in [CLAUDE.md](CLAUDE.md); these notes are the short version, plus how the code is laid out.

## How to work

- **Branch from `main` and open a pull request.** `main` deploys to the live site, so nothing lands there without review. The gscan check must pass.
- **Small commits, one change each,** with a plain message saying what and why: "Add the error page", "Fix the menu button's focus ring". Refactors go in their own commits.
- **Mobile first.** Base styles are for the smallest screens; wider layouts are added with `min-width` media or container queries.
- **Content lives in Ghost.** Prose belongs in the editor, not in templates. Before hard-coding text, check the test in `docs/handoff/BRIEF.md` section 3a. Custom settings are capped at 20 for the theme's lifetime (10 are used), so a new one needs a good reason.
- **Copy** comes word for word from the designs in `docs/handoff/design/`. Don't edit those files: they're the approved references. Flag copy concerns instead of rewriting.

## Where things are

| Path | What's there |
|---|---|
| `*.hbs` | Page templates: `home`, `page-join`, `index` (briefings), `post`, `page`, `custom-wide`, `custom-no-header`, `tag`, `author`, `error`, and `custom-components` (the component sheet) |
| `partials/` | Everything used more than once, with its parameters documented at the top. `home/` and `join/` hold those pages' sections |
| `assets/css/tokens.css` | Every colour, font, size and space, for dark and light. Components use the **role** tokens (`--bg`, `--text`, `--accent-text`…), never the `--palette-*` ones |
| `assets/css/site.css` | All other CSS, in `@layer reset, base, layout, components, sections, content, utilities` |
| `assets/js/` | Two small ES modules: `menu.js` (the mobile menu) and `editor-cards.js` (accessibility fixes for Ghost's toggle and signup card markup) |
| `assets/fonts/` | Self-hosted variable fonts and their licenses |
| `docs/CONTENT-GUIDE.md` | The guide for editors. Update it when you change what an editor card or template does |

Some notes for working in it:
- **No build step:** plain CSS and JS (with JSDoc types), served as-is. Don't add a bundler, preprocessor or framework. Dev-only test tools are fine; ask before adding anything else.
- **No duplicated markup or styles:** reuse a partial with parameters, or join an existing selector list.
- **Editor cards:** Ghost's own CSS for bookmark, button, callout, header, signup and toggle cards is switched off (`card_assets.exclude` in `package.json`) and styled in `site.css`. The other cards use Ghost's CSS. gscan checks that the classes of excluded cards are styled.
- **The component sheet:** when you add or change a component, add it to `custom-components.hbs`. To see it, give a page the **Components** template.

## Before you open a pull request

Check every page you touched, in local Ghost:

- [ ] `npm test` reports no errors (the only expected warning is about custom fonts).
- [ ] `npx @axe-core/cli <url>` reports no issues, in both light and dark mode (switch your system appearance).
- [ ] `npx lighthouse <url> --view` scores 100 in all four categories on mobile, or the pull request explains why not.
- [ ] At 320px and 1440px wide, in light and dark: nothing scrolls sideways or gets clipped. Also check 200% zoom.
- [ ] By keyboard alone: everything can be reached in a sensible order, and focus is always visible.
- [ ] Contrast, touch targets (44px) and motion follow the accessibility rules in `CLAUDE.md`. Anything that's a judgment call goes to the site owner, not into the code silently.

To test editor cards, make a draft post that uses them all. Delete your test content afterwards, and if you changed any theme settings, put them back as they were.
