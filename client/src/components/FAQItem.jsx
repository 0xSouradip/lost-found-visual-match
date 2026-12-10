import React, { useState } from 'react';
import { SITE_CONFIG } from '../config/siteConfig.js';
import { useReveal } from './useReveal.js';

export function FAQItem({ question, answer, isOpen, onToggle, id }) {
  return (
    <div className={`faq-item ${isOpen ? 'is-open' : ''}`}>
      <button
        type="button"
        className="faq-trigger"
        aria-expanded={isOpen}
        aria-controls={`faq-panel-${id}`}
        onClick={onToggle}
      >
        <span>{question}</span>
        <span className="faq-icon" aria-hidden="true">
          +
        </span>
      </button>
      <div
        id={`faq-panel-${id}`}
        className="faq-panel"
        role="region"
        hidden={!isOpen}
      >
        <p>{answer}</p>
      </div>
    </div>
  );
}

export function FAQSection() {
  const { faq } = SITE_CONFIG;
  const [openIdx, setOpenIdx] = useState(0);
  const [ref, visible] = useReveal();

  return (
    <section id="faq" className="section-pad">
      <div ref={ref} className={`container faq-container reveal ${visible ? 'is-visible' : ''}`}>
        <div className="section-header-center">
          <span className="eyebrow">{faq.eyebrow}</span>
          <h2 className="section-title">{faq.heading}</h2>
        </div>

        <div className="faq-list">
          {faq.items.map((item, idx) => (
            <FAQItem
              key={item.q}
              id={idx}
              question={item.q}
              answer={item.a}
              isOpen={openIdx === idx}
              onToggle={() => setOpenIdx(openIdx === idx ? -1 : idx)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
