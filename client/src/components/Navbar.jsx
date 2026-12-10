import React, { useState } from 'react';
import { SITE_CONFIG } from '../config/siteConfig.js';

export function Navbar({ theme, onToggleTheme, onNavigateWorkspace }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className="site-nav-wrap">
      <div className="container site-nav">
        <a href="#top" className="nav-brand" aria-label="Lost and Found Visual Match home">
          <span className="brand-mark" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
              <circle cx="11" cy="11" r="2.5" fill="currentColor" stroke="none" />
            </svg>
          </span>
          <span className="brand-text">
            <strong>{SITE_CONFIG.brand.name}</strong>
            <span className="brand-sub">{SITE_CONFIG.brand.tagline}</span>
          </span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          {SITE_CONFIG.nav.links.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="theme-toggle"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
          >
            {theme === 'dark' ? '☀' : '☾'}
          </button>

          <a
            href={SITE_CONFIG.nav.ctaHref}
            className="btn btn-primary nav-cta"
            onClick={() => onNavigateWorkspace && onNavigateWorkspace('report-lost')}
          >
            {SITE_CONFIG.nav.ctaLabel}
          </a>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="mobile-drawer" role="dialog" aria-label="Mobile navigation">
          {SITE_CONFIG.nav.links.map((item) => (
            <a key={item.href} href={item.href} className="mobile-link" onClick={handleLinkClick}>
              {item.label}
            </a>
          ))}
          <a
            href={SITE_CONFIG.nav.ctaHref}
            className="btn btn-primary"
            style={{ width: '100%', justifyContent: 'center', marginTop: 8 }}
            onClick={() => {
              handleLinkClick();
              onNavigateWorkspace && onNavigateWorkspace('report-lost');
            }}
          >
            {SITE_CONFIG.nav.ctaLabel}
          </a>
        </div>
      )}
    </header>
  );
}
