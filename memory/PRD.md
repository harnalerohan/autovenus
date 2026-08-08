# Auto Venus Detailing Studio — PRD

## Original Problem Statement
Marketing website for "Auto Venus Detailing Studio" (auto detailing, cars + motorcycles).
- Phone: 09028589512
- Address: Shop No. 1, Pune - Mumbai Highway, beside Cars24, Jeevan Nagar, Tathawade, Pune, Pimpri-Chinchwad, Maharashtra 411033
- Hours: Monday closed; Tue–Sun 10:30 AM – 8:00 PM
- Services: all auto detailing services.

## User Choices
- Showcase services + attract calls/WhatsApp (contact via WhatsApp/Call buttons; NO form storage).
- Design: Bold dark & premium (brand black + yellow/orange).
- No email alerts.

## Architecture
- Frontend-only marketing site (React 19 + Tailwind + framer-motion + lenis smooth scroll).
- Backend (FastAPI/Mongo) left at template default — NOT used; no data persistence required.
- Single page composed of section components in `/app/frontend/src/components/site/`.
- Content/data in `/app/frontend/src/data/site.js` (BRAND, PHOTOS, SERVICES, MANIFESTO).

## Implemented (2026-06-08)
- Kinetic hero with masked line reveal + parallax (real studio photo).
- Editorial marquee of service names.
- 9-service bento grid (Ceramic, Graphene, PPF, Paint Correction, Interior, Foam Wash, Motorcycle, Headlight Restoration, Engine Bay) — each links to prefilled WhatsApp.
- "Built on obsession" manifesto with 3 scroll-lit numbered chapters + branded photo card.
- Work gallery using client's real photos (Royal Enfield, storefront, interior before/after, Camry).
- Visit section: address, hours (Mon closed highlighted), Call + WhatsApp buttons, dark-styled Google Maps embed.
- Sticky glass nav (desktop + mobile menu), footer, floating WhatsApp + Call CTAs.
- Used client-supplied real photography throughout.

## Backlog / Remaining
- P1: Pricing/packages section (user skipped pricing).
- P2: Social links, customer testimonials/reviews, before-after slider component.
- P2: Booking form with storage + admin (user chose call/WhatsApp only for now).
