import React, { useEffect, useMemo, useState } from 'react';
import { DEFAULT_META, INITIAL_DEMO_ITEMS } from './demoData.js';
import { THEME_COLORS } from './config/siteConfig.js';
import { Navbar } from './components/Navbar.jsx';
import { Hero } from './components/Hero.jsx';
import { LogoStrip } from './components/LogoStrip.jsx';
import { HowItWorks } from './components/HowItWorks.jsx';
import { Workspace } from './components/Workspace.jsx';
import { FeaturesGrid } from './components/FeatureCard.jsx';
import { TrustSections } from './components/TrustSection.jsx';
import { AIShowcase } from './components/AIShowcase.jsx';
import { TeamSection } from './components/TeamSection.jsx';
import { FAQSection } from './components/FAQItem.jsx';
import { CTABanner } from './components/CTABanner.jsx';
import { Footer } from './components/Footer.jsx';

const api = (p, opts = {}) =>
  fetch(p, opts).then(async (r) => {
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(j.error || 'Request failed');
    return j;
  });

function getSession() {
  let s = localStorage.getItem('lf_session');
  if (!s) {
    s = 'sess-' + Math.random().toString(36).slice(2, 8);
    localStorage.setItem('lf_session', s);
  }
  return s;
}

export default function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('lf_theme') || 'light';
  });
  const [tab, setTab] = useState('browse');
  const [meta, setMeta] = useState(DEFAULT_META);
  const [found, setFound] = useState(INITIAL_DEMO_ITEMS);
  const [isDemo, setIsDemo] = useState(false);
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');
  const session = useMemo(getSession, []);

  // Apply theme CSS variables from siteConfig.js
  useEffect(() => {
    const palette = theme === 'dark' ? THEME_COLORS.dark : THEME_COLORS.light;
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    root.style.setProperty('--bg', palette.bg);
    root.style.setProperty('--bg-elevated', palette.bgElevated);
    root.style.setProperty('--bg-muted', palette.bgMuted);
    root.style.setProperty('--primary', palette.primary);
    root.style.setProperty('--primary-hover', palette.primaryHover);
    root.style.setProperty('--accent', palette.accent);
    root.style.setProperty('--text', palette.text);
    root.style.setProperty('--text-muted', palette.textMuted);
    root.style.setProperty('--border', palette.border);
    localStorage.setItem('lf_theme', theme);
  }, [theme]);

  const load = async () => {
    try {
      const data = await api('/api/found');
      if (data && Array.isArray(data.items) && data.items.length > 0) {
        setFound(data.items);
        setIsDemo(false);
      } else {
        setIsDemo(true);
      }
    } catch {
      setIsDemo(true);
      setFound((prev) => (prev.length > 0 ? prev : INITIAL_DEMO_ITEMS));
    }
  };

  useEffect(() => {
    api('/api/meta')
      .then((m) => {
        if (m && m.categories && m.locations) {
          setMeta(m);
          setIsDemo(false);
        }
      })
      .catch(() => {
        setIsDemo(true);
      });
    load();
  }, []);

  const handleAddFound = (newItem) => {
    setFound((prev) => [newItem, ...prev]);
    setMsg('Found item posted.');
    setTab('browse');
  };

  const handleClaimSuccess = (itemId) => {
    setFound((prev) => prev.filter((it) => it.id !== itemId));
    setMsg('Claim verified and recorded.');
  };

  const openWorkspaceTab = (nextTab) => {
    setTab(nextTab);
  };

  return (
    <div className="page-shell">
      <Navbar
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
        onNavigateWorkspace={openWorkspaceTab}
      />

      <main>
        <Hero onOpenWorkspace={openWorkspaceTab} foundCount={found.length} />

        <LogoStrip />

        <HowItWorks />

        <Workspace
          tab={tab}
          setTab={setTab}
          found={found}
          meta={meta}
          session={session}
          isDemo={isDemo}
          msg={msg}
          err={err}
          setErr={setErr}
          setMsg={setMsg}
          onAddFound={handleAddFound}
          onClaimSuccess={handleClaimSuccess}
          onReload={load}
        />

        <FeaturesGrid />

        <TrustSections />

        <AIShowcase />

        <TeamSection />

        <FAQSection />

        <CTABanner onOpenWorkspace={openWorkspaceTab} />
      </main>

      <Footer />
    </div>
  );
}
