// @ts-check
/**
 * Accessibility for editor cards whose markup Ghost writes (posts and
 * pages only; loaded from default.hbs).
 *
 * 1. Toggle cards (FAQ rows).
 *
 * Ghost's own toggle script and CSS are off (card_assets.exclude in
 * package.json) because they leave screen reader users behind: the button
 * is called "Expand toggle to read content" whatever the question, it never
 * says whether it's open, and a closed answer is only shrunk to nothing, so
 * it's still read out and its links still take keyboard focus.
 *
 * Here the button is named by its question, reports aria-expanded, and a
 * closed answer is hidden from everyone (CSS, under the "js" class).
 * Without this script every answer simply shows.
 *
 * Ghost always writes the question as an h4. So the page outline doesn't
 * skip levels (toggles often follow an h2), the question becomes the
 * heading level below the nearest heading before its card. The element is
 * swapped for the right one (aria-level on an h1–h6 isn't honoured
 * everywhere).
 */

/**
 * The heading level a toggle card's question should have: one below the
 * nearest earlier heading in the content, or 2 if there's none (the page
 * title is the h1).
 * @param {Element} card
 */
const toggleLevel = (card) => {
    for (let el = card.previousElementSibling; el; el = el.previousElementSibling) {
        if (el.classList.contains('kg-toggle-card')) {
            continue;
        }
        const heading = el.matches('h2, h3, h4, h5') ? el : el.querySelector('h2, h3, h4, h5');
        if (heading) {
            return Math.min(Number(heading.tagName[1]) + 1, 6);
        }
    }
    return 2;
};

for (const [i, card] of document.querySelectorAll('.kg-toggle-card').entries()) {
    const button = card.querySelector('.kg-toggle-card-icon');
    let heading = card.querySelector('.kg-toggle-heading-text');
    const content = card.querySelector('.kg-toggle-content');
    if (!(button instanceof HTMLButtonElement) || !(card instanceof HTMLElement) || !heading || !content) {
        continue;
    }

    const level = toggleLevel(card);
    if (heading.tagName !== `H${level}`) {
        const swap = document.createElement(`h${level}`);
        for (const { name, value } of heading.attributes) {
            swap.setAttribute(name, value);
        }
        swap.append(...heading.childNodes);
        heading.replaceWith(swap);
        heading = swap;
    }
    heading.id ||= `toggle-${i + 1}-title`;
    content.id ||= `toggle-${i + 1}-content`;
    button.removeAttribute('aria-label');
    button.setAttribute('aria-labelledby', heading.id);
    button.setAttribute('aria-controls', content.id);

    /** @param {boolean} open */
    const setOpen = (open) => {
        card.dataset.kgToggleState = open ? 'open' : 'close';
        button.setAttribute('aria-expanded', String(open));
    };

    setOpen(card.dataset.kgToggleState === 'open');
    button.addEventListener('click', () => setOpen(button.getAttribute('aria-expanded') !== 'true'));
}

/*
 * 2. Signup cards. Ghost's markup gives the email field only a placeholder,
 * and the same id ("email") in every card. Each field gets a visible label
 * (the theme's signup form wording), a unique id, and the autocomplete hint;
 * the success and error messages become live regions so they're announced.
 * Ghost only shows these cards once its members script runs, so there is no
 * no-JS state to cover.
 */
for (const [i, form] of document.querySelectorAll('.kg-signup-card-form').entries()) {
    const input = form.querySelector('.kg-signup-card-input');
    const fields = form.querySelector('.kg-signup-card-fields');
    if (!(input instanceof HTMLInputElement) || !fields) {
        continue;
    }

    input.id = `signup-card-${i + 1}-email`;
    input.name = 'email';
    input.autocomplete = 'email';

    const label = document.createElement('label');
    label.className = 'label label--caption signup__label';
    label.htmlFor = input.id;
    label.textContent = 'Your email';
    fields.before(label);

    form.querySelector('.kg-signup-card-success')?.setAttribute('role', 'status');
    form.querySelector('.kg-signup-card-error')?.setAttribute('role', 'alert');
}
