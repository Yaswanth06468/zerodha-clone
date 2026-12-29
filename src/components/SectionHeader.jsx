import './SectionHeader.css';

function SectionHeader({
  id,
  eyebrow,
  title,
  description,
  note,
  align = 'center',
  theme = 'light',
}) {
  return (
    <div
      className={`section-header section-header--${align} section-header--${theme}`}
    >
      {eyebrow && (
        <p className="section-header__eyebrow">
          <span className="section-header__dot" aria-hidden="true" />
          <span>{eyebrow}</span>
        </p>
      )}
      <h2 id={id} className="section-header__title">
        {title}
      </h2>
      {description && (
        <p className="section-header__description">{description}</p>
      )}
      {note && <p className="section-header__note">{note}</p>}
    </div>
  );
}

export default SectionHeader;
