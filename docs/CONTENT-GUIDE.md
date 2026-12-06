# Content guide

How to write and build on missiontocivilize.org in Ghost Admin, without touching code. It covers posts (briefings), pages, which editor card gives which look, images, and the words we use.

The rule of thumb: if it's prose, it goes in the editor. A few short values (links, the main button, the status line) are theme settings in **Settings → Design & branding → Site-wide**; the README lists them. Everything else is built into the theme on purpose.

## Write a briefing (a post)

Briefings are Ghost posts. They appear at `/briefings/`, newest first, and go out as the newsletter.

| Field | Where it shows |
|---|---|
| **Title** | The big heading on the post and in the list. Keep it short: it's set in wide capitals. |
| **Excerpt** (post settings) | The line under the title, the summary in the list, and the description search engines and link previews show. Without one, the list uses the first 30 words of the post, but search engines get no description: always write one. |
| **Feature image** | Under the title, cropped to 16:9 (4:3 on phones), and on the card when the list uses the Cards style. Optional. |
| **Feature image alt text** | What a screen reader says instead of the image. Describe what's in it. |
| **Feature image caption** | Shown on the image. Use it for the photo credit (see [Images](#images)). |
| **Tags** | The first tag is the primary one: it shows next to the date. All tags show at the end of the post and link to their archives. |

Every post ends with the author, its tags and the "Get the briefing" signup form (hidden from people who are already members). You don't add these yourself.

## Build a page

Pages are for things that aren't briefings: a privacy policy, a landing page for a project. Make one in **Pages → New page**, then choose a template in the page settings (the gear icon) under **Template**:

| Template | Use it for | What you get |
|---|---|---|
| **Default** | Text pages: policies, explanations. | The title block (title, excerpt, feature image), then the content in a reading column about 68 characters wide. |
| **Wide** | Landing pages built from cards. | The same, with a wider column. Wide and full-width cards still break out of it. |
| **No header** | Pages that open with a header card. | No title block at all: the page starts with your first card. |
| **Components** | Nothing: it's a test sheet for developers. | Every theme component on one page. Don't use it for real pages. |

On the Default and Wide templates, the page setting **Show title and feature image** hides the title block when it's off. The title is still read out to screen readers, so always give the page a real title.

### The special pages

Three pages feed parts of the site. Keep their slugs exactly as shown.

- **`home`**: the homepage hero. Its **title** is the big heading, its **excerpt** is the paragraph under it, and its **feature image** (with alt text and caption) is the photo. The page itself isn't linked anywhere. If it's missing, the homepage uses the approved wording and photo built into the theme.
- **`join`**: the /join page. Its **title** is the heading ("Come aboard."), its **excerpt** is the intro, and its **content** is the "Good to know" questions: write each question as a **Heading 3**, with its answer as paragraphs underneath. The three ways aboard and the Becoming Crew steps are part of the theme; their links are theme settings.
- **`briefings`** (optional): if a page with this slug exists, its title and excerpt become the heading and intro of the `/briefings/` list.

## Which card gives which look

Type `/` on an empty line in the editor, or click **+**, to add a card. Every card below is styled to match the site in both light and dark mode.

| You want | Use | Notes |
|---|---|---|
| A big section opener, like the homepage's section headings | **Header** card | Heading in wide capitals, a subheading and an optional button. Layout **Full** makes a band across the page. Background **Accent** makes it the orange band; a **background image** is darkened so the text stays readable; **Split** puts the image beside the text. |
| A newsletter signup in the middle of a page | **Signup** card | Same looks as the header card. The email field gets its "Your email" label automatically. |
| A question that opens to show its answer (an FAQ) | **Toggle** card, one per question | Consecutive toggles form one list with hairline rules between them. |
| One thing the reader mustn't miss | **Callout** card | A bordered note led by an orange dot. Turn **off** the emoji: the brand doesn't use emoji. The **Accent** colour gives it an orange border; every other colour looks the same. |
| A call to action | **Button** card | The site's orange button. Left or centre aligned. Write the label as a verb ("Join the crew"). |
| A link to another site or page, with its title and image | **Bookmark** card | A bordered panel. Paste the link and Ghost fills in the rest. |
| A photo | **Image** card | Three widths: regular (the text column), **wide** and **full** (edge to edge). Add alt text, and a caption for the credit. |
| Several photos together | **Gallery** card | Up to nine images in rows, at wide width. |
| A pull quote | **Quote** (type `>` or use the quote button) | Press the quote button twice for the second style: a big statement in wide capitals. |
| A break between parts | **Divider** card | A thin rule. |
| Code or a command | **Code** card | Long lines wrap. |
| A table | **Markdown** card, written as a Markdown table | Column heads in small capitals over hairline rules between rows. The first column is brighter, so put the name of each row there. Keep it to three or four short columns: the table wraps on phones and never scrolls sideways. |

Other cards (video, audio, file, product, embeds) work, with Ghost's own styling.

**Colours in cards.** The header, signup and callout cards offer colour pickers. The site ignores them, apart from **Accent**: the brand has one palette, and it has to work in light and dark mode for every visitor. Choose Accent when you want the orange version.

**Headings.** Use **Heading 2** for sections and **Heading 3** inside them, in order, without skipping a level. Screen reader users jump between headings to find their way around. The page title is the only Heading 1.

## Images

- **Size.** Upload images at least **2000 px wide** for feature images and full-width cards, and at least 1400 px for wide cards. Ghost makes the smaller sizes itself (320 to 2000 px wide) and serves the right one to each screen.
- **Cropping.** Feature images are cropped to 16:9 on large screens and 4:3 on phones, from the centre. Keep the subject near the middle. Card images in the briefings list are 16:10.
- **Alt text.** Every image needs it, unless it's pure decoration. Say what the image shows and why it's there, in a sentence: "A toy space shuttle lifting off at golden hour". Don't start with "Image of".
- **Credits.** Every photo that isn't ours carries a credit on the image, in its caption. For Unsplash: `Photo by <a href="https://unsplash.com/@name">Name</a> on <a href="https://unsplash.com">Unsplash</a>` (use the link button in the caption field).
- **What to use.** Space-program imagery fits the brand. **Never use SpaceX imagery.**

## Words

From the brand book (`docs/handoff/design/brand-book.md`):

- **Write like a flight controller who is also a friend:** short, confident, plain. Mission-control words belong in labels and headings; body text stays human, with no jargon a non-engineer wouldn't follow.
- **crew vs. Crew.** Lowercase *crew* means everyone involved. Capitalized **Crew** means only the voting members listed in `CREW.md`. Capitals in headings and labels hide the difference, so when you mean the voting members, say so in ordinary text ("join the Crew, our voting members").
- **Never call the people here a "community".** Say *crew*.
- **The newsletter is called The Briefing,** capitalized when you name it in ordinary text ("Get The Briefing in your inbox"). The posts themselves are briefings, lowercase.
- **Vocabulary:** members → crew; projects → missions; sign-up → boarding; principles → flight rules.
- **Buttons are verbs**, with an arrow when they take you somewhere: "Join the crew →".
- **Placeholders** in square brackets, like `[Mission name]`, mean the real text isn't decided yet. Replace them before publishing.
- **Link text says where it goes.** "Read the governance guide", not "click here".

## Before you publish

- The post or page has an excerpt (it's the search engine description).
- Every image has alt text, and every outside photo has its credit.
- Headings go 2, then 3, with no skipped levels.
- Callout emoji is off; no other emoji in headings or labels.
- No bracketed placeholders left.
- Preview it in both light and dark mode if you used colours or images (your computer's appearance setting switches the site).
