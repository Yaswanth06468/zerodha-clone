import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import SectionHeader from '../components/SectionHeader';
import PricingCard from '../components/PricingCard';
import BrokerageCalculator from '../components/BrokerageCalculator';
import FAQ from '../components/FAQ';
import Reveal from '../components/Reveal';
import {
  ADDITIONAL_CHARGES,
  PRICING_FAQS,
  PRICING_TIERS,
  SAMPLE_RATE_CONFIG,
} from '../data/pricingData';
import './Pricing.css';

function Pricing() {
  const [selectedSegment, setSelectedSegment] = useState('delivery');
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [hash]);

  const handleEstimate = (segmentId) => {
    setSelectedSegment(segmentId);
    const target = document.getElementById('calculator');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="pricing-page">
      {/* Pricing Hero */}
      <section className="pricing-hero" aria-labelledby="pricing-hero-heading">
        <div className="pricing-hero__grid-bg" aria-hidden="true" />
        <div className="container pricing-hero__inner">
          <p className="pricing-hero__eyebrow">
            <span className="pricing-hero__dot" aria-hidden="true" />
            <span>Pricing &amp; Brokerage</span>
          </p>
          <h1 id="pricing-hero-heading" className="pricing-hero__title">
            Clear Pricing,{' '}
            <span className="pricing-hero__accent">Clearly Explained.</span>
          </h1>
          <p className="pricing-hero__description">
            Understand how platform brokerage differs from statutory taxes and
            exchange fees across Equity Delivery, Equity Intraday, and Futures
            &amp; Options.
          </p>
          <p className="pricing-hero__notice">
            SAMPLE RATES ONLY — Every rate and tax percentage below is an
            illustrative demonstration figure, not current official Zerodha or
            regulatory pricing.
          </p>
        </div>
      </section>

      {/* Brokerage Comparison Cards */}
      <section className="pricing-tiers" aria-labelledby="pricing-tiers-heading">
        <div className="container">
          <Reveal>
            <SectionHeader
              id="pricing-tiers-heading"
              eyebrow="Comparison Cards"
              title="Sample Segment Pricing"
              description="Select any segment below to load its illustrative model into the brokerage calculator."
              note="Brokerage is shown separately from statutory taxes, exchange charges, and depository fees."
            />
          </Reveal>

          <Reveal className="pricing-tiers__grid" delay={80}>
            {PRICING_TIERS.map((tier) => (
              <PricingCard
                key={tier.id}
                tier={tier}
                onEstimate={handleEstimate}
              />
            ))}
          </Reveal>
        </div>
      </section>

      {/* Interactive Brokerage Calculator */}
      <section
        id="calculator"
        className="pricing-calculator"
        aria-labelledby="calculator-heading"
      >
        <div className="container">
          <Reveal>
            <SectionHeader
              id="calculator-heading"
              eyebrow="Interactive Estimator"
              title="Sample Brokerage Calculator"
              description="Experiment with segment, buy price, sell price, and quantity to see how turnover, brokerage, and statutory charges separate."
              note="All figures use illustrative SAMPLE demonstration rates."
            />
          </Reveal>

          <Reveal delay={80}>
            <BrokerageCalculator
              segment={selectedSegment}
              onSegmentChange={setSelectedSegment}
            />
          </Reveal>
        </div>
      </section>

      {/* Additional Statutory & Exchange Charges */}
      <section className="pricing-charges" aria-labelledby="charges-heading">
        <div className="container">
          <Reveal>
            <SectionHeader
              id="charges-heading"
              eyebrow="Beyond Brokerage"
              title="Statutory & Exchange Charges"
              description="Even when sample brokerage is low or zero, external government taxes and exchange infrastructure levies remain separate."
            />
          </Reveal>

          <Reveal className="pricing-charges__grid" delay={80}>
            {ADDITIONAL_CHARGES.map((charge) => (
              <article key={charge.id} className="charge-card">
                <span className="charge-card__code">{charge.code}</span>
                <h3 className="charge-card__title">{charge.title}</h3>
                <p className="charge-card__sample">{charge.sampleNote}</p>
                <p className="charge-card__description">{charge.description}</p>
              </article>
            ))}
          </Reveal>

          <Reveal className="pricing-table-wrap" delay={120}>
            <div role="region" aria-label="Sample segment summary table">
              <table className="pricing-table">
                <thead>
                  <tr>
                    <th>Segment</th>
                    <th>Sample Brokerage</th>
                    <th>Sample STT</th>
                    <th>Sample Stamp Duty</th>
                    <th>Exchange / Reg / GST</th>
                  </tr>
                </thead>
                <tbody>
                  {Object.values(SAMPLE_RATE_CONFIG).map((cfg) => (
                    <tr key={cfg.id}>
                      <td>{cfg.label}</td>
                      <td>{cfg.brokerageSummary}</td>
                      <td>{cfg.sttLabel}</td>
                      <td>{cfg.stampLabel}</td>
                      <td>0.003% exch, 0.0001% reg, 18% GST on fees (sample)</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Pricing FAQ */}
      <section
        id="pricing-faq"
        className="pricing-faq"
        aria-labelledby="pricing-faq-heading"
      >
        <div className="container">
          <Reveal>
            <SectionHeader
              id="pricing-faq-heading"
              eyebrow="Pricing FAQ"
              title="Common Questions on Costs"
              description="Quick answers explaining sample calculations, fee separation, and calculator scope."
            />
          </Reveal>

          <Reveal delay={80}>
            <FAQ items={PRICING_FAQS} defaultOpenId={PRICING_FAQS[0].id} />
          </Reveal>

          <Reveal delay={120}>
            <p className="pricing-disclaimer">
              <strong>Important Disclaimer:</strong> This page is a frontend
              demonstration using illustrative SAMPLE brokerage, exchange, and
              statutory rates. It does not represent current official Zerodha
              pricing, SEBI mandates, or tax advice. Actual charges depend on
              current applicable rates published by your broker, exchanges, and
              government authorities.
            </p>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

export default Pricing;
