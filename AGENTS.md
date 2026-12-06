# Agent instructions

## Scope
Maintain this static KBTU personal portfolio. Use only HTML5, CSS3, and small vanilla JavaScript. No framework, build step, package manager, backend, analytics, cookies, third-party requests, or invented personal facts.

## Design language
Use the light palette tokens `--blue-900`, `--blue-600`, `--blue-100`, `--paper`, `--text`, `--muted`, and `--accent`; self-host variable Inter with system fallbacks; favor rounded panels and pill buttons; use purposeful 24px inline SVG line icons inside 44px-or-larger circles.

## Motion rules
- Education pages use a static title over the campus image and a one-shot, reduced-motion-safe school/university timeline reveal with alternating panels, a scroll-driven central progress line, icons, year labels, and three status-dot pulses; medal shine is omitted with the removed tags.
- Plans pages use a reduced-motion-safe alternating roadmap with a scroll-progress line, staggered reveals, and viewport-bound illustrations capped at 15 seconds.
Animate transform and opacity only, except small SVG path stroke-dashoffset; gate hidden starts behind the `js` class and make all content immediate under `prefers-reduced-motion`. Added: staggered grapheme-safe hero lettering and hero text entry, one slow photo scale, one delayed major-card entrance, three arrow bobs, mobile sheet/link entrance and menu-icon morph, one-shot IntersectionObserver reveals with staggered group items, desktop nav pill movement, button/icon hover and press transforms, cross-document opacity fades, and scroll-driven education timeline progress. Skipped: medal shine, unbounded autoplay loops, parallax, animated filters/blur/shadows/dimensions, and motion without JavaScript.

## Conventions
- Keep Kazakh (`kk`), Russian (`ru`), and English (`en`) pages structurally aligned and in the same order.
- Preserve all `[[PLACEHOLDER]]` markers until real facts are supplied. Never add grades, phone numbers, addresses, IDs, documents, or private photos.
- Keep visual rules in `assets/css/styles.css` and behavior in `assets/js/main.js`; no inline styles or event handlers.
- Use semantic landmarks, one h1 per page, language-specific metadata, working same-page language links, and accessible focus states.
- External links must use `target="_blank" rel="noopener noreferrer"`.

## Commands
No build or package commands are required. Open `index.html` locally, or open a language page directly.

## Acceptance criteria
Preserve the user brief's AC-01 through AC-14: compact home view, same-page locale switching and persistence, accessible mobile navigation, no narrow-screen overflow, required education and subject content without grades, contact and privacy content, keyboard access, localized 404, safe external links, and fast static loading.
