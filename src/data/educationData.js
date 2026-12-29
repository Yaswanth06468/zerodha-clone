/**
 * Educational content for the Education page.
 * Purely informational learning concepts — NOT investment advice or recommendations.
 */

export const CORE_TOPICS = [
  {
    id: 'market-basics',
    icon: 'building',
    title: 'Stock Market Basics',
    summary:
      'Understand how public markets connect companies raising capital with individuals buying ownership shares through regulated exchanges.',
    points: [
      'Primary market (IPOs) vs secondary market trading',
      'Role of exchanges, brokers, and depositories',
      'How bid, ask, and liquidity shape order execution',
    ],
    accent: 'blue',
  },
  {
    id: 'investment-fundamentals',
    icon: 'layers',
    title: 'Investment Fundamentals',
    summary:
      'Explore the building blocks of long-term investing, from asset classes and diversification to understanding business quality and costs.',
    points: [
      'Equities, mutual funds, bonds, and cash equivalents',
      'Compounding horizons and consistency over time',
      'Reading basic financial statements at a high level',
    ],
    accent: 'violet',
  },
  {
    id: 'trading-concepts',
    icon: 'activity',
    title: 'Trading Concepts',
    summary:
      'Learn how order types, timeframes, and market participants differ between short-term trading approaches and long-term holding.',
    points: [
      'Market orders, limit orders, and stop-loss mechanics',
      'Delivery vs intraday settlement cycles',
      'Price trends, volume context, and slippage awareness',
    ],
    accent: 'cyan',
  },
  {
    id: 'risk-management',
    icon: 'shield',
    title: 'Risk Management',
    summary:
      'Build habits that focus on capital preservation, position sizing, emotional discipline, and understanding downside scenarios first.',
    points: [
      'Diversification across sectors and asset types',
      'Position sizing and avoiding concentrated exposure',
      'Recognizing volatility and avoiding leveraged guesswork',
    ],
    accent: 'indigo',
  },
];

export const LEARNING_RESOURCES = [
  {
    id: 'res-markets-101',
    level: 'Beginner',
    format: 'Guide • 8 min',
    title: 'How Stock Exchanges Actually Work',
    summary:
      'A plain-English walkthrough of order matching, demat accounts, clearing corporations, and settlement cycles.',
    tags: ['Exchanges', 'Settlement', 'Basics'],
    takeaways: [
      'Shares are held electronically in a depository rather than with a broker directly.',
      'Exchanges match buyers and sellers automatically based on price-time priority.',
      'Settlement finalizes ownership transfer and funds movement after execution.',
    ],
  },
  {
    id: 'res-order-types',
    level: 'Beginner',
    format: 'Primer • 6 min',
    title: 'Understanding Order Types Safely',
    summary:
      'Compare market, limit, and stop-loss orders so you know what each instruction controls before placing a trade.',
    tags: ['Orders', 'Execution'],
    takeaways: [
      'Market orders prioritize execution certainty, not an exact fill price.',
      'Limit orders let you specify a maximum buy price or minimum sell price.',
      'Stop-loss orders help automate downside rules, though gaps can cause slippage.',
    ],
  },
  {
    id: 'res-mutual-funds',
    level: 'Core',
    format: 'Guide • 10 min',
    title: 'Mutual Funds & Asset Allocation',
    summary:
      'Learn what expense ratios, fund categories, and systematic contributions mean for diversified goal planning.',
    tags: ['Mutual Funds', 'Diversification'],
    takeaways: [
      'Equity, debt, and hybrid funds carry very different volatility profiles.',
      'Small ongoing expense differences compound meaningfully over long periods.',
      'Asset allocation aligns portfolio risk with your actual time horizon.',
    ],
  },
  {
    id: 'res-financial-statements',
    level: 'Core',
    format: 'Checklist • 12 min',
    title: 'Reading Core Financial Statements',
    summary:
      'Get oriented around income statements, balance sheets, and cash flows without getting lost in accounting jargon.',
    tags: ['Fundamentals', 'Analysis'],
    takeaways: [
      'Revenue shows scale, while operating cash flow confirms real cash generation.',
      'Balance sheets reveal debt obligations relative to assets and reserves.',
      'Consistency across multiple years usually matters more than a single quarter.',
    ],
  },
  {
    id: 'res-position-sizing',
    level: 'Intermediate',
    format: 'Guide • 9 min',
    title: 'Position Sizing & Drawdown Math',
    summary:
      'Why recovering from large losses requires disproportionately bigger gains — and how disciplined sizing helps manage risk.',
    tags: ['Risk', 'Discipline'],
    takeaways: [
      'A 50% drawdown requires a 100% gain simply to return to break-even.',
      'Defining acceptable loss before entering reduces impulsive decisions.',
      'Diversifying uncorrelated risks prevents one mistake from dominating outcomes.',
    ],
  },
  {
    id: 'res-costs-taxes',
    level: 'Core',
    format: 'Primer • 7 min',
    title: 'Transaction Costs & Behavioral Traps',
    summary:
      'Understand how frequent turnover, taxes, fees, and overconfidence quietly erode net outcomes over time.',
    tags: ['Costs', 'Mindset'],
    takeaways: [
      'Brokerage is only one piece of cost alongside taxes and exchange levies.',
      'Frequent trading increases both explicit charges and decision fatigue.',
      'Written plans help separate objective review from short-term market noise.',
    ],
  },
];

