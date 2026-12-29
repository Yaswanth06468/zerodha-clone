# Zerodha Clone
## 🌐 Live Demo

**Explore the deployed website:** [Zerodha Clone](https://zerd-clone.vercel.app/)
A modern, original fintech frontend showcase built with **React**, **Vite**, and **React Router DOM**.

> **Note:** Although this project is named *Zerodha Clone*, it uses a completely original visual identity (deep navy `#0B1220`, electric blue `#2563EB`, violet `#7C3AED`, and clean neutral surfaces) and does **not** copy Zerodha's branding, logo, illustrations, or official website design. It is a frontend demonstration project and is not affiliated with Zerodha Broking Ltd.

---

## Features

- **Responsive Sticky Navigation**: Original geometric SVG logo mark, `ZERODHA CLONE` wordmark, React Router `NavLink` active states, scroll elevation, and an accessible mobile slide-down menu with `Escape` handling.
- **Homepage (`/`)**:
  - Two-column hero with abstract fintech workspace visual and floating feature cards (no fabricated performance claims).
  - Illustrative Awards recognition grid (`Awards` component).
  - Deep-navy capability Snapshot section (`Statistics` component) with clearly labeled sample metrics.
  - Full-width `Open Account` CTA banner with a 3-step guided preview and an honest demo-only modal (no fake registration or data collection).
- **About Page (`/about`)**: Hero section, company introduction with design pillars, Mission & Vision cards, Core Values grid, fictional example Team profiles, and CTA banner.
- **Products Page (`/products`)**: Smooth-scroll product selector pills and distinct visual mockups for **Kite**, **Console**, **Coin**, and **Kite Connect** (all CSS/inline-SVG, zero external image dependencies).
- **Pricing Page (`/pricing`)**: Clearly labeled `SAMPLE` segment comparison cards (Equity Delivery, Equity Intraday, Futures & Options), an interactive client-side **Brokerage Calculator** separating sample brokerage from statutory/exchange charges with inline validation, charge explainers, a scroll-safe comparison table, and an accessible FAQ accordion.
- **Education Page (`/education`)**: Core market curriculum pillars, expandable beginner learning resource cards, a 4-stage Beginner Learning Pathway, FAQ accordion, and non-advisory disclaimer.
- **Footer & 404 Fallback**: Deep-navy footer with internal deep-links, placeholder social links (`rel="noopener noreferrer"`), accessible info dialogs (`Contact`, `Privacy Policy`, `Terms and Conditions`), and a dedicated `404 - Page Not Found` fallback route.
- **Motion, SEO & Accessibility**:
  - Scroll-triggered `IntersectionObserver` reveals (`Reveal.jsx`), compositor-only hover/active transitions, non-blocking route transitions, and full `prefers-reduced-motion` support.
  - Dynamic per-route `<title>`, meta descriptions, Open Graph/Twitter metadata (`RouteMeta.jsx`), brand favicon (`public/favicon.svg`), `robots.txt`, and `sitemap.xml` template.
  - Keyboard skip link, dialog focus trapping + scroll lock + `Escape` dismissal, semantic heading hierarchy, `aria-invalid`/`aria-describedby` calculator errors, and `aria-hidden` states on collapsed accordion panels.
  - Route-level code splitting via `React.lazy()` + `Suspense` and a branded `ErrorBoundary`.
- **Responsive Design**: Fluid `clamp()` typography scale and a centered desktop content width occupying ~`75%` of the viewport (`1080px` at `1440px`, `~1238px` at `1650px`, capped at `1440px` at `1920px+`), while remaining fluid and overflow-safe on tablet (`768px`) and mobile (`375px`).

---

## Technologies Used

| Package / Tool | Version | Purpose |
| --- | --- | --- |
| React | `^19.3.1` | Component-based UI |
| React DOM | `^19.3.1` | DOM rendering |
| React Router DOM | `^7.18.8` | Client-side routing (`BrowserRouter`, lazy routes) |
| Vite | `^8.4.6` | Dev server, HMR, production bundling |
| `@vitejs/plugin-react` | `^6.4.0` | React Fast Refresh & JSX transform |
| HTML5 / CSS3 | Standard | Semantic markup, CSS custom properties, Grid/Flexbox |

No TypeScript, CSS frameworks, icon packages, or animation libraries are used.

---

## Screenshots

Screenshots have not been captured yet. To add them later, run the app locally and save captures in a `docs/screenshots/` folder:

- `Homepage — Desktop (1440px)` *(pending)*
- `Products & Pricing Calculator — Desktop` *(pending)*
- `Education & Mobile Navigation (375px)` *(pending)*

---

## Installation

Prerequisites: **Node.js** `v18+` (verified with `v22.19.0`) and **npm** `v9+` (verified with `10.9.3`).

```bash
# 1. Clone the repository (once published)
git clone <your-repository-url>
cd "zerodha clone"

# 2. Install dependencies
npm install
```

---

## Development Commands

```bash
# Start local development server with HMR
npm run dev

# Build optimized production bundle into dist/
npm run build

# Preview the production build locally
npm run preview
```

---

## Project Structure

```text
zerodha clone/
├── public/
│   ├── _redirects            # SPA rewrite fallback (Netlify / Cloudflare Pages)
│   ├── favicon.svg           # Brand geometric SVG favicon
│   ├── robots.txt            # Robots policy (placeholder sitemap comment)
│   └── sitemap.xml           # Sitemap template (replace origin before deploying)
├── src/
│   ├── assets/               # Reserved for static media assets
│   ├── components/
│   │   ├── Awards.jsx / .css
│   │   ├── BrokerageCalculator.jsx / .css
│   │   ├── ErrorBoundary.jsx / .css
│   │   ├── FAQ.jsx / .css
│   │   ├── Footer.jsx / .css
│   │   ├── Hero.jsx / .css
│   │   ├── LearningCard.jsx / .css
│   │   ├── Navbar.jsx / .css
│   │   ├── OpenAccount.jsx / .css
│   │   ├── PricingCard.jsx / .css
│   │   ├── ProductCard.jsx / .css
│   │   ├── Reveal.jsx
│   │   ├── RouteMeta.jsx
│   │   ├── SectionHeader.jsx / .css
│   │   └── Statistics.jsx / .css
│   ├── data/
│   │   ├── aboutData.js
│   │   ├── awardsData.js
│   │   ├── educationData.js
│   │   ├── pricingData.js
│   │   ├── productsData.js
│   │   └── statisticsData.js
│   ├── pages/
│   │   ├── About.jsx / .css
│   │   ├── Education.jsx / .css
│   │   ├── Home.jsx
│   │   ├── NotFound.jsx
│   │   ├── Pricing.jsx / .css
│   │   └── Products.jsx / .css
│   ├── styles/
│   │   ├── animations.css    # Route transitions, modal animations, scroll reveals
│   │   ├── global.css        # Base typography, .container (75% desktop), skip link
│   │   ├── reset.css         # CSS reset & prefers-reduced-motion baseline
│   │   └── variables.css     # Design tokens (palette, clamp scale, spacing, shadows)
│   ├── utils/
│   │   └── focusTrap.js      # Keyboard Tab focus trap for modal dialogs
│   ├── App.jsx               # Route configuration, lazy loading, ErrorBoundary
│   └── main.jsx              # Application entry point
├── index.html                # HTML shell with OG/Twitter meta tags
├── package.json
├── vercel.json               # SPA rewrite fallback for Vercel
└── vite.config.js
```

---

## Deployment Preparation Notes

- **SPA Routing Rewrites**: Because this app uses `BrowserRouter`, static hosts must serve `index.html` for unknown paths (`/about`, `/products`, `/pricing`, `/education`). Rewrite configs are pre-included for **Vercel** (`vercel.json`) and **Netlify / Cloudflare Pages** (`public/_redirects`).
- **SEO Origin Placeholder**: Before going live, replace `REPLACE_WITH_PRODUCTION_DOMAIN` in `public/sitemap.xml` and uncomment/update the `Sitemap:` URL in `public/robots.txt`.
- **Social Links & Policies**: Replace the placeholder social URLs and modal notices in `src/components/Footer.jsx` if connecting to a live organization.

---

## Educational & Demo Disclaimer

This project is strictly an independent **frontend UI and learning demonstration**:

- All brokerage fees, statutory tax rates, and calculator outputs are **SAMPLE** demonstration figures — not current official Zerodha pricing or regulatory schedules.
- Awards, capability metrics, team profiles, and social URLs are **illustrative placeholders**.
- Educational modules explain general market concepts only and **do not constitute financial, tax, or investment advice**.
- No live brokerage account registration, backend API, or personal data collection is active on this site.
