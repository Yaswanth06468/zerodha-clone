import SectionHeader from './SectionHeader';
import Reveal from './Reveal';
import { AWARDS_DATA } from '../data/awardsData';
import './Awards.css';

function AwardIcon({ name }) {
  switch (name) {
    case 'trophy':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M8 21H16M12 17V21M7 4H17V9C17 11.7614 14.7614 14 12 14C9.23858 14 7 11.7614 7 9V4Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M7 6H4V8C4 9.65685 5.34315 11 7 11M17 6H20V8C20 9.65685 18.6569 11 17 11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'shield':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 3L4 7V12C4 16.5 7.4 20.6 12 22C16.6 20.6 20 16.5 20 12V7L12 3Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M9 12L11 14L15 10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'layers':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 3L3 8L12 13L21 8L12 3Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M3 13L12 18L21 13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M3 17.5L12 22L21 17.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'book':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 5.5C4 4.67157 4.67157 4 5.5 4H12V20H5.5C4.67157 20 4 19.3284 4 18.5V5.5Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M20 5.5C20 4.67157 19.3284 4 18.5 4H12V20H18.5C19.3284 20 20 19.3284 20 18.5V5.5Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
      );
    case 'sparkles':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 3L13.8 8.2L19 10L13.8 11.8L12 17L10.2 11.8L5 10L10.2 8.2L12 3Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M18.5 16L19.3 18.2L21.5 19L19.3 19.8L18.5 22L17.7 19.8L15.5 19L17.7 18.2L18.5 16Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      );
    default:
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.8" />
          <path d="M14.8 9.2L13.4 13.4L9.2 14.8L10.6 10.6L14.8 9.2Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
      );
  }
}

function Awards({
  id = 'awards-heading',
  eyebrow = 'Recognition & Standards',
  title = 'Recognized for Thoughtful Design',
  description = 'A curated set of illustrative milestones reflecting the craft, clarity, and accessibility goals behind this fintech platform concept.',
  items = AWARDS_DATA,
}) {
  return (
    <section className="awards" aria-labelledby={id}>
      <div className="container">
        <Reveal>
          <SectionHeader
            id={id}
            eyebrow={eyebrow}
            title={title}
            description={description}
            note="Illustrative sample content — fictional placeholder recognitions, not real awards received by Zerodha."
          />
        </Reveal>

        <Reveal className="awards__grid" delay={80}>
          {items.map((award, index) => (
            <article key={award.id} className="award-card">
              <div className="award-card__top">
                <span
                  className={`award-card__icon ${
                    index % 2 === 0
                      ? 'award-card__icon--blue'
                      : 'award-card__icon--violet'
                  }`}
                >
                  <AwardIcon name={award.icon} />
                </span>
                <span className="award-card__year">{award.year}</span>
              </div>

              <p className="award-card__category">{award.category}</p>
              <h3 className="award-card__title">{award.title}</h3>
              <p className="award-card__description">{award.description}</p>

              <div className="award-card__footer">
                <span className="award-card__issuer">{award.issuer}</span>
              </div>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

export default Awards;
