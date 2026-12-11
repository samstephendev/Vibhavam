# Decisions log

## 2026-12-11 Storefront UI (mock data)
- Scaffolded `/web` with Vite + React + TypeScript.
- Added `react-router-dom` for page routing (needed for the SPA and the `.htaccess` rewrite).
- Tailwind CSS v3 so design tokens live in `web/tailwind.config.js`.
- Placeholder palette until real brand colours are chosen: primary teal `#0F766E`, secondary amber `#D97706`,
  background `#FAFAF9`, surface `#FFFFFF`, text `#1C1917`, muted text `#78716C`, borders `#E7E5E4`. Font: Inter.
- Product images are coloured placeholders until real photos exist.
- Cart and orders are mock-only (localStorage / sessionStorage). Payment is simulated; real Razorpay with
  server-side verification comes in the checkout and payments step.
