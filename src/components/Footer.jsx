import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { trapDialogFocus } from '../utils/focusTrap';
import './Footer.css';

const COMPANY_LINKS = [
  { label: 'About', to: '/about' },
  { label: 'Products', to: '/products' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Education', to: '/education' },
];

const PRODUCT_LINKS = [
  { label: 'Kite', to: '/products#kite' },
  { label: 'Console', to: '/products#console' },
  { label: 'Coin', to: '/products#coin' },
  { label: 'Kite Connect', to: '/products#kite-connect' },
];

const INFO_NOTICES = {
  contact: {
    badge: 'Placeholder Info',
    title: 'Contact Information',
    text: 'This frontend demonstration project does not operate a live customer support desk or publish an official support address. No messages or personal details are collected.',
  },
  privacy: {
    badge: 'Placeholder Notice',
    title: 'Privacy Policy',
    text: 'No live backend, cookies for advertising, or personal data collection exist in this React demonstration. A formal privacy policy is required before connecting any real user services.',
  },
  terms: {
    badge: 'Placeholder Notice',
    title: 'Terms and Conditions',
    text: 'This site is an independent UI showcase and does not provide brokerage, trading, or investment services. No binding terms or customer agreements apply here.',
  },
};

const SOCIAL_LINKS = [
  {
    label: 'GitHub',
    href: 'https://example.com/zerodha-clone-github',
  },
  {
    label: 'LinkedIn',
    href: 'https://example.com/zerodha-clone-linkedin',
  },
  {
    label: 'X / Twitter',
    href: 'https://example.com/zerodha-clone-x',
  },
  {
    label: 'YouTube',
    href: 'https://example.com/zerodha-clone-youtube',
  },
];

function FooterBrandMark() {
  return (
    <svg width="34" height="34" viewBox="0 0 34 34" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="zc-footer-mark-grad" x1="7" y1="25" x2="27" y2="9" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="100%" stopColor="#A78BFA" />
        </linearGradient>
      </defs>
      <rect width="34" height="34" rx="9" fill="#162033" />
      <rect
        x="0.75"
        y="0.75"
        width="32.5"
        height="32.5"
        rx="8.25"
        stroke="url(#zc-footer-mark-grad)"
        strokeOpacity="0.55"
        strokeWidth="1.5"
      />
      <path
        d="M9 22.5L15 13L19.5 18.5L25 10.5"
        stroke="url(#zc-footer-mark-grad)"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="25" cy="10.5" r="2.2" fill="#C4B5FD" />
      <path d="M9 25.5H25" stroke="#FFFFFF" strokeOpacity="0.28" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

function Footer() {
  const [activeNotice, setActiveNotice] = useState(null);
  const closeRef = useRef(null);
  const dialogRef = useRef(null);
  const lastTriggerRef = useRef(null);

  useEffect(() => {
    if (!activeNotice) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setActiveNotice(null);
        lastTriggerRef.current?.focus();
      } else {
        trapDialogFocus(event, dialogRef.current);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [activeNotice]);

  const openNotice = (key, event) => {
    lastTriggerRef.current = event.currentTarget;
    setActiveNotice(key);
  };

  const closeNotice = () => {
    setActiveNotice(null);
    lastTriggerRef.current?.focus();
  };

  const currentNotice = activeNotice ? INFO_NOTICES[activeNotice] : null;

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          {/* Brand Column */}
          <div className="footer__brand-col">
            <Link to="/" className="footer__brand" aria-label="Zerodha Clone — Home">
              <FooterBrandMark />
              <span className="footer__wordmark">
                <span className="footer__wordmark-primary">ZERODHA</span>{' '}
                <span className="footer__wordmark-secondary">CLONE</span>
              </span>
            </Link>

            <p className="footer__description">
              An original fintech frontend showcase focused on calm typography,
              modular React architecture, transparent sample pricing, and
              beginner-friendly market education.
            </p>

            <p className="footer__social-label">
              Social links (placeholder URLs)
            </p>
            <div className="footer__socials">
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer__social-link"
                  aria-label={`${item.label} (placeholder external link)`}
                >
                  <span>{item.label}</span>
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                    <path
                      d="M4.5 2.5H9.5V7.5M9.5 2.5L2.5 9.5"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          <div className="footer__links-grid">
            <div>
              <h2 className="footer__col-title">Company</h2>
              <ul className="footer__list">
                {COMPANY_LINKS.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className="footer__link">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="footer__col-title">Products</h2>
              <ul className="footer__list">
                {PRODUCT_LINKS.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className="footer__link">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="footer__col-title">Helpful</h2>
              <ul className="footer__list">
                <li>
                  <Link to="/pricing#pricing-faq" className="footer__link">
                    FAQs
                  </Link>
                </li>
                <li>
                  <button
                    type="button"
                    className="footer__link"
                    onClick={(e) => openNotice('contact', e)}
                  >
                    Contact
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    className="footer__link"
                    onClick={(e) => openNotice('privacy', e)}
                  >
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    className="footer__link"
                    onClick={(e) => openNotice('terms', e)}
                  >
                    Terms and Conditions
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copyright">
            &copy; {new Date().getFullYear()} Zerodha Clone. Frontend
            demonstration project — not affiliated with Zerodha Broking Ltd.
          </p>
          <p className="footer__disclaimer">
            <strong>Disclaimer:</strong> All pricing figures, calculator rates,
            recognitions, platform capability metrics, team profiles, and social
            links on this website are illustrative placeholders created for UI
            demonstration only. Nothing here constitutes financial, tax, or
            investment advice, a live brokerage offer, or an active account
            registration system.
          </p>
        </div>
      </div>

      {currentNotice && (
        <div
          className="footer-modal__backdrop"
          onClick={closeNotice}
        >
          <div
            ref={dialogRef}
            className="footer-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="footer-modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              ref={closeRef}
              type="button"
              className="footer-modal__close"
              aria-label="Close notice"
              onClick={closeNotice}
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <path
                  d="M4.5 4.5L13.5 13.5M13.5 4.5L4.5 13.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </button>

            <span className="footer-modal__badge">{currentNotice.badge}</span>
            <h3 id="footer-modal-title" className="footer-modal__title">
              {currentNotice.title}
            </h3>
            <p className="footer-modal__text">{currentNotice.text}</p>
            <button
              type="button"
              className="footer-modal__btn"
              onClick={closeNotice}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </footer>
  );
}

export default Footer;
