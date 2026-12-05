// @ts-check
/**
 * Mobile menu for the site header.
 *
 * The button and panel are in the HTML (partials/header.hbs). Without this
 * script the panel's links just show below the header. With it, the panel
 * starts closed (the inline script in default.hbs adds the "js" class
 * before first paint) and the button opens and closes it. It closes on
 * Escape (focus returns to the button), on a link click and on a click
 * outside the header.
 */

const toggle = /** @type {HTMLButtonElement | null} */ (document.querySelector('[data-menu-toggle]'));
const menu = /** @type {HTMLElement | null} */ (document.querySelector('[data-menu]'));

if (toggle && menu) {
    /** @param {boolean} open */
    const setOpen = (open) => {
        toggle.setAttribute('aria-expanded', String(open));
        menu.classList.toggle('is-open', open);
    };

    const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';

    toggle.addEventListener('click', () => setOpen(!isOpen()));

    menu.addEventListener('click', (event) => {
        if (event.target instanceof Element && event.target.closest('a')) {
            setOpen(false);
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && isOpen()) {
            setOpen(false);
            toggle.focus();
        }
    });

    document.addEventListener('click', (event) => {
        if (isOpen() && event.target instanceof Node && !toggle.closest('header')?.contains(event.target)) {
            setOpen(false);
        }
    });
}
