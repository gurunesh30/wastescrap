# ScrapHome

React + TypeScript + Vite website for ScrapHome — doorstep metal scrap and industrial waste collection in Coimbatore (operated from Palladam, Tiruppur 641664).

## Scripts

```bash
npm install      # Install dependencies
npm run dev      # Start dev server on http://localhost:4200
npm run typecheck # Run TypeScript type check
npm run build    # Typecheck and build production bundle to dist/
npm run preview  # Preview the production build locally
```

## Structure

- `index.html` — Root HTML with local SEO metadata, Open Graph tags, non-blocking Google Fonts, and `RecyclingCenter` JSON-LD schema
- `public/` — Static assets (`assets/*.png`), `robots.txt`, and `sitemap.xml`
- `src/components/react-bits/` — Free React Bits TS-CSS components (`Prism`, `LiquidDrag`, `SplitText`, `FadeContent`, `SpotlightCard`, `CountUp`, `Magnet`, `ScrollVelocity`)
- `src/components/layout/` — `Navbar` and `Footer` (with NAP `<address>` block)
- `src/pages/` — `HomePage` (`/`) and `ContactPage` (`/contact`)
- `src/data/site.ts` — Shared business details, services, materials, localities, and showcase slides
- `src/hooks/useMotionPreference.ts` — `prefers-reduced-motion` subscription hook
