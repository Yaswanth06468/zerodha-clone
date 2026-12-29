import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import './Navbar.css';

const NAV_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/products', label: 'Products' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/education', label: 'Education' },
];

function BrandMark() {
  return (
    <svg
      className="navbar__logo-mark"
      width="34"
      height="34"
      viewBox="0 0 34 34"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="zc-mark-grad" x1="7" y1="25" x2="27" y2="9" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#8B5CF6" />
        </linearGradient>
      </defs>
      <rect width="34" height="34" rx="9" fill="#0B1220" />
      <rect x="0.75" y="0.75" width="32.5" height="32.5" rx="8.25" stroke="url(#zc-mark-grad)" strokeOpacity="0.45" strokeWidth="1.5" />
      <path
        d="M9 22.5L15 13L19.5 18.5L25 10.5"
        stroke="url(#zc-mark-grad)"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="25" cy="10.5" r="2.2" fill="#A78BFA" />
      <path d="M9 25.5H25" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMenuOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [menuOpen]);

  const handleOpenAccountClick = () => {
    setMenuOpen(false);
    if (location.pathname === '/') {
      const target = document.getElementById('open-account');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <>
      <header className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}>
        <div className="container navbar__inner">
          <Link
            to="/"
            className="navbar__brand"
            aria-label="Zerodha Clone — Home"
            onClick={() => setMenuOpen(false)}
          >
            <BrandMark />
            <span className="navbar__wordmark">
              <span className="navbar__wordmark-primary">ZERODHA</span>{' '}
              <span className="navbar__wordmark-secondary">CLONE</span>
            </span>
          </Link>

          <nav className="navbar__nav" aria-label="Primary navigation">
            <ul className="navbar__list">
              {NAV_LINKS.map((link) => (
                <li key={link.to} className="navbar__item">
                  <NavLink
                    to={link.to}
                    end={link.end}
                    className={({ isActive }) =>
                      `navbar__link${isActive ? ' navbar__link--active' : ''}`
                    }
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="navbar__actions">
            <Link
              to="/#open-account"
              className="navbar__cta"
              onClick={handleOpenAccountClick}
            >
              <span>Open Account</span>
              <svg
                className="navbar__cta-icon"
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>

            <button
              ref={toggleRef}
              type="button"
              className={`navbar__toggle${menuOpen ? ' navbar__toggle--open' : ''}`}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <span className="navbar__toggle-line" />
              <span className="navbar__toggle-line" />
              <span className="navbar__toggle-line" />
            </button>
          </div>
        </div>

        <div
          id="mobile-navigation"
          className={`navbar__mobile${menuOpen ? ' navbar__mobile--open' : ''}`}
          aria-hidden={!menuOpen}
        >
          <div className="container navbar__mobile-inner">
            <nav aria-label="Mobile navigation">
              <ul className="navbar__mobile-list">
                {NAV_LINKS.map((link) => (
                  <li key={link.to}>
                    <NavLink
                      to={link.to}
                      end={link.end}
                      tabIndex={menuOpen ? 0 : -1}
                      className={({ isActive }) =>
                        `navbar__mobile-link${isActive ? ' navbar__mobile-link--active' : ''}`
                      }
                      onClick={() => setMenuOpen(false)}
                    >
                      {link.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>

            <Link
              to="/#open-account"
              tabIndex={menuOpen ? 0 : -1}
              className="navbar__cta navbar__cta--mobile"
              onClick={handleOpenAccountClick}
            >
              <span>Open Account</span>
              <svg
                className="navbar__cta-icon"
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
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
        </div>
      </header>

      {menuOpen && (
        <div
          className="navbar__backdrop"
          aria-hidden="true"
          onClick={() => setMenuOpen(false)}
        />
      )}
    </>
  );
}

export default Navbar;
