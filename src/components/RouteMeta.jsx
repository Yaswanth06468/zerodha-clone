import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const DEFAULT_META = {
  title: '404 - Page Not Found | Zerodha Clone',
  description:
    'The page you requested could not be found on Zerodha Clone. Return home to explore products, sample pricing, and financial education.',
  robots: 'noindex, follow',
};

const ROUTE_META = {
  '/': {
    title: 'Zerodha Clone — Smarter Investing & Modern Fintech Interface',
    description:
      'Explore Zerodha Clone — an original fintech platform concept with clear investing tools, sample pricing breakdowns, and beginner-friendly market education.',
    robots: 'index, follow',
  },
  '/about': {
    title: 'About | Zerodha Clone',
    description:
      'Learn about the vision, core values, design philosophy, and illustrative team structure behind the Zerodha Clone fintech frontend showcase.',
    robots: 'index, follow',
  },
  '/products': {
    title: 'Products — Kite, Console, Coin & Kite Connect | Zerodha Clone',
    description:
      'Explore four original fintech product concepts: Kite for trading workflows, Console for analytics, Coin for mutual funds, and Kite Connect developer APIs.',
    robots: 'index, follow',
  },
  '/pricing': {
    title: 'Pricing & Sample Brokerage Calculator | Zerodha Clone',
    description:
      'Review clearly labeled sample brokerage structures across Equity Delivery, Intraday, and F&O, separate statutory charges, and try the interactive estimator.',
    robots: 'index, follow',
  },
  '/education': {
    title: 'Financial Education & Market Basics | Zerodha Clone',
    description:
      'Build foundational understanding of stock market basics, investing fundamentals, trading concepts, and risk management with beginner-friendly guides.',
    robots: 'index, follow',
  },
};

function setMetaTag(selector, attrName, attrValue, content) {
  let tag = document.head.querySelector(selector);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function RouteMeta() {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = ROUTE_META[pathname] ?? DEFAULT_META;
    document.title = meta.title;
    setMetaTag('meta[name="description"]', 'name', 'description', meta.description);
    setMetaTag('meta[name="robots"]', 'name', 'robots', meta.robots);
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', meta.title);
    setMetaTag(
      'meta[property="og:description"]',
      'property',
      'og:description',
      meta.description
    );
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', meta.title);
    setMetaTag(
      'meta[name="twitter:description"]',
      'name',
      'twitter:description',
      meta.description
    );
  }, [pathname]);

  return null;
}

export default RouteMeta;
