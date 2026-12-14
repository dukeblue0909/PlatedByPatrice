# Plated by Patrice — permanent ordering policy

## Weekly deadline (do not remove during menu updates)

Every menu week closes at **Saturday 2:00 p.m. America/Detroit local time**, exclusive: 1:59 p.m. is open; exactly 2:00 p.m. is closed. A menu's `week` is an ISO Monday. Its cutoff is that Monday plus five calendar days, at Saturday 14:00 in America/Detroit. Example: Week of December 14, 2026 closes December 19, 2026 at 2:00 p.m. EST. Sunday pickup remains subject to Patrice's confirmation.

- Use the IANA zone and the offset on the cutoff date. Never hard-code UTC-5/UTC-4, browser-local time, a fixed UTC hour or a client-supplied timestamp.
- Hide expired menu and a la carte offerings; remove them from week selectors, builder selections, draft/review state and new-order totals. Keep future menus available. If none remain, show exactly `New menus coming soon` and keep catering/contact available.
- Open pages must refresh availability at the boundary and on focus/visibility resume. Derive expiry from time; no weekly manual edit, cron deployment or reminder is required.
- Frontend filtering is usability only. Both the public request service and private dashboard intake must validate every new meal request at request time before persistence or notification. Reject the whole mixed-week submission if any requested week expired. Old pages without structured menuWeeks must have their canonical Week of Month D, YYYY labels validated too. Missing, unknown, invalid or mismatched weeks fail closed.
- Backend wall clock is authoritative. Do not add public test-clock overrides, accept client cutoff overrides, or bypass rejection for retries. Existing saved records remain readable/editable through the authenticated dashboard.
- Preserve catering, existing orders, dashboard access, payments, Resend and Pushover. Do not change protected environment values or database schemas for this rule.

## Files and monthly publishing

- `assets/js/ordering-policy.js`: browser policy; identical core is deployed as `lib/ordering-policy.mjs` in both existing Sites repositories.
- `assets/js/availability.js`: initial/time/focus filtering and server-time synchronization via `/api/availability` on the existing request service.
- `assets/js/main.js` and `assets/js/a-la-carte.js`: structured menuWeeks and submit-time checks; builder drops closed state.
- Every monthly menu release must update the trusted `lib/menu-catalog.json` in BOTH Sites backends with the published bundleWeeks/aLaCarteWeeks. Deploy the updated catalog before publishing the corresponding menus. Never accept arbitrary future dates just because they precede their cutoff.
- Keep all deadline wording Saturday at 2:00 p.m. Detroit time. Do not reintroduce Friday wording.
- Source/catalog dates stay archived; availability is derived, not destructive. Never delete saved orders at cutoff.

## Required verification

Run `node --test tests/ordering-cutoff.test.cjs` plus JavaScript syntax and actual backend route tests: `node tests/backend-routes.mjs /absolute/dashboard-checkout /absolute/request-checkout` (uses the dashboard checkout’s installed TypeScript compiler). Cover winter/summer Saturday 1:59, 1:59:59.999 and 2:00; both sides of spring/fall DST; old pages; mixed expired/upcoming weeks; soup/chili; no-menu state; missing/tampered week data; zero expired-order inserts/notifications; unchanged catering. Test with injected clocks only in local tests, never in public APIs. Publish through GitHub Pages and existing Sites deployments; do not rebuild or replace the website.
