# Design references

Approved designs exported from the design canvas. They show the **dark** theme only. The light theme comes from the tokens (see BRIEF.md 3c), not from separate mockups. Open the HTML files in a browser to see them. They load fonts from Google and use inline styles because they came from a design tool; the real theme self-hosts fonts and uses classes.

| File | What it is |
|---|---|
| `home.html` | The approved homepage (v2). Source of truth for homepage copy and desktop layout. |
| `join.html` | The approved /join ("Get involved") page. |
| `home-mobile.html` | The homepage at 390px. Layout reference only: its copy is the older v1 wording. Open it with the browser's responsive mode set to 390px wide. |
| `logo-mark.svg` | Logo mark for dark backgrounds. The orange block is the cursor (`--accent-text` in code). |
| `logo-mark-light.svg` | Logo mark for light backgrounds. |
| `brand-book.md` | Voice, vocabulary, colour, type, imagery, logo and accessibility rules. |
| `tokens.json` | The design system's tokens, with dark and light values for every colour role. `assets/css/tokens.css` is generated from it. |

Don't edit these files. If the build needs to differ from them, say so in the milestone summary.
