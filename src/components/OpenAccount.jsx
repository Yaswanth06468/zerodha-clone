import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Reveal from './Reveal';
import { trapDialogFocus } from '../utils/focusTrap';
import './OpenAccount.css';

const PREVIEW_STEPS = [
  {
    num: '01',
    title: 'Explore the Platform',
    desc: 'Preview Kite, Console, Coin, and Kite Connect interface concepts.',
  },
  {
    num: '02',
    title: 'Review Sample Pricing',
    desc: 'Estimate brokerage separately from statutory taxes and exchange fees.',
  },
  {
    num: '03',
    title: 'Build Market Understanding',
    desc: 'Follow structured educational guides before taking real financial steps.',
  },
];

function OpenAccount() {
  const [noticeOpen, setNoticeOpen] = useState(false);
  const triggerRef = useRef(null);
  const closeRef = useRef(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    if (!noticeOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setNoticeOpen(false);
        triggerRef.current?.focus();
      } else {
        trapDialogFocus(event, dialogRef.current);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [noticeOpen]);

  const handleClose = () => {
    setNoticeOpen(false);
    triggerRef.current?.focus();
  };

  return (
    <section
      id="open-account"
      className="open-account"
      aria-labelledby="open-account-heading"
    >
      <div className="container">
        <Reveal>
          <div className="open-account__card">
          <div className="open-account__grid-bg" aria-hidden="true" />
          <div className="open-account__inner">
            <div className="open-account__content">
              <p className="open-account__eyebrow">
                <span className="open-account__eyebrow-dot" aria-hidden="true" />
                <span>Start Your Exploration</span>
              </p>

              <h2 id="open-account-heading" className="open-account__title">
                Ready to Explore a Smarter{' '}
                <span className="open-account__title-accent">
                  Investing Experience?
                </span>
              </h2>

              <p className="open-account__description">
                Walk through our product ecosystem, try the sample brokerage
                estimator, and study core investing concepts inside a calm,
                modern interface built around clarity.
              </p>

              <div className="open-account__actions">
                <button
                  ref={triggerRef}
                  type="button"
                  className="open-account__btn open-account__btn--primary"
                  onClick={() => setNoticeOpen(true)}
                >
                  <span>Open an Account</span>
                  <svg className="btn-arrow" width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                    <path
                      d="M3.75 9H14.25M14.25 9L9.75 4.5M14.25 9L9.75 13.5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>

                <Link
                  to="/products"
                  className="open-account__btn open-account__btn--secondary"
                >
                  Explore Products
                </Link>
              </div>

              <p className="open-account__note">
                Frontend demonstration only — live account registration is not
                active on this site.
              </p>
            </div>

            <div className="open-account__visual" aria-label="Account exploration steps">
              <div className="open-account__visual-header">
                <span className="open-account__visual-title">Guided Preview</span>
                <span className="open-account__visual-badge">Demo Flow</span>
              </div>

              <ol className="open-account__steps">
                {PREVIEW_STEPS.map((step) => (
                  <li key={step.num} className="open-account__step">
                    <span className="open-account__step-num" aria-hidden="true">
                      {step.num}
                    </span>
                    <div>
                      <p className="open-account__step-title">{step.title}</p>
                      <p className="open-account__step-desc">{step.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
          </div>
        </Reveal>
      </div>

      {noticeOpen && (
        <div
          className="oa-modal__backdrop"
          onClick={handleClose}
        >
          <div
            ref={dialogRef}
            className="oa-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="oa-modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              ref={closeRef}
              type="button"
              className="oa-modal__close"
              aria-label="Close dialog"
              onClick={handleClose}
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

            <span className="oa-modal__badge">Demo Preview</span>
            <h3 id="oa-modal-title" className="oa-modal__title">
              Account Registration Is Not Active
            </h3>
            <p className="oa-modal__text">
              This Zerodha Clone project is a frontend-only demonstration. No
              live brokerage account is created and no personal or financial
              information is collected. You can explore the sample brokerage
              calculator or beginner guides next.
            </p>

            <div className="oa-modal__links">
              <Link
                to="/pricing#calculator"
                className="oa-modal__link oa-modal__link--primary"
                onClick={() => setNoticeOpen(false)}
              >
                Sample Calculator
              </Link>
              <Link
                to="/education"
                className="oa-modal__link oa-modal__link--secondary"
                onClick={() => setNoticeOpen(false)}
              >
                Start Learning
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default OpenAccount;
