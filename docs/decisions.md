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
