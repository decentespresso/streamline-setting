// VENDORED from streamline_project/src/settings/nav-hover.js — do not edit.
// Canon is the skin. Change it there, then run `npm run sync` here.
// The port's own edits to this file live as patches in sync-upstream.mjs.
const NAV_ROW = '.settings-nav-btn, .settings-subnav-btn';

export function trackNavHover(root) {
    let hovered = null;
    const hover = row => {
        if (row === hovered) return;
        hovered?.classList.remove('nav-hover');
        row?.classList.add('nav-hover');
        hovered = row;
    };
    root.addEventListener('mousemove', event => hover(event.target.closest(NAV_ROW)), { passive: true });
    root.addEventListener('mouseleave', () => hover(null));
}
