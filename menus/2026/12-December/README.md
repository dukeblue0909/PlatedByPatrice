# December 2026 menu release

## Approved source

Patrice's uploaded `DECEMBER  2026 MENUS - PLATED BY PATRICE.docx`, now labeled `Plated_by_Patrice_Menu_2026-12_December_Source.docx` in the private project folder: Plated by Patrice / Menus / 2026 / 12-December.

## Active menu and pricing

Edit `assets/js/menu-data.js`; this is the single active menu definition used by the menu and four-entree bundle builder. Every offered week is $65 per four entrees.

- December 7: Caesar salad; pasta with vodka sauce and garlic bread; mix-and-match meat with two sides. Corned beef and salmon each add $3 per selected entree.
- December 14: kale salad; chicken/shrimp stir fry (white rice, brown rice or garlic noodles); mix-and-match plate. Salmon bites add $3; catfish adds $2.
- December 21: loaded turkey/beef chili; mix-and-match plate. Catfish adds $2. Separate 16 oz cheddar broccoli soup or plain turkey/beef chili costs $6 each.
- December 28: no meal prep bundles; this week is excluded from menu choices.

Source transcription: "Asian Garlic Parm" remains one flavor on December 7 and 14, as listed. December 14 contains two dressing lines; the menu combines their distinct choices (Cider, Ranch, Italian, House vinaigrette, Caesar) without repeating any. Prices not listed as upgrades in the source remain included.

## A la carte requests

`assets/js/a-la-carte.js` handles the separate December 21 container form. It uses the existing request endpoint and `Bundle` meal-prep category to preserve the backend contract. Its details explicitly say A LA CARTE ONLY, quantity means containers, and no four-entree bundle is charged. Each container is $6; chili has no toppings. Requests do not collect payment or confirm availability. Email and Pushover notifications continue through the existing backend.

## Release checks

JavaScript syntax; menu dates and option consistency; all premium prices in integer cents; no December 28 selections; independent a la carte totals; stable UUID on failed submission/retry; no empty-container submission; source menu archived; no backend, DNS, payment or access-policy changes.

To update next month, follow `docs/PROJECT-INDEX.md` and refresh the menu-data release query in `index.html`.
