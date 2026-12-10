import React from 'react';
import { SITE_CONFIG } from '../config/siteConfig.js';
import { useReveal } from './useReveal.js';

export function FeatureCard({ title, description, href }) {
  return (
    <article className="feature-card">
      <h3>{title}</h3>
      <p>{description}</p>
      <a href={href} className="feature-link">
        Learn more <span aria-hidden="true">→</span>
      </a>
    </article>
  );
}

export function FeaturesGrid() {
  const { features } = SITE_CONFIG;
  const [ref, visible] = useReveal();

  return (
    <section id="features" className="section-pad-sm">
      <div ref={ref} className={`container reveal ${visible ? 'is-visible' : ''}`}>
        <div className="section-header-left">
          <span className="eyebrow">{features.eyebrow}</span>
          <h2 className="section-title">{features.heading}</h2>
        </div>

        <div className="features-grid">
          {features.items.map((item) => (
            <FeatureCard key={item.title} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}
