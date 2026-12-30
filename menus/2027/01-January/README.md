# January 2027 menu release

Source: Patrice's uploaded `JANUARY 2027 MENUS - PLATED BY PATRICE.docx` (private project source). All four dates offer any four entrees for $65 per bundle.

| Menu week | Entrees | Per-entree upgrades | Order cutoff (Detroit) |
| --- | --- | --- | --- |
| Jan 4 | Grilled chicken salad; chicken chipotle bowl; mix & match | Guacamole +$2; catfish +$2; salmon +$3 | Jan 9, 2 p.m. |
| Jan 11 | Kale salad; marry me chicken; mix & match | Salmon +$3; catfish +$2 | Jan 16, 2 p.m. |
| Jan 18 | Caesar salad; Rasta pasta; mix & match | Salmon on salad +$3; catfish +$2 | Jan 23, 2 p.m. |
| Jan 25 | Chef salad; stuffed loaded potato; mix & match | Chicken in veggie potato +$2; catfish +$2 | Jan 30, 2 p.m. |

No separately priced à la carte items are listed in the January source. "Asian Garlic Parm" remains one flavor for January 11 as written; the other weeks list Asian and Garlic Parm separately. Optional toppings and requested extras are captured as menu choices; prices not listed as upgrades remain included.

## Deployment gate

Deploy the January `menu-catalog.json` (same data in both existing Sites' `lib/menu-catalog.json`) before merging the storefront. Preserve existing backend code, data, secrets, audience, catering and notifications. Run the cutoff and backend route tests specified in AGENTS.md, adjusting test fixtures for the January catalog when appropriate. Verify the live public availability endpoint includes January dates and does not allow December. Do not send production test orders for this menu-only change. See AGENTS.md.
