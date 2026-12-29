import { Link } from 'react-router-dom';
import SectionHeader from '../components/SectionHeader';
import Reveal from '../components/Reveal';
import {
  CORE_VALUES,
  INTRO_HIGHLIGHTS,
  TEAM_PROFILES,
} from '../data/aboutData';
import './About.css';

function ValueIcon({ name }) {
  switch (name) {
    case 'eye':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M2.5 12C4.6 7.9 8 5.75 12 5.75C16 5.75 19.4 7.9 21.5 12C19.4 16.1 16 18.25 12 18.25C8 18.25 4.6 16.1 2.5 12Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
    case 'cpu':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="7" y="7" width="10" height="10" rx="2" stroke="currentColor" strokeWidth="1.8" />
          <path d="M9.5 3.5V7M14.5 3.5V7M9.5 17V20.5M14.5 17V20.5M3.5 9.5H7M3.5 14.5H7M17 9.5H20.5M17 14.5H20.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'compass':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.8" />
          <path d="M14.8 9.2L13.4 13.4L9.2 14.8L10.6 10.6L14.8 9.2Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
      );
    default:
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 3L4 7V12C4 16.5 7.4 20.6 12 22C16.6 20.6 20 16.5 20 12V7L12 3Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M9 12L11 14L15 10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}

function About() {
  return (
    <div className="about-page">
      {/* 1. About Hero Section */}
      <section className="about-hero" aria-labelledby="about-hero-heading">
        <div className="about-hero__grid-bg" aria-hidden="true" />
        <div className="container about-hero__inner">
          <div className="about-hero__content">
            <p className="about-hero__eyebrow">
              <span className="about-hero__dot" aria-hidden="true" />
              <span>About Zerodha Clone</span>
            </p>
            <h1 id="about-hero-heading" className="about-hero__title">
              Rethinking How Modern{' '}
              <span className="about-hero__title-accent">
                Investing Feels.
              </span>
            </h1>
            <p className="about-hero__description">
              An original fintech frontend experience crafted to bring together
              calm visual hierarchy, transparent structure, and modern web
              engineering — without copying legacy brokerage designs.
            </p>
          </div>

          <div className="about-hero__panel" aria-label="Platform design focus">
            <div className="about-hero__panel-row">
              <span className="about-hero__panel-dot about-hero__panel-dot--blue" aria-hidden="true" />
              <div>
                <p className="about-hero__panel-title">Original Fintech Identity</p>
                <p className="about-hero__panel-text">Deep navy, electric blue, and violet design language</p>
              </div>
            </div>
            <div className="about-hero__panel-row">
              <span className="about-hero__panel-dot about-hero__panel-dot--violet" aria-hidden="true" />
              <div>
                <p className="about-hero__panel-title">Honest Presentation</p>
                <p className="about-hero__panel-text">Illustrative sample data labeled transparently throughout</p>
              </div>
            </div>
            <div className="about-hero__panel-row">
              <span className="about-hero__panel-dot about-hero__panel-dot--cyan" aria-hidden="true" />
              <div>
                <p className="about-hero__panel-title">Accessible Architecture</p>
                <p className="about-hero__panel-text">Semantic HTML, keyboard support, and fluid layouts</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Company Introduction */}
      <section className="about-intro" aria-labelledby="about-intro-heading">
        <Reveal className="container about-intro__inner">
          <div className="about-intro__copy">
            <SectionHeader
              id="about-intro-heading"
              align="left"
              eyebrow="Who We Are"
              title="A Cleaner Foundation for Financial Platforms"
              description="Modern investing interfaces often overwhelm users with dense tables, noisy tickers, and cluttered layouts. This project explores a calmer alternative built around clarity and focus."
            />
            <p className="about-intro__paragraph">
              Structured as a scalable React application, Zerodha Clone pairs
              reusable UI modules with a disciplined design-token system. Every
              section is designed to read comfortably on mobile phones, tablets,
              and widescreen displays while maintaining crisp visual contrast.
            </p>
            <p className="about-intro__paragraph">
              All brand elements, sample metrics, recognitions, and team cards
              presented across this site are original illustrative placeholders
              created purely for frontend demonstration — independent of the
              real Zerodha brand, services, or claims.
            </p>
          </div>

          <aside className="about-intro__card" aria-label="Design foundation highlights">
            <p className="about-intro__card-eyebrow">Design Foundation</p>
            <h3 className="about-intro__card-title">
              Built on Three Practical Pillars
            </h3>
            <ul className="about-intro__list">
              {INTRO_HIGHLIGHTS.map((item, idx) => (
                <li key={item.title} className="about-intro__item">
                  <span className="about-intro__index" aria-hidden="true">
                    0{idx + 1}
                  </span>
                  <div>
                    <p className="about-intro__item-title">{item.title}</p>
                    <p className="about-intro__item-detail">{item.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </aside>
        </Reveal>
      </section>

      {/* 3. Mission and Vision */}
      <section className="about-mission" aria-labelledby="about-mission-heading">
        <div className="container">
          <Reveal>
            <SectionHeader
              id="about-mission-heading"
              eyebrow="Purpose & Direction"
              title="Mission and Vision"
              description="Guiding principles that keep every interface decision practical, readable, and centered on the learner and investor."
            />
          </Reveal>

          <Reveal className="about-mission__grid" delay={80}>
            <article className="mission-card mission-card--blue">
              <div className="mission-card__icon mission-card__icon--blue">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.8" />
                  <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
                  <circle cx="12" cy="12" r="1.2" fill="currentColor" />
                </svg>
              </div>
              <p className="mission-card__label">Our Mission</p>
              <h3 className="mission-card__title">
                Make Investing Interfaces Approachable
              </h3>
              <p className="mission-card__description">
                Present tools, fee structures, and educational concepts with
                straightforward language and modern visual structure so users
                can explore financial workflows confidently without friction or
                guesswork.
              </p>
            </article>

            <article className="mission-card mission-card--violet">
              <div className="mission-card__icon mission-card__icon--violet">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M12 3L14.2 8.8L20 11L14.2 13.2L12 19L9.8 13.2L4 11L9.8 8.8L12 3Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                  <path d="M19 17V21M17 19H21" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </div>
              <p className="mission-card__label">Our Vision</p>
              <h3 className="mission-card__title">
                Set a Thoughtful Fintech Craft Standard
              </h3>
              <p className="mission-card__description">
                Demonstrate how clean frontend architecture, cohesive design
                tokens, and honest content can turn a complex brokerage concept
                into a trustworthy, fast, and accessible web experience.
              </p>
            </article>
          </Reveal>
        </div>
      </section>

      {/* 4. Core Values */}
      <section className="about-values" aria-labelledby="about-values-heading">
        <div className="container">
          <Reveal>
            <SectionHeader
              id="about-values-heading"
              eyebrow="Core Values"
              title="Principles Behind Every Screen"
              description="Every component and route follows a small set of non-negotiable design and engineering commitments."
            />
          </Reveal>

          <Reveal className="about-values__grid" delay={80}>
            {CORE_VALUES.map((value) => (
              <article key={value.id} className="value-card">
                <span className={`value-card__icon value-card__icon--${value.accent}`}>
                  <ValueIcon name={value.icon} />
                </span>
                <div>
                  <h3 className="value-card__title">{value.title}</h3>
                  <p className="value-card__description">{value.description}</p>
                </div>
              </article>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 5. Team Introduction Section */}
      <section className="about-team" aria-labelledby="about-team-heading">
        <div className="container">
          <Reveal>
            <SectionHeader
              id="about-team-heading"
              eyebrow="Team Concept"
              title="Meet the People Behind the Blueprint"
              description="Representative roles showing how design, engineering, strategy, and education collaborate across a modern fintech product."
              note="Illustrative example profiles — fictional people created purely as UI design placeholders, not actual Zerodha employees."
            />
          </Reveal>

          <Reveal className="about-team__grid" delay={80}>
            {TEAM_PROFILES.map((member) => (
              <article key={member.id} className="team-card">
                <div className="team-card__top">
                  <div
                    className={`team-card__avatar team-card__avatar--${member.gradient}`}
                    aria-hidden="true"
                  >
                    {member.initials}
                  </div>
                  <span className="team-card__tag">Example</span>
                </div>

                <h3 className="team-card__name">{member.name}</h3>
                <p className="team-card__role">{member.role}</p>
                <p className="team-card__bio">{member.bio}</p>

                <div className="team-card__footer">
                  <span className="team-card__focus">{member.focus}</span>
                </div>
              </article>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 6. Professional CTA Section */}
      <section className="about-cta" aria-labelledby="about-cta-heading">
        <div className="container">
          <Reveal>
            <div className="about-cta__card">
            <div className="about-cta__glow about-cta__glow--blue" aria-hidden="true" />
            <div className="about-cta__glow about-cta__glow--violet" aria-hidden="true" />
            <div className="about-cta__content">
              <p className="about-cta__eyebrow">Explore Further</p>
              <h2 id="about-cta-heading" className="about-cta__title">
                Ready to See the Platform Experience?
              </h2>
              <p className="about-cta__description">
                Jump back to the account-opening preview on the homepage or
                browse upcoming routes across our product architecture.
              </p>
              <div className="about-cta__actions">
                <Link to="/#open-account" className="about-cta__btn about-cta__btn--primary">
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
                </Link>
                <Link to="/products" className="about-cta__btn about-cta__btn--secondary">
                  Explore Products
                </Link>
              </div>
            </div>
          </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

export default About;
