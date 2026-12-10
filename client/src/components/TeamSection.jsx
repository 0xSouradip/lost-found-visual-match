import React from 'react';
import { SITE_CONFIG } from '../config/siteConfig.js';
import { useReveal } from './useReveal.js';

export function TeamSection() {
  const { team } = SITE_CONFIG;
  const base = import.meta.env.BASE_URL || './';
  const [ref, visible] = useReveal();

  return (
    <section id="team" className="section-pad">
      <div ref={ref} className={`container reveal ${visible ? 'is-visible' : ''}`}>
        <div className="section-header-center">
          <span className="eyebrow">{team.eyebrow}</span>
          <h2 className="section-title">{team.heading}</h2>
          <p className="section-sub">{team.subheading}</p>
        </div>

        <div className="team-grid">
          {team.members.map((m) => (
            <article className="team-card" key={m.name}>
              <img
                className="team-avatar"
                src={`${base}${m.photo}`}
                alt={m.name}
                style={m.photoPosition ? { objectPosition: m.photoPosition } : undefined}
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
              <h3 className="team-name">{m.name}</h3>
              <div className="team-role">{m.role}</div>
              <p className="team-bio">{m.bio}</p>
              <div className="team-skills-wrap">
                <span className="skill-pill">{m.skills}</span>
              </div>
              <div className="team-links">
                {m.github && (
                  <a href={m.github} target="_blank" rel="noreferrer">
                    GitHub
                  </a>
                )}
                {m.email && <a href={m.email}>Email</a>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
