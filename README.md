# MIRconnections — Website

A static, dark-luxury website for MIRconnections (event management & fashion), built with HTML, CSS and TypeScript.

## Structure
```
index.html        Home page
about.html         About Us page
contact.html        Contact Us page
css/styles.css        All styling (design tokens at the top of the file)
ts/main.ts         TypeScript source (nav, scroll reveal, contact form)
js/main.js         Compiled JavaScript (generated from ts/main.ts — do not edit directly)
assets/logo.svg     Placeholder monogram logo (line-art "MR" mark)
tsconfig.json        TypeScript compiler config
```

## Design
- **Palette:** espresso brown (#1B140F) background, ginger-gold (#C8932F) accent, ivory text.
- **Type:** Cormorant Garamond (display/serif) paired with Jost (body/UI, light weight, tracked uppercase for labels).
- **Signature element:** the scrolling gold marquee strip ("Events · Fashion") on the home page, and the line-art interlocking monogram used as the logo and a faint hero watermark.

## Placeholders used
- **Logo:** `assets/logo.svg` — a simple line-art monogram. Swap this out for your real logo file (keep it as an SVG or PNG with a transparent background for best results).
- **Photos:** all images use [placehold.co](https://placehold.co), a placeholder image service, styled in brand colours with descriptive labels (e.g. "Event Management", "Fashion"). Replace each `<img src="https://placehold.co/...">` with real photography — file paths under an `assets/` or `images/` folder work well.
- **Email:** `hello@mirconnections.com` is a placeholder — update to your real address in `contact.html` and the footer of all three pages.
- **Map:** the embed on the Contact page uses a key-free Google Maps query for "32 Opebi Avenue, Ikeja, Lagos" — no API key required, but you may want to fine-tune the pin position once you confirm exact coordinates.

## Editing the TypeScript
If you change `ts/main.ts`, recompile it to JavaScript with:
```
npx tsc -p tsconfig.json
```
This regenerates `js/main.js`. The HTML pages only load the compiled `js/main.js` file, never the `.ts` source directly (browsers can't run TypeScript natively).

## Contact form
The form on the Contact page is front-end only (this is a static site, with no backend). Submitting it shows a confirmation message but does not send an email. To make it functional, either:
- Point the form at a form service (e.g. Formspree, Getform), or
- Wire it to your own backend/serverless function and replace the `setTimeout` block in `ts/main.ts` with a real `fetch()` call.

## Browser support
Built with progressive enhancement: the site is fully readable and navigable without JavaScript; JS adds the nav scroll state, mobile menu, scroll-reveal animation and form handling. Reduced-motion preferences are respected.
