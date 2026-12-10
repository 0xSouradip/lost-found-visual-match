import React from 'react';
import { SITE_CONFIG } from '../config/siteConfig.js';
import { useReveal } from './useReveal.js';

export function AIShowcase() {
  const { aiShowcase } = SITE_CONFIG;
  const { chatMock, testimonial } = aiShowcase;
  const [ref, visible] = useReveal();

  return (
    <section className="section-pad bg-soft-band">
      <div ref={ref} className={`container reveal ${visible ? 'is-visible' : ''}`}>
        <div className="section-header-center">
          <span className="eyebrow">{aiShowcase.eyebrow}</span>
          <h2 className="section-title">{aiShowcase.heading}</h2>
          <p className="section-sub">{aiShowcase.subheading}</p>
        </div>

        <div className="showcase-split">
          <div className="chat-panel" aria-label="Mock Visual Match Assistant">
            <div className="chat-panel-bar">
              <span className="panel-dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span className="small muted">Visual Match Assistant · CLIP Engine</span>
            </div>

            <div className="chat-bubble user-bubble">
              <span className="chat-role">Lost Report Query</span>
              <p>{chatMock.userPrompt}</p>
            </div>

            <div className="chat-bubble assistant-bubble">
              <span className="chat-role">Multimodal Ranker</span>
              <p>{chatMock.assistantReply}</p>

              <div className="mock-candidates">
                {chatMock.candidates.map((c) => (
                  <div key={c.name} className="mock-candidate-row">
                    <div>
                      <strong>{c.name}</strong>
                      <div className="small muted">
                        {c.zone} · Visual {c.visual} · Zone {c.location}
                      </div>
                    </div>
                    <span className="mock-score-badge">{c.total}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="testimonial-card">
            <span className="pill-accent">{testimonial.badge}</span>
            <blockquote className="testimonial-quote">{testimonial.quote}</blockquote>
            <div className="testimonial-author">
              <div className="author-avatar" aria-hidden="true">
                CB
              </div>
              <div>
                <strong>{testimonial.author}</strong>
                <div className="small muted">{testimonial.role}</div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
