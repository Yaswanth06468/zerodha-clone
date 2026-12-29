/**
 * Product catalog entries for the Products page.
 * Descriptions and UI mockup labels are illustrative concepts with no live market data.
 */
export const PRODUCTS_DATA = [
  {
    id: 'kite',
    name: 'Kite',
    category: 'Trading Platform',
    tagline: 'Modern stock trading built for clarity and speed.',
    description:
      'A streamlined multi-device workspace combining focused watchlists, clean order flows, and structured chart layouts without distracting screen clutter.',
    theme: 'blue',
    mockupType: 'trading',
    features: [
      'Clean watchlist grouping with customizable workspace views',
      'Straightforward order ticket layout with pre-order review summary',
      'Flexible charting interface with drawing and timeframe concepts',
      'Consistent keyboard-friendly workflow across desktop and mobile',
    ],
    ctaLabel: 'Explore Account Flow',
    ctaTo: '/#open-account',
  },
  {
    id: 'console',
    name: 'Console',
    category: 'Portfolio Analytics',
    tagline: 'Portfolio reporting and structured allocation insights.',
    description:
      'A calm analytical hub designed to organize holdings, visualize asset distribution, review historical statements, and simplify tax-ready reporting.',
    theme: 'navy',
    mockupType: 'analytics',
    features: [
      'Clear allocation breakdowns across equities, funds, and fixed income',
      'Structured statement exports for records and annual review',
      'Tagging concepts to group long-term and thematic holdings',
      'Focused summary views free from noisy speculative alerts',
    ],
    ctaLabel: 'View Pricing Structure',
    ctaTo: '/pricing',
  },
  {
    id: 'coin',
    name: 'Coin',
    category: 'Mutual Funds',
    tagline: 'Direct mutual fund investing made straightforward.',
    description:
      'A dedicated experience for browsing fund categories, scheduling systematic plans, and tracking long-term contributions inside one uncluttered interface.',
    theme: 'violet',
    mockupType: 'funds',
    features: [
      'Organized category discovery across equity, debt, and hybrid funds',
      'Flexible systematic investment scheduling and pause controls',
      'Clear fund overview cards highlighting objective and risk label',
      'Unified portfolio view connected to your main account workspace',
    ],
    ctaLabel: 'Explore Fund Basics',
    ctaTo: '/education',
  },
  {
    id: 'kite-connect',
    name: 'Kite Connect',
    category: 'Developer APIs',
    tagline: 'Clean HTTP and streaming APIs for custom applications.',
    description:
      'A developer-first platform offering documented endpoints, sandbox concepts, and structured webhooks to build research dashboards, portfolio tools, and automation.',
    theme: 'indigo',
    mockupType: 'api',
    features: [
      'Predictable REST endpoint conventions with JSON payloads',
      'Event-driven streaming architecture concept for live interfaces',
      'Clear authentication flows and scoped token permissions',
      'Designed for custom analytics dashboards and personal tooling',
    ],
    ctaLabel: 'Try Brokerage Estimator',
    ctaTo: '/pricing#calculator',
  },
];
