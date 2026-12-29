/**
 * Pricing comparison tiers, statutory charge explainers, FAQs, and calculator helper.
 *
 * IMPORTANT: ALL rates in this file are ILLUSTRATIVE SAMPLE demonstration figures.
 * They are NOT current official Zerodha brokerage fees, exchange fees, or tax rates.
 */

export const SAMPLE_RATE_CONFIG = {
  delivery: {
    id: 'delivery',
    label: 'Equity Delivery',
    shortLabel: 'Delivery',
    brokerageRateLabel: '0% (Sample)',
    brokerageSummary: 'Sample ₹0 brokerage per executed order',
    brokerageCalc: () => 0,
    sttSellOnly: false,
    sttRate: 0.001, // Sample 0.10% on turnover
    sttLabel: '0.10% on turnover (sample)',
    exchangeRate: 0.00003, // Sample 0.003%
    regulatoryRate: 0.000001, // Sample 0.0001%
    stampBuyRate: 0.00015, // Sample 0.015% on buy
    stampLabel: '0.015% on buy value (sample)',
  },
  intraday: {
    id: 'intraday',
    label: 'Equity Intraday',
    shortLabel: 'Intraday',
    brokerageRateLabel: '0.025% or ₹15 cap',
    brokerageSummary: 'Lower of 0.025% or ₹15 sample cap per order',
    brokerageCalc: (buyValue, sellValue) => {
      const buyFee = buyValue > 0 ? Math.min(buyValue * 0.00025, 15) : 0;
      const sellFee = sellValue > 0 ? Math.min(sellValue * 0.00025, 15) : 0;
      return buyFee + sellFee;
    },
    sttSellOnly: true,
    sttRate: 0.00025, // Sample 0.025% on sell
    sttLabel: '0.025% on sell value (sample)',
    exchangeRate: 0.00003,
    regulatoryRate: 0.000001,
    stampBuyRate: 0.00003, // Sample 0.003% on buy
    stampLabel: '0.003% on buy value (sample)',
  },
  fno: {
    id: 'fno',
    label: 'Futures & Options',
    shortLabel: 'F&O',
    brokerageRateLabel: '₹15 flat (Sample)',
    brokerageSummary: 'Flat ₹15 sample fee per executed order',
    brokerageCalc: (buyValue, sellValue) =>
      (buyValue > 0 ? 15 : 0) + (sellValue > 0 ? 15 : 0),
    sttSellOnly: true,
    sttRate: 0.0002, // Sample 0.02% on sell
    sttLabel: '0.02% on sell value (sample)',
    exchangeRate: 0.00003,
    regulatoryRate: 0.000001,
    stampBuyRate: 0.00002, // Sample 0.002% on buy
    stampLabel: '0.002% on buy value (sample)',
  },
};

export const PRICING_TIERS = [
  {
    id: 'delivery',
    segment: 'Equity Delivery',
    badge: 'SAMPLE RATE',
    rate: '₹0',
    unit: 'per executed order (demo)',
    description:
      'Illustrative zero-brokerage model for long-term equity delivery orders. Statutory taxes and exchange fees remain separate.',
    accent: 'blue',
    highlights: [
      'Sample brokerage: ₹0 / 0% on buy and sell legs',
      'Statutory taxes calculated separately from brokerage',
      'Exchange transaction & depository rules apply separately',
      'Clear pre-trade cost breakdown concept',
    ],
    ctaLabel: 'Estimate Delivery Cost',
    ctaTarget: 'delivery',
  },
  {
    id: 'intraday',
    segment: 'Equity Intraday',
    badge: 'SAMPLE RATE',
    rate: '0.025%',
    unit: 'or ₹15 cap per order (demo)',
    description:
      'Illustrative capped-fee structure for same-day equity trades — charged as the lower of the sample percentage or flat cap.',
    accent: 'violet',
    highlights: [
      'Sample brokerage: 0.025% capped at ₹15 per order leg',
      'Applies separately to executed buy and sell orders',
      'GST illustrated on brokerage & exchange levies',
      'Stamp duty illustrated on the buy leg only',
    ],
    ctaLabel: 'Estimate Intraday Cost',
    ctaTarget: 'intraday',
  },
  {
    id: 'fno',
    segment: 'Futures & Options',
    badge: 'SAMPLE RATE',
    rate: '₹15',
    unit: 'flat per executed order (demo)',
    description:
      'Illustrative flat-fee structure for derivatives demonstration, independent of contract notional turnover.',
    accent: 'navy',
    highlights: [
      'Sample brokerage: flat ₹15 per executed order leg',
      'Consistent calculation regardless of order size',
      'Exchange & regulatory fees modeled separately',
      'Clear separation between fee and government levies',
    ],
    ctaLabel: 'Estimate F&O Cost',
    ctaTarget: 'fno',
  },
];

