import { Link } from 'react-router-dom';
import './Hero.css';

function HeroVisual() {
  return (
    <div className="hero-visual" aria-hidden="true">
      <div className="hero-visual__orb hero-visual__orb--blue" />
      <div className="hero-visual__orb hero-visual__orb--violet" />
      <div className="hero-visual__ring" />

      {/* Main Abstract Deep-Navy Workspace Card */}
      <div className="hero-card hero-card--main">
        <div className="hero-card__header">
          <div className="hero-card__dots">
            <span />
            <span />
            <span />
          </div>
          <span className="hero-card__tag">Illustrative View</span>
        </div>

        <div className="hero-card__title-row">
          <div>
            <p className="hero-card__eyebrow">Portfolio Workspace</p>
            <p className="hero-card__heading">Allocation Overview</p>
          </div>
          <svg
            className="hero-card__donut"
            width="44"
            height="44"
            viewBox="0 0 44 44"
            fill="none"
          >
            <circle cx="22" cy="22" r="16" stroke="rgba(255,255,255,0.08)" strokeWidth="5" />
            <circle
              cx="22"
              cy="22"
              r="16"
              stroke="#3B82F6"
              strokeWidth="5"
              strokeDasharray="46 100"
              strokeLinecap="round"
              transform="rotate(-90 22 22)"
            />
            <circle
              cx="22"
              cy="22"
              r="16"
              stroke="#8B5CF6"
              strokeWidth="5"
              strokeDasharray="24 100"
              strokeDashoffset="-52"
              strokeLinecap="round"
              transform="rotate(-90 22 22)"
            />
            <circle
              cx="22"
              cy="22"
              r="16"
              stroke="#38BDF8"
              strokeWidth="5"
              strokeDasharray="12 100"
              strokeDashoffset="-82"
              strokeLinecap="round"
              transform="rotate(-90 22 22)"
            />
          </svg>
        </div>

        {/* Abstract Growth Curve SVG (no fabricated metrics or numbers) */}
        <div className="hero-card__chart">
          <svg viewBox="0 0 360 156" fill="none" className="hero-card__svg">
            <defs>
              <linearGradient id="hero-line-grad" x1="0" y1="0" x2="360" y2="0" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#3B82F6" />
                <stop offset="55%" stopColor="#60A5FA" />
                <stop offset="100%" stopColor="#A78BFA" />
              </linearGradient>
              <linearGradient id="hero-area-grad" x1="180" y1="18" x2="180" y2="148" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.34" />
                <stop offset="70%" stopColor="#7C3AED" stopOpacity="0.08" />
                <stop offset="100%" stopColor="#0B1220" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="hero-bar-grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#60A5FA" stopOpacity="0.03" />
              </linearGradient>
            </defs>

            {/* Horizontal subtle guide lines */}
            <line x1="0" y1="30" x2="360" y2="30" stroke="rgba(255,255,255,0.07)" strokeDasharray="4 6" />
            <line x1="0" y1="68" x2="360" y2="68" stroke="rgba(255,255,255,0.07)" strokeDasharray="4 6" />
            <line x1="0" y1="106" x2="360" y2="106" stroke="rgba(255,255,255,0.07)" strokeDasharray="4 6" />
            <line x1="0" y1="144" x2="360" y2="144" stroke="rgba(255,255,255,0.1)" />

            {/* Abstract background histogram bars */}
            <rect x="20" y="116" width="12" height="28" rx="4" fill="url(#hero-bar-grad)" />
            <rect x="52" y="102" width="12" height="42" rx="4" fill="url(#hero-bar-grad)" />
            <rect x="84" y="108" width="12" height="36" rx="4" fill="url(#hero-bar-grad)" />
            <rect x="116" y="88" width="12" height="56" rx="4" fill="url(#hero-bar-grad)" />
            <rect x="148" y="96" width="12" height="48" rx="4" fill="url(#hero-bar-grad)" />
            <rect x="180" y="76" width="12" height="68" rx="4" fill="url(#hero-bar-grad)" />
            <rect x="212" y="82" width="12" height="62" rx="4" fill="url(#hero-bar-grad)" />
            <rect x="244" y="60" width="12" height="84" rx="4" fill="url(#hero-bar-grad)" />
            <rect x="276" y="54" width="12" height="90" rx="4" fill="url(#hero-bar-grad)" />
            <rect x="308" y="38" width="12" height="106" rx="4" fill="url(#hero-bar-grad)" />
            <rect x="336" y="28" width="12" height="116" rx="4" fill="url(#hero-bar-grad)" />

            {/* Translucent area beneath abstract curve */}
            <path
              d="M8 126C38 118 54 96 86 102C116 108 134 74 166 78C198 82 214 58 248 56C276 54 300 32 348 22V144H8V126Z"
              fill="url(#hero-area-grad)"
            />

            {/* Main smooth spline */}
            <path
              d="M8 126C38 118 54 96 86 102C116 108 134 74 166 78C198 82 214 58 248 56C276 54 300 32 348 22"
              stroke="url(#hero-line-grad)"
              strokeWidth="3"
              strokeLinecap="round"
            />

            {/* Subtle highlighted anchor nodes */}
            <circle cx="166" cy="78" r="4.5" fill="#0B1220" stroke="#60A5FA" strokeWidth="2.5" />
            <circle cx="248" cy="56" r="4.5" fill="#0B1220" stroke="#818CF8" strokeWidth="2.5" />
            <circle cx="348" cy="22" r="9" fill="#8B5CF6" fillOpacity="0.24" />
            <circle cx="348" cy="22" r="4.5" fill="#FFFFFF" stroke="#8B5CF6" strokeWidth="2.5" />
          </svg>
        </div>

        {/* Conceptual allocation bars */}
        <div className="hero-card__segments">
          <div className="hero-segment">
            <span className="hero-segment__label">
              <span className="hero-segment__dot hero-segment__dot--blue" />
              Equities
            </span>
            <div className="hero-segment__track">
              <div className="hero-segment__fill hero-segment__fill--blue" />
            </div>
          </div>
          <div className="hero-segment">
            <span className="hero-segment__label">
              <span className="hero-segment__dot hero-segment__dot--violet" />
              Funds
            </span>
            <div className="hero-segment__track">
              <div className="hero-segment__fill hero-segment__fill--violet" />
            </div>
          </div>
          <div className="hero-segment">
            <span className="hero-segment__label">
              <span className="hero-segment__dot hero-segment__dot--cyan" />
              Fixed Income
            </span>
            <div className="hero-segment__track">
              <div className="hero-segment__fill hero-segment__fill--cyan" />
            </div>
          </div>
        </div>
      </div>

      {/* Floating Feature Cards */}
      <div className="hero-float-group">
        <div className="hero-float hero-float--top">
          <span className="hero-float__icon hero-float__icon--blue">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 3L4 7V12C4 16.5 7.4 20.6 12 22C16.6 20.6 20 16.5 20 12V7L12 3Z"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinejoin="round"
              />
              <path
                d="M9 12L11 14L15 10"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <div className="hero-float__text">
            <p className="hero-float__title">Transparent Pricing</p>
            <p className="hero-float__subtitle">Clear, structured costs</p>
          </div>
        </div>

        <div className="hero-float hero-float--bottom">
          <span className="hero-float__icon hero-float__icon--violet">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path
                d="M4 17L9.5 11.5L13.5 15.5L20 9"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M15 9H20V14"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <div className="hero-float__text">
            <p className="hero-float__title">Unified Workspace</p>
            <p className="hero-float__subtitle">Tools &amp; insights together</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Hero() {
  const handleOpenAccountClick = () => {
    const target = document.getElementById('open-account');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="hero__bg-grid" aria-hidden="true" />
      <div className="container hero__inner">
        <div className="hero__content">
          <p className="hero__eyebrow">
            <span className="hero__eyebrow-dot" aria-hidden="true" />
            <span>SMARTER INVESTING. BETTER POSSIBILITIES.</span>
          </p>

          <h1 id="hero-heading" className="hero__title">
            <span className="hero__title-line">Invest in Your Future.</span>
            <span className="hero__title-line hero__title-line--accent">
              Build Wealth with Confidence.
            </span>
          </h1>

          <p className="hero__description">
            Explore a smarter approach to investing with powerful tools,
            transparent pricing and a platform designed to help you make
            informed financial decisions.
          </p>

          <div className="hero__actions">
            <Link to="/products" className="hero__btn hero__btn--primary">
              <span>Explore Products</span>
              <svg
                className="hero__btn-icon"
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M3.75 9H14.25M14.25 9L9.75 4.5M14.25 9L9.75 13.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>

            <Link
              to="/#open-account"
              className="hero__btn hero__btn--secondary"
              onClick={handleOpenAccountClick}
            >
              Open an Account
            </Link>
          </div>
        </div>

        <HeroVisual />
      </div>
    </section>
  );
}

export default Hero;
