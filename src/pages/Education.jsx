import { Link } from 'react-router-dom';
import SectionHeader from '../components/SectionHeader';
import LearningCard from '../components/LearningCard';
import FAQ from '../components/FAQ';
import Reveal from '../components/Reveal';
import {
  CORE_TOPICS,
  EDUCATION_FAQS,
  LEARNING_PATHWAY,
  LEARNING_RESOURCES,
} from '../data/educationData';
import './Education.css';

function TopicIcon({ name }) {
  switch (name) {
    case 'building':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M3 20H21M5 20V9L12 4L19 9V20" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M9.5 13H14.5M9.5 16.5H14.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'layers':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 3L3 8L12 13L21 8L12 3Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M3 13L12 18L21 13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M3 17.5L12 22L21 17.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'activity':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M3 12H7L10 5L14 19L17 12H21" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    default:
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 3L4 7V12C4 16.5 7.4 20.6 12 22C16.6 20.6 20 16.5 20 12V7L12 3Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M9 12L11 14L15 10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}

function Education() {
  return (
    <div className="education-page">
      {/* Education Hero */}
      <section className="edu-hero" aria-labelledby="edu-hero-heading">
        <div className="edu-hero__grid-bg" aria-hidden="true" />
        <div className="container edu-hero__inner">
          <p className="edu-hero__eyebrow">
            <span className="edu-hero__dot" aria-hidden="true" />
            <span>Financial Education</span>
          </p>
          <h1 id="edu-hero-heading" className="edu-hero__title">
            Learn Markets{' '}
            <span className="edu-hero__accent">With Clarity.</span>
          </h1>
          <p className="edu-hero__description">
            Build foundational understanding of stock markets, investing
            principles, trading mechanics, and risk management at a calm,
            structured pace.
          </p>
          <p className="edu-hero__notice">
            Educational Information Only — Content on this page explains market
            concepts and does not constitute investment advice or
            recommendations.
          </p>
        </div>
      </section>

      {/* Four Core Topic Pillars */}
      <section className="edu-topics" aria-labelledby="edu-topics-heading">
        <div className="container">
          <Reveal>
            <SectionHeader
              id="edu-topics-heading"
              eyebrow="Core Curriculum"
              title="Four Pillars to Understand First"
              description="Start with the essential frameworks behind public markets before exploring strategies or individual instruments."
            />
          </Reveal>

          <Reveal className="edu-topics__grid" delay={80}>
            {CORE_TOPICS.map((topic) => (
              <article key={topic.id} className="topic-card">
                <span className={`topic-card__icon topic-card__icon--${topic.accent}`}>
                  <TopicIcon name={topic.icon} />
                </span>
                <h3 className="topic-card__title">{topic.title}</h3>
                <p className="topic-card__summary">{topic.summary}</p>
                <ul className="topic-card__list">
                  {topic.points.map((point) => (
                    <li key={point} className="topic-card__point">
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Learning Resource Cards */}
      <section className="edu-resources" aria-labelledby="edu-resources-heading">
        <div className="container">
          <Reveal>
            <SectionHeader
              id="edu-resources-heading"
              eyebrow="Learning Library"
              title="Beginner-Friendly Resource Cards"
              description="Original conceptual summaries designed for self-paced reading. Expand any card to review its key takeaways."
              note="Sample learning catalog — purely informational, not buy/sell guidance."
            />
          </Reveal>

          <Reveal className="edu-resources__grid" delay={80}>
            {LEARNING_RESOURCES.map((resource) => (
              <LearningCard key={resource.id} resource={resource} />
            ))}
          </Reveal>
        </div>
      </section>

      {/* Beginner Learning Pathway */}
      <section id="pathway" className="edu-pathway" aria-labelledby="edu-pathway-heading">
        <div className="edu-pathway__glow edu-pathway__glow--blue" aria-hidden="true" />
        <div className="edu-pathway__glow edu-pathway__glow--violet" aria-hidden="true" />
        <div className="container edu-pathway__inner">
          <Reveal>
            <SectionHeader
              id="edu-pathway-heading"
              eyebrow="Step-by-Step Guide"
              title="Beginner Learning Pathway"
              description="A suggested sequence to move steadily from market terminology to disciplined risk awareness."
              theme="dark"
            />
          </Reveal>

          <Reveal className="edu-pathway__grid" delay={80}>
            {LEARNING_PATHWAY.map((item) => (
              <article key={item.step} className="pathway-step">
                <div className="pathway-step__top">
                  <span className="pathway-step__number">{item.step}</span>
                  <span className="pathway-step__phase">{item.phase}</span>
                </div>
                <h3 className="pathway-step__title">{item.title}</h3>
                <p className="pathway-step__description">{item.description}</p>
                <p className="pathway-step__duration">{item.duration}</p>
              </article>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Education FAQ & Disclaimer */}
      <section id="education-faq" className="edu-faq" aria-labelledby="edu-faq-heading">
        <div className="container">
          <Reveal>
            <SectionHeader
              id="edu-faq-heading"
              eyebrow="Education FAQ"
              title="Frequently Asked Questions"
              description="Helpful context on how to approach learning resources responsibly."
            />
          </Reveal>

          <Reveal delay={80}>
            <FAQ items={EDUCATION_FAQS} defaultOpenId={EDUCATION_FAQS[0].id} />
          </Reveal>

          <Reveal delay={120}>
            <div className="edu-disclaimer">
              <h3 className="edu-disclaimer__title">
                Educational Disclaimer — Not Investment Advice
              </h3>
              <p className="edu-disclaimer__text">
                Everything published on this page is intended purely to explain
                general financial concepts and market terminology. It does not
                recommend any security, fund, strategy, or financial action. Always
                evaluate personal risk tolerance and consult a qualified,
                regulated advisor before making financial decisions.
              </p>
              <div className="edu-disclaimer__actions">
                <Link to="/products" className="edu-disclaimer__btn edu-disclaimer__btn--primary">
                  Explore Platform Products
                </Link>
                <Link to="/pricing" className="edu-disclaimer__btn edu-disclaimer__btn--secondary">
                  View Sample Pricing
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

export default Education;