export const ADDITIONAL_CHARGES = [
  {
    id: 'stt',
    code: 'STT / CTT',
    title: 'Securities / Commodities Transaction Tax',
    sampleNote: 'Sample illustration: 0.02% – 0.10% depending on segment',
    description:
      'A statutory levy collected by exchanges on behalf of the government. It is distinct from platform brokerage and varies by asset class and trade side.',
  },
  {
    id: 'exchange-txn',
    code: 'EXCH',
    title: 'Exchange Transaction Charges',
    sampleNote: 'Sample illustration: 0.003% of total turnover',
    description:
      'Fees charged by stock exchanges for order routing and trade execution infrastructure, calculated separately on transaction turnover.',
  },
  {
    id: 'gst',
    code: 'GST',
    title: 'Goods and Services Tax',
    sampleNote: 'Sample illustration: 18% on applicable service fees',
    description:
      'Indirect tax applied to brokerage, exchange transaction fees, and regulatory charges — not applied to the principal trade value itself.',
  },
  {
    id: 'regulatory',
    code: 'REG',
    title: 'Regulatory Turnover Charges',
    sampleNote: 'Sample illustration: 0.0001% of turnover',
    description:
      'Small turnover-based charges levied by market regulators to support oversight, clearing frameworks, and investor protection mechanisms.',
  },
  {
    id: 'stamp-duty',
    code: 'STAMP',
    title: 'Stamp Duty',
    sampleNote: 'Sample illustration: 0.002% – 0.015% on buy value',
    description:
      'A government levy typically applied on the purchase side of securities transactions at rates determined by current applicable law.',
  },
  {
    id: 'dp-charges',
    code: 'DP',
    title: 'Depository & Account Services',
    sampleNote: 'Not included in per-order calculator',
    description:
      'Certain holding transfers, demat debit instructions, or optional account services may carry separate depository charges under live broker schedules.',
  },
];

export const PRICING_FAQS = [
  {
    id: 'p-faq-1',
    question: 'Are the rates on this page official Zerodha prices?',
    answer:
      'No. Every brokerage rate, tax percentage, and fee shown on this page and inside the calculator is an illustrative SAMPLE figure created solely to demonstrate transparent pricing UI. Actual charges depend on current official broker, exchange, SEBI, stamp duty, and government tax schedules.',
  },
  {
    id: 'p-faq-2',
    question: 'Why is brokerage shown separately from statutory and exchange charges?',
    answer:
      'Platform brokerage is the service fee charged by a broker for executing orders. Statutory taxes (such as STT, GST, and stamp duty) and exchange or regulatory charges are passed through to exchanges and government bodies, so separating them helps users understand the true breakdown of transaction costs.',
  },
  {
    id: 'p-faq-3',
    question: 'How does the sample capped percentage work for Equity Intraday?',
    answer:
      'For each executed leg (buy and sell separately), the calculator takes the lower of 0.025% of that leg’s trade value or ₹15. For example, a smaller trade pays a proportional percentage, while a larger trade hits the sample ₹15 cap per leg.',
  },
  {
    id: 'p-faq-4',
    question: 'Does the calculator include depository (DP) charges or capital gains tax?',
    answer:
      'No. The estimator models illustrative per-order brokerage alongside sample turnover-based taxes and exchange levies. Depository debit fees, margin interest, AMC, and personal income or capital gains taxes are outside the scope of this calculator.',
  },
  {
    id: 'p-faq-5',
    question: 'What happens if I enter zero or leave a field blank?',
    answer:
      'The calculator handles empty or invalid numeric entries safely by prompting for valid non-negative prices and a positive quantity, preventing broken or NaN calculations.',
  },
];

/**
 * Pure calculation helper shared by BrokerageCalculator.
 */
export function calculateSampleCharges({ segment, buyPrice, sellPrice, quantity }) {
  const config = SAMPLE_RATE_CONFIG[segment] ?? SAMPLE_RATE_CONFIG.delivery;
  const safeBuy = Number.isFinite(buyPrice) && buyPrice >= 0 ? buyPrice : 0;
  const safeSell = Number.isFinite(sellPrice) && sellPrice >= 0 ? sellPrice : 0;
  const safeQty = Number.isFinite(quantity) && quantity >= 0 ? quantity : 0;

  const buyValue = safeBuy * safeQty;
  const sellValue = safeSell * safeQty;
  const turnover = buyValue + sellValue;

  const brokerage = config.brokerageCalc(buyValue, sellValue);
  const stt = config.sttSellOnly
    ? sellValue * config.sttRate
    : turnover * config.sttRate;
  const exchangeTxn = turnover * config.exchangeRate;
  const regulatory = turnover * config.regulatoryRate;
  const stampDuty = buyValue * config.stampBuyRate;
  const gst = (brokerage + exchangeTxn + regulatory) * 0.18;

  const statutoryAndExchange = stt + exchangeTxn + regulatory + stampDuty + gst;
  const totalCharges = brokerage + statutoryAndExchange;

  return {
    config,
    buyValue,
    sellValue,
    turnover,
    brokerage,
    stt,
    exchangeTxn,
    regulatory,
    stampDuty,
    gst,
    statutoryAndExchange,
    totalCharges,
  };
}

export function formatINR(value) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Number.isFinite(value) ? value : 0);
}
