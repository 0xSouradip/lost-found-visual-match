import React from 'react';
import { SITE_CONFIG } from '../config/siteConfig.js';

export function LogoStrip() {
  const { logoStrip } = SITE_CONFIG;
  const doubled = [...logoStrip.items, ...logoStrip.items];

  return (
    <section className="logo-strip-section" aria-label={logoStrip.label}>
      <div className="container">
        <p className="eyebrow text-center" style={{ marginBottom: 18 }}>
          {logoStrip.label}
        </p>
      </div>
      <div className="marquee-window">
        <div className="marquee-track">
          {doubled.map((item, idx) => (
            <span key={`${item}-${idx}`} className="marquee-badge">
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
