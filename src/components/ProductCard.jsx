import { Link } from 'react-router-dom';
import './ProductCard.css';

function ProductMockup({ type }) {
  if (type === 'trading') {
    return (
      <div className="p-mockup" aria-hidden="true">
        <div className="p-mockup__bar">
          <div className="p-mockup__dots">
            <span />
            <span />
            <span />
          </div>
          <span className="p-mockup__label">Workspace Concept</span>
        </div>
        <div className="p-trading">
          <div className="p-trading__chart">
            <svg viewBox="0 0 180 86" fill="none">
              <defs>
                <linearGradient id="pk-line" x1="0" y1="0" x2="180" y2="0" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#3B82F6" />
                  <stop offset="100%" stopColor="#A78BFA" />
                </linearGradient>
                <linearGradient id="pk-fill" x1="90" y1="10" x2="90" y2="82" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.34" />
                  <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
                </linearGradient>
              </defs>
              <line x1="0" y1="24" x2="180" y2="24" stroke="rgba(255,255,255,0.08)" strokeDasharray="3 4" />
              <line x1="0" y1="54" x2="180" y2="54" stroke="rgba(255,255,255,0.08)" strokeDasharray="3 4" />
              <path
                d="M4 68C26 62 40 46 62 48C86 50 100 28 124 32C146 36 160 18 176 14V82H4V68Z"
                fill="url(#pk-fill)"
              />
              <path
                d="M4 68C26 62 40 46 62 48C86 50 100 28 124 32C146 36 160 18 176 14"
                stroke="url(#pk-line)"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <circle cx="176" cy="14" r="3.5" fill="#FFFFFF" stroke="#8B5CF6" strokeWidth="2" />
            </svg>
          </div>
          <div className="p-trading__ticket">
            <div className="p-trading__tabs">
              <span className="p-trading__tab p-trading__tab--active">Buy</span>
              <span className="p-trading__tab">Sell</span>
            </div>
            <div className="p-trading__line" />
            <div className="p-trading__line p-trading__line--short" />
            <div className="p-trading__btn">Review Order</div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'analytics') {
    return (
      <div className="p-mockup" aria-hidden="true">
        <div className="p-mockup__bar">
          <div className="p-mockup__dots">
            <span />
            <span />
            <span />
          </div>
          <span className="p-mockup__label">Allocation Concept</span>
        </div>
        <div className="p-analytics">
          <div className="p-analytics__row">
            <svg width="68" height="68" viewBox="0 0 68 68" fill="none">
              <circle cx="34" cy="34" r="24" stroke="rgba(255,255,255,0.08)" strokeWidth="8" />
              <circle cx="34" cy="34" r="24" stroke="#3B82F6" strokeWidth="8" strokeDasharray="68 151" strokeLinecap="round" transform="rotate(-90 34 34)" />
              <circle cx="34" cy="34" r="24" stroke="#8B5CF6" strokeWidth="8" strokeDasharray="40 151" strokeDashoffset="-76" strokeLinecap="round" transform="rotate(-90 34 34)" />
              <circle cx="34" cy="34" r="24" stroke="#38BDF8" strokeWidth="8" strokeDasharray="24 151" strokeDashoffset="-122" strokeLinecap="round" transform="rotate(-90 34 34)" />
            </svg>
            <div className="p-analytics__bars">
              <div className="p-analytics__bar-item">
                <span className="p-analytics__bar-label">Equities</span>
                <div className="p-analytics__track">
                  <div className="p-analytics__fill p-analytics__fill--blue" />
                </div>
              </div>
              <div className="p-analytics__bar-item">
                <span className="p-analytics__bar-label">Mutual Funds</span>
                <div className="p-analytics__track">
                  <div className="p-analytics__fill p-analytics__fill--violet" />
                </div>
              </div>
              <div className="p-analytics__bar-item">
                <span className="p-analytics__bar-label">Fixed Income</span>
                <div className="p-analytics__track">
                  <div className="p-analytics__fill p-analytics__fill--cyan" />
                </div>
              </div>
            </div>
          </div>
          <div className="p-analytics__chips">
            <span className="p-analytics__chip">Holdings View</span>
            <span className="p-analytics__chip">Statements</span>
            <span className="p-analytics__chip">Tags</span>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'funds') {
    return (
      <div className="p-mockup" aria-hidden="true">
        <div className="p-mockup__bar">
          <div className="p-mockup__dots">
            <span />
            <span />
            <span />
          </div>
          <span className="p-mockup__label">Fund Basket Concept</span>
        </div>
        <div className="p-funds">
          <div className="p-fund-row">
            <span className="p-fund-row__left">
              <span className="p-fund-row__dot p-fund-row__dot--violet" />
              <span className="p-fund-row__name">Index Fund Category</span>
            </span>
            <span className="p-fund-row__pill">SIP Plan</span>
          </div>
          <div className="p-fund-row">
            <span className="p-fund-row__left">
              <span className="p-fund-row__dot p-fund-row__dot--blue" />
              <span className="p-fund-row__name">Balanced Hybrid Category</span>
            </span>
            <span className="p-fund-row__pill">Scheduled</span>
          </div>
          <div className="p-fund-row">
            <span className="p-fund-row__left">
              <span className="p-fund-row__dot p-fund-row__dot--cyan" />
              <span className="p-fund-row__name">Short-Term Debt Category</span>
            </span>
            <span className="p-fund-row__pill">Flexible</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-mockup" aria-hidden="true">
      <div className="p-mockup__bar">
        <div className="p-mockup__dots">
          <span />
          <span />
          <span />
        </div>
        <span className="p-mockup__label">REST API Concept</span>
      </div>
      <pre className="p-code">
        <span className="p-code__method">GET</span> /v1/portfolio/holdings{'\n'}
        {'{\n'}
        {'  '}<span className="p-code__key">&quot;status&quot;</span>: <span className="p-code__str">&quot;example&quot;</span>,{'\n'}
        {'  '}<span className="p-code__key">&quot;format&quot;</span>: <span className="p-code__str">&quot;application/json&quot;</span>,{'\n'}
        {'  '}<span className="p-code__key">&quot;stream&quot;</span>: <span className="p-code__str">&quot;websocket-ready&quot;</span>{'\n'}
        {'}'}
      </pre>
    </div>
  );
}

function ProductCard({ product }) {
  return (
    <article
      id={product.id}
      className={`product-card product-card--${product.theme}`}
    >
      <div className={`product-card__stage product-card__stage--${product.theme}`}>
        <ProductMockup type={product.mockupType} />
      </div>

      <div className="product-card__body">
        <div className="product-card__meta">
          <span className={`product-card__category product-card__category--${product.theme}`}>
            {product.category}
          </span>
          <span className="product-card__concept">Illustrative UI</span>
        </div>

        <h2 className="product-card__name">{product.name}</h2>
        <p className="product-card__tagline">{product.tagline}</p>
        <p className="product-card__description">{product.description}</p>

        <ul className="product-card__features">
          {product.features.map((feature) => (
            <li key={feature} className="product-card__feature">
              <svg
                className="product-card__check"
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
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <Link to={product.ctaTo} className="product-card__cta">
          <span>{product.ctaLabel}</span>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Link>
      </div>
    </article>
  );
}

export default ProductCard;
