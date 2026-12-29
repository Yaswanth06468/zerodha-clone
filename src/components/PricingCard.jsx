import './PricingCard.css';

function PricingCard({ tier, onEstimate }) {
  return (
    <article className={`pricing-card pricing-card--${tier.accent}`}>
      <div className="pricing-card__top">
        <h3 className="pricing-card__segment">{tier.segment}</h3>
        <span className="pricing-card__badge">{tier.badge}</span>
      </div>

      <div className="pricing-card__rate-wrap">
        <p className="pricing-card__rate">{tier.rate}</p>
        <p className="pricing-card__unit">{tier.unit}</p>
      </div>

      <p className="pricing-card__description">{tier.description}</p>

      <ul className="pricing-card__list">
        {tier.highlights.map((item) => (
          <li key={item} className="pricing-card__item">
            <svg
              className="pricing-card__check"
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M3.5 8.5L6.5 11.5L12.5 5"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <button
        type="button"
        className="pricing-card__btn"
        onClick={() => onEstimate(tier.ctaTarget)}
      >
        <span>{tier.ctaLabel}</span>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path
            d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </article>
  );
}

export default PricingCard;
