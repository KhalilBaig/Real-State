# Sterling & Rowe — Luxury Real Estate Frontend

A production-quality, fully responsive frontend for a private real estate
brokerage, built with React (Vite), Tailwind CSS, Framer Motion, React
Router, React Icons, Swiper, React Hook Form, and Recharts. No backend,
authentication, or database is wired up — every listing, agent, and
testimonial lives in `src/data/` as static mock data, structured so it can
be swapped for live Supabase queries with minimal refactoring.

## Getting started

```bash
npm install
npm run dev        # http://localhost:5173
npm run build       # production build to /dist
npm run preview     # preview the production build locally
```

Requires Node.js 18+.

## Project structure

```
src/
  components/
    layout/      Navbar, Footer, Logo, Layout (route transitions)
    common/      Button, SectionHeading, PageHeader, LuxImage, TicketFrame, Loader
    home/        Hero, TrustBar, FeaturedProperties, StatsBand, Process,
                 Testimonials, InsightsPreview, CTASection
    properties/  PropertyCard, PropertyFilters, PropertyGallery, TourRequestForm
    agents/      AgentCard
  data/          properties.js, agents.js, content.js (testimonials, insights, chart data)
  hooks/         useCountUp.js
  pages/         Home, Properties, PropertyDetails, Agents, About, Contact,
                 Insights, InsightDetail, MarketData, NotFound
  utils/         format.js (price/sqft formatting)
```

## Design notes

- **Palette:** deep ink navy, warm stone/ivory, muted brass accent, and a
  pine-green secondary — chosen to read as a real brokerage brand rather
  than a generic template.
- **Type:** Fraunces (display serif), Inter (body/UI), Space Mono (specs,
  prices, labels — a nod to spec sheets and property data).
- **Signature motif:** the brass-cornered "ticket" panel (see
  `TicketFrame.jsx`) recurs across the hero, property specs, and detail
  pages, evoking an architectural spec tag / museum wall label.
- Routes are lazy-loaded and vendor libraries are split into separate
  chunks (see `vite.config.js`) to keep initial load lean.

## Connecting a real backend later

Every record in `src/data/` mirrors a plausible Supabase table shape
(`properties`, `agents`, `insights`) — the intent is that pages can be
migrated from static imports to `supabase.from(...).select()` calls
without changing component props or markup.

## Mock content notice

All listings, agents, prices, and testimonials are fictional, generated
for portfolio/demo purposes. Contact form and newsletter submissions are
simulated client-side and are not sent anywhere.
