import React from 'react';
import { SITE_CONFIG } from '../config/siteConfig.js';
import { PainterlyScene } from './Illustrations.jsx';
import { useReveal } from './useReveal.js';

export function Hero({ onOpenWorkspace, foundCount }) {
  const { hero } = SITE_CONFIG;
  const [ref, visible] = useReveal();

  return (
    <section id="top" className="hero-section">
      <div ref={ref} className={`container hero-grid reveal ${visible ? 'is-visible' : ''}`}>
        <div className="hero-copy">
          <span className="eyebrow">{hero.eyebrow}</span>
          <h1 className="hero-title">{hero.headline}</h1>
          <p className="hero-sub">{hero.supporting}</p>

          <div className="hero-ctas">
            <a
              href="#workspace"
              className="btn btn-primary btn-lg"
              onClick={() => onOpenWorkspace('report-lost')}
            >
              {hero.primaryCta}
            </a>
            <a
              href="#workspace"
              className="hero-secondary-link"
              onClick={() => onOpenWorkspace('browse')}
            >
              {hero.secondaryLink} ({foundCount} open)
            </a>
          </div>

          <div className="hero-trust-row" aria-label="Trust highlights">
            {hero.trustBadges.map((b) => (
              <span key={b} className="trust-pill">
                <span className="trust-dot" aria-hidden="true" />
                {b}
              </span>
            ))}
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-backdrop-frame">
            <PainterlyScene
              variant="morning"
              imageSrc={hero.imageSrc}
              alt={hero.imageAlt}
            />
          </div>

          <div className="floating-preview-card" aria-label="Live match preview table">
            <div className="preview-header">
              <div className="preview-title-group">
                <span className="live-dot" aria-hidden="true" />
                <strong>{hero.previewCard.title}</strong>
              </div>
              <span className="pill-accent">{hero.previewCard.badge}</span>
            </div>

            <div className="preview-table">
              {hero.previewCard.rows.map((r) => (
                <div key={r.item} className="preview-row">
                  <div>
                    <div className="preview-item-name">{r.item}</div>
                    <div className="preview-item-meta">
                      {r.zone} · {r.status}
                    </div>
                  </div>
                  <div className="preview-score">{r.score}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
