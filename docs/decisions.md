# Decisions log

## 2026-12-12 Storefront rebuilt with Vaibhavam brand (mock data)
- Started the storefront fresh from the Vaibhavam brand material (logo + company profile).
- Brand tokens in `web/tailwind.config.js`: primary red `#E3000F`, black `#1A1A18`, background `#FAFAF9`,
  surface `#FFFFFF`, muted text `#6B6B66`, borders `#ECECEA`. Font: Inter.
- Logo and hero photo are taken from the company's own logo PDF and profile (`web/public/images`).
- Mock catalogue: wedding and event products in 6 categories (cards, return gifts, trays and hampers,
  flowers, bridal essentials, decor and lights). Product photos are icon placeholders until real ones exist.
- Dependencies: react-router-dom (routing + `.htaccess` rewrite), lucide-react, framer-motion, Tailwind v3.
- Cart is localStorage only; payment is simulated. Razorpay with server-side verification comes later.

## 2026-12-12 Event bookings, vendor and admin dashboards, dark mode (mock data)
- Requested out of the usual build order: event bookings, `/vendor` and `/admin` dashboards, and a dark mode toggle.
- **Bookings:** `/book` form with service, event type, date, time slot, venue, city, guests, budget, name, mobile,
  email and notes. No payment: the team calls back and quotes. Admin manages them at `/admin/bookings`
  (status flow new, contacted, quoted, confirmed, completed, cancelled; quote amount; internal notes).
  Tables `event_services` and `event_bookings` are in `docs/schema.sql`.
- **Dashboards:** one shared shell (`components/dashboard/DashboardLayout`) with a collapsible sidebar on desktop and a
  drawer on mobile, plus shared `DataTable`, `StatCard`, `StatusBadge`, `FilterChips`, `PageHeader` and form fields.
  Dashboards are lazy-loaded so shoppers don't download them.
- **Auth is mocked:** sign in with `admin@vaibhavam.in` or `vendor@vaibhavam.in` and any password. `RequireRole`
  guards the routes in the browser only; the PHP API must check roles on every route.
- **Mock data** is saved in localStorage (`usePersistentState`), so edits survive reloads in one browser.
- **Dark mode:** Tailwind `darkMode: 'class'`. Theme colours are CSS variables in `src/index.css` with light and dark
  values; the choice is saved in localStorage (falls back to the system setting) and applied before first paint.
- No new dependencies.

## 2026-12-13 Refocused on event management (shop removed)
- Vaibhavam is an event management company. Retail items (wedding cards, return gifts, flowers) belong to the sister
  company Kothai Pookadai, so the shop, cart, checkout, products and orders were removed from this site and schema.
- Website: home (hero, services, how booking works, past events, sister companies), `/services`, `/services/:slug`,
  `/past-events`, `/about`, `/book`. Content comes from the company profile. `/shop` redirects to `/services`.
- Admin: Overview, Event bookings, Services (add/edit/hide), Vendors, Users, Settings.
- Vendor: Overview, Bookings (own only, cannot cancel or see admin notes), My services, Earnings (from confirmed and
  completed bookings). Bookings and services pages are shared components with a `mode` prop.
- Marketplace-ready: services and bookings carry `vendor_id`; bookings keep `quoted_amount`, `vendor_earning` and
  `platform_fee`. Starting prices are placeholders to confirm with the owner.

## 2026-12-13 Layout modelled on an event-agency site (skilevents.com as reference)
- Structure only, no copied text, images or branding: split hero, "what we do" capabilities, services, brand statement,
  portfolio with filter tabs, "trusted by" names, counters, sister companies, quick enquiry form.
- Header: Services dropdown grouped by Weddings / Corporate / Celebrations; menu Portfolio, About, Contact, Book an event.
- `/past-events` renamed `/portfolio` (old link redirects). New `/contact` with a short enquiry form that saves a "new"
  booking (event type "Enquiry", venue to be decided) so it lands in admin Bookings. `event_bookings.email` is now nullable.
- No testimonials or client logos until real ones are provided.
- 2026-12-22: Photos replaced by `components/ImagePlaceholder` (labelled grey boxes) on home, services, portfolio and
  about, with image spots like the reference site (service cards, portfolio cards, gallery strip, service banners).
  Services and past events have an optional `image` field: set it and the real photo replaces the placeholder.

## 2026-12-22 Colour palette for light and dark mode: marigold and maroon
- Logo red `#E3000F` stays the primary colour for buttons and icons. Red text uses `primary-text`, which is lighter in
  dark mode because the logo red was too dim to read there (contrast about 3.8:1; the target is 4.5:1).
- New `accent` (marigold) is for decoration only: icon circles, big numbers, ticks. `secondary` is now deep maroon, used for
  the top bar and the brand section in both modes. Greys are slightly warm.
- All hex values for both modes are in `web/src/index.css`; `web/tailwind.config.js` maps them to class names.
- Light background is a subtle cream `#FCF6EA`, with the light grey fills and borders warmed to match. Cards stay white.
- 2026-12-22: About page gets a Leadership section with the founder and CEO, G. Jeyakumar.
  Photo at `web/public/images/team/ceo-g-jeyakumar.jpg` (resized to 600 px wide). Swap the file to update it.
- 2026-12-22: Added stand-in photos from the company profile PDF to the services, home hero and gallery (swap for real event photos later), plus the real sister company logos. Portfolio, About and service-detail extras stay placeholders; the CEO photo is unchanged.