export const LEARNING_PATHWAY = [
  {
    step: '01',
    phase: 'Stage 1',
    title: 'Foundations & Terminology',
    description:
      'Start with how exchanges, brokers, demat accounts, and basic asset classes work together.',
    duration: 'Week 1 (Suggested)',
  },
  {
    step: '02',
    phase: 'Stage 2',
    title: 'Orders, Costs & Instruments',
    description:
      'Learn order types, settlement timelines, and the difference between brokerage fees and statutory charges.',
    duration: 'Week 2 (Suggested)',
  },
  {
    step: '03',
    phase: 'Stage 3',
    title: 'Research & Fundamentals',
    description:
      'Explore diversification, fund categories, basic financial statements, and evaluating business quality.',
    duration: 'Weeks 3–4 (Suggested)',
  },
  {
    step: '04',
    phase: 'Stage 4',
    title: 'Risk Management & Review',
    description:
      'Practice position sizing, understanding volatility, documenting goals, and avoiding emotional reactions.',
    duration: 'Ongoing Habit',
  },
];

export const EDUCATION_FAQS = [
  {
    id: 'e-faq-1',
    question: 'Does this Education page provide investment advice or stock tips?',
    answer:
      'No. All modules, guides, pathways, and FAQs on this page are strictly educational and informational concepts. They do not constitute personalized financial, tax, or investment recommendations, nor do they endorse buying or selling any specific security.',
  },
  {
    id: 'e-faq-2',
    question: 'Where should a complete beginner start?',
    answer:
      'Begin with Stage 1 of the learning pathway (Foundations & Terminology) to learn how regulated exchanges, demat accounts, and basic order types work before studying individual companies or short-term trading strategies.',
  },
  {
    id: 'e-faq-3',
    question: 'What is the main difference between investing and trading?',
    answer:
      'Investing generally focuses on longer time horizons, business fundamentals, and compounding across cycles. Trading typically targets shorter-term price movements, placing heavier emphasis on liquidity, execution discipline, transaction costs, and active risk controls.',
  },
  {
    id: 'e-faq-4',
    question: 'Why does risk management appear as its own pillar?',
    answer:
      'Returns are uncertain, while risk exposure, position sizes, and transaction costs are variables individuals can actively manage. Understanding downside scenarios helps learners build more resilient decision-making habits.',
  },
];
