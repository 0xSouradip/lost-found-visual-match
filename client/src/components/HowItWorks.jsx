import React from 'react';
import { SITE_CONFIG } from '../config/siteConfig.js';
import { PainterlyScene } from './Illustrations.jsx';
import { useReveal } from './useReveal.js';

export function HowItWorks() {
  const { howItWorks } = SITE_CONFIG;
  const [ref, visible] = useReveal();

  return (
    <section id="how-it-works" className="section-pad">
      <div ref={ref} className={`container reveal ${visible ? 'is-visible' : ''}`}>
        <div className="section-header-center">
          <span className="eyebrow">{howItWorks.eyebrow}</span>
          <h2 className="section-title">{howItWorks.heading}</h2>
          <p className="section-sub">{howItWorks.subheading}</p>
        </div>

        <div className="steps-grid">
          {howItWorks.steps.map((step, idx) => (
            <article key={step.number} className="step-card">
              <div className="step-art">
                <PainterlyScene
                  variant={step.variant}
                  imageSrc={step.imageSrc}
                  alt={step.imageAlt}
                />
                <span className="step-number">{step.number}</span>
              </div>
              <div className="step-body">
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
              {idx < howItWorks.steps.length - 1 && (
                <div className="step-connector" aria-hidden="true">
                  →
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
