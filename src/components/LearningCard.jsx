import { useState } from 'react';
import './LearningCard.css';

function LearningCard({ resource }) {
  const [expanded, setExpanded] = useState(false);
  const panelId = `takeaways-${resource.id}`;
  const levelClass = `learning-card__level--${resource.level.toLowerCase()}`;

  return (
    <article className="learning-card">
      <div className="learning-card__top">
        <span className={`learning-card__level ${levelClass}`}>
          {resource.level}
        </span>
        <span className="learning-card__format">{resource.format}</span>
      </div>

      <h3 className="learning-card__title">{resource.title}</h3>
      <p className="learning-card__summary">{resource.summary}</p>

      <div className="learning-card__tags">
        {resource.tags.map((tag) => (
          <span key={tag} className="learning-card__tag">
            {tag}
          </span>
        ))}
      </div>

      <div className="learning-card__footer">
        <button
          type="button"
          className="learning-card__toggle"
          aria-expanded={expanded}
          aria-controls={panelId}
          onClick={() => setExpanded((prev) => !prev)}
        >
          <span>{expanded ? 'Hide Key Takeaways' : 'View Key Takeaways'}</span>
          <svg
            className={`learning-card__chevron${
              expanded ? ' learning-card__chevron--open' : ''
            }`}
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M4 6L8 10L12 6"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        <div
          id={panelId}
          aria-hidden={!expanded}
          className={`learning-card__takeaways${
            expanded ? ' learning-card__takeaways--open' : ''
          }`}
        >
          <div className="learning-card__takeaways-inner">
            <ul className="learning-card__list">
              {resource.takeaways.map((point) => (
                <li key={point} className="learning-card__list-item">
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </article>
  );
}

export default LearningCard;
