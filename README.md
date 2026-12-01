# Kusina Express

Responsive Filipino cloud-kitchen website with Geist typography, food photography, category filters and menu search.

Live site: https://kusina-express-menu.erwinsuperable.chatgpt.site

## Preview
Open `Kusina-Express-Standalone.html` in a browser. Images, fonts and scripts are embedded for offline use.

For the editable website, run `python3 -m http.server 8000 --directory dist`, then visit http://localhost:8000.

## Edit
- `dist/index.html`: page structure and wording.
- `dist/styles.css`: responsive layout, colours, plate shadows and motion.
- `dist/menu.js`: all 31 dishes, images, categories, portions and prices. A null price displays “Price to confirm”.
- `dist/app.js`: filtering, search and scroll reveals.
- `dist/assets/`: food images, with transparency preserved where supplied.

No build step is needed. The hosted version loads Geist from Google Fonts; the standalone version embeds it. Reduced-motion preferences are respected.

## Price provenance
Amounts are indicative reference prices checked on 1 December 2026 against https://deliveroo.ae/en/menu/dubai/silicon-oasis/hidden-sandok. They are not confirmed Kusina Express prices. Twenty dishes have matching reference amounts; eleven remain unverified. Portions and availability require confirmation. No ordering or payment integration is configured.

## Standalone export
Run `python3 package-standalone.py` with internet access to fetch the fonts and regenerate the standalone HTML and source ZIP in the parent directory.
