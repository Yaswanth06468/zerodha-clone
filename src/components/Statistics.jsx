import SectionHeader from './SectionHeader';
import Reveal from './Reveal';
import { STATISTICS_DATA } from '../data/statisticsData';
import './Statistics.css';

function StatIcon({ name }) {
  switch (name) {
    case 'grid':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="4" y="4" width="6.5" height="6.5" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
          <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
          <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
          <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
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
    default:
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 13V11C4 6.58172 7.58172 3 12 3C16.4183 3 20 6.58172 20 11V13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <rect x="3" y="13" width="4" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
          <rect x="17" y="13" width="4" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
          <path d="M19 19C19 20.6569 16.5 21.5 13 21.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
  }
}

function Statistics({
  id = 'statistics-heading',
  eyebrow = 'Platform Snapshot',
  title = 'Capabilities Structured for Scale',
  description = 'An overview of the modular workspace, product ecosystem, learning library, and self-service support designed into this platform.',
  items = STATISTICS_DATA,
}) {
  return (
    <section className="statistics" aria-labelledby={id}>
      <div className="statistics__glow statistics__glow--blue" aria-hidden="true" />
      <div className="statistics__glow statistics__glow--violet" aria-hidden="true" />
      <div className="container statistics__inner">
        <Reveal>
          <SectionHeader
            id={id}
            eyebrow={eyebrow}
            title={title}
            description={description}
            theme="dark"
            note="Illustrative sample metrics — placeholder capability counts, not actual Zerodha user figures, volumes, or returns."
          />
        </Reveal>

        <Reveal className="statistics__grid" delay={80}>
          {items.map((stat) => (
            <article key={stat.id} className="stat-card">
              <div className="stat-card__top">
                <span className={`stat-card__icon stat-card__icon--${stat.accent}`}>
                  <StatIcon name={stat.icon} />
                </span>
                <span className="stat-card__badge">Sample</span>
              </div>

              <p className="stat-card__category">{stat.category}</p>
              <p className="stat-card__value">{stat.value}</p>
              <h3 className="stat-card__label">{stat.label}</h3>
              <p className="stat-card__description">{stat.description}</p>
            </article>
          ))}
        </Reveal>

        <Reveal delay={140}>
          <p className="statistics__disclaimer">
            All numbers shown above are illustrative demo data describing planned
            platform capabilities and educational scope only.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export default Statistics;
