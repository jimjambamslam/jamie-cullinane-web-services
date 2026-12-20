# Jamie Cullinane Web Services: website

Static site in plain HTML and CSS. No framework, no build step, no dependencies. One optional script (`js/nav.js`) closes the mobile menu after a link is tapped; everything else works without JavaScript.

## Run locally
From this folder: `python3 -m http.server 8080`, then open http://localhost:8080 (or `npx serve`). Opening `index.html` directly also works.

## Structure
- `index.html`: the single page (sections in order: hero, problem, services, pricing, agencies, support, extras, how it works, about, FAQ, contact)
- `css/styles.css`: tokens, base, layout, components, sections, responsive rules
- `js/nav.js`: mobile menu helper
- `assets/`: Plus Jakarta Sans (self-hosted, latin subset), optimised WebP images, SVG favicon
- `robots.txt`, `sitemap.xml`: canonical domain www.jamie-cullinane.com

## Before launch
- **Contact email:** `jimjambamslam@gmail.com` is temporary. Search the project for it and replace every occurrence (11 in index.html) with the dedicated address.
- **VAT:** prices are shown exactly as agreed, with no VAT wording. Confirm the presentation before launch.
- Add a social share image (`og:image`), privacy policy and terms.
- Check licences: the About background photo (free stock site) and the Plus Jakarta Sans font (OFL).
