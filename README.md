# TrulyBest — Luxury Gifting eCommerce

A production-ready, mobile-first luxury gifting website for **TrulyBest** — Pakistan's premium destination for flowers, cakes, gifts and handcrafted crochet.

> "Gifts From Heart to Heart" — same-day delivery in Gujrat, Pakistan.

## Stack

Pure HTML, CSS and vanilla JavaScript — no build step, no framework. Drops into any static host (Netlify, Vercel, Cloudflare Pages, GitHub Pages, shared hosting). Easily portable to WordPress / Elementor by lifting the section markup into custom HTML widgets.

## File structure

```
.
├── index.html         # Homepage — 13 sections
├── product.html       # Product detail page
├── css/
│   ├── style.css      # Design system + components
│   └── responsive.css # Breakpoints (mobile-first)
└── js/
    ├── main.js        # Cart, slider, countdown, reveal, modals
    └── products.js    # Demo product catalogue
```

## Design system

- **Colors** — Burgundy `#6B1D3A`, Dark `#0F0F0F`, Cream `#F5EDE6`, Gold `#C9A96E`, White `#FAFAFA`
- **Type** — Playfair Display (display) + Inter (body)
- **Tokens** — All colors, spacing, radii, motion curves and shadows are CSS custom properties (`:root`) so the system rebrands in seconds.

## Homepage sections

1. Marquee announcement bar (rotating offers + delivery promise)
2. Glassmorphism sticky navbar with mega menu
3. Cinematic hero slider (3 slides, Ken Burns + glass floats)
4. **Live countdown timer** (persists across reloads via `localStorage`)
5. Category grid (Flowers / Cakes / Gifts / Crochet)
6. Occasion cards (Birthday, Anniversary, Love, Eid, Congrats, Corporate)
7. Featured products with tabs (Best Sellers / Trending / New Arrivals)
8. Crochet Atelier storytelling section
9. Trust & delivery cards
10. Personalisation section with form
11. Testimonials (verified)
12. Instagram masonry gallery
13. Newsletter + premium dark footer

## Interactions

- Sticky navbar with scroll-state styling
- Hero slider auto-rotate (6s) with manual dots
- Countdown timer (days / hours / mins / secs)
- Tabbed product grid
- Quick view modal
- Cart drawer with localStorage persistence
- Toast notifications
- Mobile menu drawer
- Reveal-on-scroll animations (IntersectionObserver)
- Wishlist heart toggle
- Product page: thumbnail gallery, size selector, qty stepper, sticky purchase panel

## SVG icon system

All icons are inline SVG (Lucide / Heroicons style) defined once as `<symbol>`s in a hidden sprite at the top of each page, then referenced via `<svg><use href="#icon-name"/></svg>`. Crisp retina rendering, smooth hover animations, zero extra HTTP requests.

## Responsive breakpoints

- ≤ 1280px — large desktop
- ≤ 1024px — tablet (hides search bar, switches to mobile drawer nav)
- ≤ 768px — mobile (2-col products, single-col forms)
- ≤ 420px — small mobile

`prefers-reduced-motion` is respected.

## SEO & accessibility

- Semantic HTML5 landmarks
- Open Graph + JSON-LD structured data
- Descriptive `aria-label`s on icon buttons
- ESC closes drawers/modals
- Lazy-loaded images
- Preconnect to font + image CDNs

## Local preview

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000.
