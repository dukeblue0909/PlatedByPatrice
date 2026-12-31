# Plated by Patrice - project index

## Start here

- Public website: https://www.platedbypatrice.com/
- Private order dashboard: https://plated-by-patrice-orders.dariouswaters.chatgpt.site
- Storefront repository: dukeblue0909/PlatedByPatrice (GitHub Pages, main branch)
- Existing public request endpoint: https://plated-by-patrice-requests.dariouswaters.chatgpt.site/api/submit

## Find the right file

| Task | File or location |
| --- | --- |
| Permanent Saturday 2 p.m. Detroit cutoff | AGENTS.md; assets/js/ordering-policy.js; assets/js/availability.js |
| Active monthly menu, prices, entree options | assets/js/menu-data.js |
| Homepage, month notices, source script versions | index.html |
| Bundle builder, favorites, estimates, review and submission | assets/js/main.js |
| Separate soup/chili requests | assets/js/a-la-carte.js |
| Styling and responsive layout | assets/css/style.css |
| Monthly release notes and archives | menus/README.md |
| January 2027 details | menus/2027/01-January/README.md |
| December 2026 details | menus/2026/12-December/README.md |
| Private original menu documents | Plated by Patrice / Menus / YEAR / MONTH-Name |

## Monthly update checklist

1. File Patrice's source as Plated_by_Patrice_Menu_YYYY-MM_Month_Source.docx in its month folder.
2. Archive the outgoing active menu before changing it.
3. Update only the offered dates, dishes, required options and exact listed prices.
4. Keep separately priced items out of the four-entree bundle count.
5. Update homepage month/date notices and script cache version.
6. Test totals, required choices and mocked request submission. Do not send production test orders for a menu-only update.
7. Publish the checked source to main and verify the GitHub Pages deployment and live data.

## What is already connected

Website requests save to the private dashboard. Resend email and Pushover phone alerts run in the existing backend. Menu changes should preserve the endpoint, payload, protected runtime variables and access policy. Never put passwords, API keys or the Pushover address in this repository.

## Still separate

Stripe checkout is not connected. Patrice must complete the sole-proprietor account setup, then checkout, payment-to-order matching and testing must be implemented before card payments go live. Current payments are arranged with Patrice after confirmation.

Suggested conversation name: Plated by Patrice - Website & Orders. No new chat is required for monthly updates.

For every monthly update, synchronize the published week allowlists in both existing Sites backends before publishing the menu. See AGENTS.md.
