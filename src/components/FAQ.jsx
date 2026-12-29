import { useState } from 'react';
import './FAQ.css';

function FAQ({ items, defaultOpenId = null, allowMultiple = false }) {
  const [openIds, setOpenIds] = useState(() =>
    defaultOpenId ? [defaultOpenId] : []
  );

  const toggleItem = (id) => {
    setOpenIds((prev) => {
      const isOpen = prev.includes(id);
      if (isOpen) {
        return prev.filter((item) => item !== id);
      }
      return allowMultiple ? [...prev, id] : [id];
    });
  };

  return (
    <div className="faq">
      {items.map((item) => {
        const isOpen = openIds.includes(item.id);
        const buttonId = `faq-trigger-${item.id}`;
        const panelId = `faq-panel-${item.id}`;

        return (
          <div
            key={item.id}
            className={`faq__item${isOpen ? ' faq__item--open' : ''}`}
          >
            <h3 className="faq__heading">
              <button
                id={buttonId}
                type="button"
                className="faq__trigger"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(item.id)}
              >
                <span>{item.question}</span>
                <span className="faq__icon" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M4 6L8 10L12 6"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              aria-hidden={!isOpen}
              className={`faq__panel${isOpen ? ' faq__panel--open' : ''}`}
            >
              <div className="faq__panel-inner">
                <p className="faq__answer">{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default FAQ;
