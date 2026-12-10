import React from 'react';
import { SITE_CONFIG } from '../config/siteConfig.js';
import { PainterlyScene } from './Illustrations.jsx';
import { useReveal } from './useReveal.js';

function TrustRow({ section, reverse }) {
  const [ref, visible] = useReveal();

  return (
    <div
      id={section.id}
      ref={ref}
      className={`trust-row ${reverse ? 'is-reversed' : ''} reveal ${visible ? 'is-visible' : ''}`}
    >
      <div className="trust-media">
        <div className="trust-art-frame">
          <PainterlyScene
            variant={section.variant}
            imageSrc={section.imageSrc}
            alt={section.imageAlt}
          />
        </div>
        <div className="trust-chips">
          {section.chips.map((chip) => (
            <span
              key={chip.label}
              className={`floating-chip ${chip.tone === 'accent' ? 'chip-accent' : 'chip-primary'}`}
            >
              {chip.label}
            </span>
          ))}
        </div>
      </div>

      <div className="trust-copy">
        <span className="eyebrow">{section.eyebrow}</span>
        <h2 className="section-title">{section.heading}</h2>
        <p className="trust-body">{section.body}</p>
        <ul className="trust-bullets">
          {section.bullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function TrustSections() {
  return (
    <section className="section-pad">
      <div className="container trust-stack">
        {SITE_CONFIG.trustSections.map((sec, i) => (
          <TrustRow key={sec.id} section={sec} reverse={i % 2 === 1} />
        ))}
      </div>
    </section>
  );
}
