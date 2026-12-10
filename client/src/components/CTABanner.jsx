import React from 'react';
import { SITE_CONFIG } from '../config/siteConfig.js';
import { PainterlyScene } from './Illustrations.jsx';
import { useReveal } from './useReveal.js';

export function CTABanner({ onOpenWorkspace }) {
  const { ctaBanner } = SITE_CONFIG;
  const [ref, visible] = useReveal();

  return (
    <section className="section-pad-sm">
      <div ref={ref} className={`container reveal ${visible ? 'is-visible' : ''}`}>
        <div className="cta-banner">
          <div className="cta-bg">
            <PainterlyScene
              variant="sky"
              imageSrc={ctaBanner.imageSrc}
              alt="Soft illustrated sky and horizon"
            />
          </div>
          <div className="cta-content">
            <span className="eyebrow">{ctaBanner.eyebrow}</span>
            <h2 className="cta-title">{ctaBanner.heading}</h2>
            <p className="cta-sub">{ctaBanner.supporting}</p>
            <div className="cta-actions">
              <a
                href={ctaBanner.primaryHref}
                className="btn btn-primary btn-lg"
                onClick={() => onOpenWorkspace && onOpenWorkspace('report-lost')}
              >
                {ctaBanner.primaryLabel}
              </a>
              <a
                href={ctaBanner.secondaryHref}
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost-light btn-lg"
              >
                {ctaBanner.secondaryLabel}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
