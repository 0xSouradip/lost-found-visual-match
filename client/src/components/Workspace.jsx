import React, { useState } from 'react';
import {
  makeSvgThumb,
  simulateDemoSearch,
  simulateDemoClaim,
} from '../demoData.js';
import { SITE_CONFIG } from '../config/siteConfig.js';
import { useReveal } from './useReveal.js';

const api = (p, opts = {}) =>
  fetch(p, opts).then(async (r) => {
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(j.error || 'Request failed');
    return j;
  });

function ScoreBars({ scores }) {
  if (!scores) return null;
  const rows = [
    ['Total', scores.total],
    ['Visual similarity', scores.embedding],
    ['Attributes', scores.attributes],
    ['Time', scores.time],
    ['Location', scores.location],
  ];
  return (
    <div className="score-bars-wrap">
      {rows.map(([k, v]) => (
        <div key={k} className="score-row">
          <div className="score-label-row">
            <span className="small muted">{k}</span>
            <span className="small">{(v * 100).toFixed(0)}%</span>
          </div>
          <div className="scorebar">
            <span style={{ width: `${Math.max(0, Math.min(100, v * 100))}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}

function ClaimModal({ item, onClose, onDone, session, isDemo }) {
  const [answer, setAnswer] = useState('');
  const [res, setRes] = useState(null);
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      if (isDemo) {
        await new Promise((r) => setTimeout(r, 350));
        const r = simulateDemoClaim(item, answer);
        setRes(r);
        if (r.ok) setTimeout(onDone, 1500);
      } else {
        const r = await api('/api/claim', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ found_id: item.id, session, answer }),
        });
        setRes(r);
        if (r.ok) setTimeout(onDone, 1500);
      }
    } catch (e) {
      setRes({ ok: false, message: e.message });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="modalbg" onClick={onClose} role="dialog" aria-modal="true" aria-label="Verify claim">
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h3 style={{ marginTop: 0 }}>Verify ownership</h3>
        <p className="muted small">
          Answer the finder&apos;s verification question. Correct answers receive a masked handoff code.
        </p>
        <div className="ws-panel" style={{ marginBottom: 14 }}>
          <b>Question:</b> {item.verification_question}
        </div>
        {!res ? (
          <form onSubmit={submit} className="ws-form">
            <input
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder="Your answer"
              required
              autoFocus
            />
            <div className="ws-row" style={{ marginTop: 12 }}>
              <button className="btn btn-primary" disabled={busy}>
                {busy ? 'Checking...' : 'Submit answer'}
              </button>
              <button type="button" className="btn btn-outline" onClick={onClose}>
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <div className={`ws-alert ${res.ok ? 'is-ok' : 'is-bad'}`}>
            <p><b>{res.ok ? 'Approved' : 'Rejected'}</b></p>
            <p>{res.message}</p>
            {res.handoff_code && (
              <div className="ws-panel" style={{ marginTop: 10 }}>
                <b>Handoff code:</b> {res.handoff_code}
                <div className="small muted">
                  No phone numbers exchanged. Coordinate return via this code with the campus desk.
                </div>
              </div>
            )}
            <div style={{ marginTop: 12 }}>
              <button className="btn btn-outline" onClick={res.ok ? onDone : onClose}>
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Browse({ items, onClaimDone, session, isDemo }) {
  const [claimItem, setClaimItem] = useState(null);
  return (
    <div>
      <div className="ws-notice small">
        Privacy: public listings avoid exposing finder identity or exact storage location. Details are shared only after a verified claim is approved.
      </div>
      {items.length === 0 ? (
        <div className="ws-panel muted">No open found items yet. Post a found item in the next tab.</div>
      ) : (
        <div className="ws-grid">
          {items.map((it) => (
            <article className="ws-card" key={it.id}>
              <img className="ws-thumb" src={it.image_path} alt={it.category || 'Found item'} />
              <div className="ws-pad">
                <div className="ws-pills">
                  <span className="ws-pill">{it.category || 'Item'}</span>
                  {it.color && <span className="ws-pill">{it.color}</span>}
                  {it.brand && <span className="ws-pill muted-pill">{it.brand}</span>}
                </div>
                <div className="small muted" style={{ marginTop: 8 }}>
                  Found at: {it.location || '—'} ·{' '}
                  {it.found_at ? new Date(it.found_at).toLocaleDateString() : 'time n/a'}
                </div>
                {it.description && <p className="small ws-desc">{it.description}</p>}
                <button className="btn btn-primary btn-sm" onClick={() => setClaimItem(it)}>
                  Claim this item
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
      {claimItem && (
        <ClaimModal
          item={claimItem}
          session={session}
          isDemo={isDemo}
          onClose={() => setClaimItem(null)}
          onDone={() => {
            const id = claimItem.id;
            setClaimItem(null);
            onClaimDone(id);
          }}
        />
      )}
    </div>
  );
}

function ReportFound({ meta, session, isDemo, onDone, setErr }) {
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setErr('');
    setBusy(true);
    const form = e.target;
    try {
      if (isDemo) {
        const file = form.image?.files?.[0];
        const image_path = file
          ? URL.createObjectURL(file)
          : makeSvgThumb(form.category.value, form.color.value, form.brand.value);
        const newItem = {
          id: 'item-' + Date.now(),
          category: form.category.value || 'Item',
          color: form.color.value || '',
          brand: form.brand.value || '',
          location: form.location.value || 'Campus',
          found_at: form.found_at.value || new Date().toISOString(),
          description: form.description.value || '',
          verification_question: form.verification_question.value,
          verification_answer: form.verification_answer.value,
          image_path,
          status: 'open',
        };
        await new Promise((r) => setTimeout(r, 350));
        form.reset();
        onDone(newItem);
      } else {
        const fd = new FormData(form);
        fd.set('session', session);
        await api('/api/found', { method: 'POST', body: fd });
        form.reset();
        onDone();
      }
    } catch (er) {
      setErr(er.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="ws-panel">
      <h3 style={{ marginTop: 0 }}>Report a found item</h3>
      <form onSubmit={submit} className="ws-form">
        <div className="field">
          <label>Photo *</label>
          <input name="image" type="file" accept="image/*" required />
        </div>
        <div className="ws-row">
          <div className="field" style={{ flex: 1 }}>
            <label>Category</label>
            <select name="category" defaultValue="">
              <option value="">Select</option>
              {meta.categories.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
          <div className="field" style={{ flex: 1 }}>
            <label>Color</label>
            <input name="color" placeholder="e.g. navy" />
          </div>
        </div>
        <div className="ws-row">
          <div className="field" style={{ flex: 1 }}>
            <label>Brand</label>
            <input name="brand" placeholder="optional" />
          </div>
          <div className="field" style={{ flex: 1 }}>
            <label>Location (zone)</label>
            <select name="location" defaultValue="">
              <option value="">Select</option>
              {meta.locations.map((l) => (
                <option key={l}>{l}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="field">
          <label>Found date &amp; time</label>
          <input name="found_at" type="datetime-local" />
        </div>
        <div className="field">
          <label>Description</label>
          <textarea
            name="description"
            rows="3"
            placeholder="Visible details (stickers, dents). Avoid sensitive info like serial numbers."
          />
        </div>
        <div className="ws-row">
          <div className="field" style={{ flex: 1 }}>
            <label>Verification question *</label>
            <input
              name="verification_question"
              placeholder="e.g. What is written on the sticker?"
              required
            />
          </div>
          <div className="field" style={{ flex: 1 }}>
            <label>Verification answer (private) *</label>
            <input name="verification_answer" placeholder="expected answer" required />
          </div>
        </div>
        <button className="btn btn-primary" disabled={busy}>
          {busy ? 'Processing...' : 'Post found item'}
        </button>
      </form>
    </div>
  );
}

function MatchCard({ m, session, isDemo, onClaimDone }) {
  const [claim, setClaim] = useState(false);
  return (
    <article className="ws-card" style={{ marginBottom: 14 }}>
      <img className="ws-thumb" src={m.image_path} alt={m.category || 'Matched item'} />
      <div className="ws-pad">
        <div className="ws-row" style={{ justifyContent: 'space-between', alignItems: 'center' }}>
          <div className="ws-pills">
            <span className="ws-pill">{m.category || 'Item'}</span>
            {m.color && <span className="ws-pill">{m.color}</span>}
          </div>
          <strong className="match-total">{(m.scores.total * 100).toFixed(0)}%</strong>
        </div>
        <div className="small muted" style={{ marginTop: 6 }}>
          {m.location || '—'} · {m.found_at ? new Date(m.found_at).toLocaleDateString() : ''}
        </div>
        {m.description && <p className="small ws-desc">{m.description}</p>}
        <ScoreBars scores={m.scores} />
        <button className="btn btn-primary btn-sm" style={{ marginTop: 10 }} onClick={() => setClaim(true)}>
          Claim &amp; verify
        </button>
      </div>
      {claim && (
        <ClaimModal
          item={m}
          session={session}
          isDemo={isDemo}
          onClose={() => setClaim(false)}
          onDone={() => {
            setClaim(false);
            onClaimDone();
          }}
        />
      )}
    </article>
  );
}

function ReportLost({ meta, session, isDemo, demoItems, setErr, onClaimDone }) {
  const [busy, setBusy] = useState(false);
  const [matches, setMatches] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    setErr('');
    setBusy(true);
    setMatches(null);
    const form = e.target;
    try {
      if (isDemo) {
        await new Promise((r) => setTimeout(r, 350));
        const results = simulateDemoSearch(
          form.text_query.value,
          form.category.value,
          form.color.value,
          form.location.value,
          form.lost_at.value,
          demoItems
        );
        setMatches(results);
      } else {
        const fd = new FormData(form);
        fd.set('session', session);
        const r = await api('/api/lost/search', { method: 'POST', body: fd });
        setMatches(r.matches || []);
      }
    } catch (er) {
      setErr(er.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="ws-split">
      <div className="ws-panel">
        <h3 style={{ marginTop: 0 }}>Report lost item / visual search</h3>
        <p className="muted small">
          Provide a <b>photo</b> or a <b>text description</b> (or both). Text-only reports match found photos via shared embeddings.
        </p>
        <form onSubmit={submit} className="ws-form">
          <div className="field">
            <label>Photo (optional if text provided)</label>
            <input name="image" type="file" accept="image/*" />
          </div>
          <div className="field">
            <label>Text description</label>
            <textarea
              name="text_query"
              rows="3"
              placeholder='e.g. "navy metal bottle, cat sticker, lost near the library"'
            />
          </div>
          <div className="ws-row">
            <div className="field" style={{ flex: 1 }}>
              <label>Category filter</label>
              <select name="category" defaultValue="">
                <option value="">Any</option>
                {meta.categories.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </div>
            <div className="field" style={{ flex: 1 }}>
              <label>Color</label>
              <input name="color" placeholder="e.g. navy" />
            </div>
          </div>
          <div className="ws-row">
            <div className="field" style={{ flex: 1 }}>
              <label>Lost near (zone)</label>
              <select name="location" defaultValue="">
                <option value="">Any</option>
                {meta.locations.map((l) => (
                  <option key={l}>{l}</option>
                ))}
              </select>
            </div>
            <div className="field" style={{ flex: 1 }}>
              <label>Approx. lost time</label>
              <input name="lost_at" type="datetime-local" />
            </div>
          </div>
          <button className="btn btn-primary" disabled={busy}>
            {busy ? 'Searching & ranking...' : 'Find matches'}
          </button>
        </form>
      </div>

      <div className="ws-panel">
        <h3 style={{ marginTop: 0 }}>Ranked matches</h3>
        {!matches && (
          <div className="muted small">
            Submit a search to see ranked candidates with visual, attribute, time, and location score bars.
          </div>
        )}
        {matches && matches.length === 0 && (
          <div className="muted small">No candidates match your filters. Try broadening your search.</div>
        )}
        {matches &&
          matches.map((m) => (
            <MatchCard
              key={m.id}
              m={m}
              session={session}
              isDemo={isDemo}
              onClaimDone={() => onClaimDone(m.id)}
            />
          ))}
      </div>
    </div>
  );
}

export function Workspace({
  tab,
  setTab,
  found,
  meta,
  session,
  isDemo,
  msg,
  err,
  setErr,
  onAddFound,
  onClaimSuccess,
  onReload,
  setMsg,
}) {
  const { workspace } = SITE_CONFIG;
  const [ref, visible] = useReveal();

  return (
    <section id="workspace" className="section-pad">
      <div ref={ref} className={`container reveal ${visible ? 'is-visible' : ''}`}>
        <div className="section-header-center">
          <span className="eyebrow">{workspace.eyebrow}</span>
          <h2 className="section-title">{workspace.heading}</h2>
          <p className="section-sub">{workspace.subheading}</p>
        </div>

        <div className="dashboard-shell">
          <div className="dashboard-topbar">
            <div className="dashboard-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </div>
            <div className="ws-tabs" role="tablist" aria-label="Workspace views">
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'browse'}
                className={`ws-tab ${tab === 'browse' ? 'is-active' : ''}`}
                onClick={() => setTab('browse')}
              >
                Browse Found ({found.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'report-lost'}
                className={`ws-tab ${tab === 'report-lost' ? 'is-active' : ''}`}
                onClick={() => setTab('report-lost')}
              >
                I Lost Something
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'report-found'}
                className={`ws-tab ${tab === 'report-found' ? 'is-active' : ''}`}
                onClick={() => setTab('report-found')}
              >
                Report Found
              </button>
            </div>
            <span className="session-badge">
              {isDemo ? 'Demo Mode' : 'Live SQLite'} · {session}
            </span>
          </div>

          <div className="dashboard-body">
            {err && <div className="ws-alert is-bad">{err}</div>}
            {msg && <div className="ws-alert is-ok">{msg}</div>}

            {tab === 'browse' && (
              <Browse
                items={found}
                session={session}
                isDemo={isDemo}
                onClaimDone={(claimedId) => {
                  if (isDemo) {
                    onClaimSuccess(claimedId);
                  } else {
                    onReload();
                    setMsg('Claim processed.');
                  }
                }}
              />
            )}

            {tab === 'report-found' && (
              <ReportFound
                meta={meta}
                session={session}
                isDemo={isDemo}
                setErr={setErr}
                onDone={(createdItem) => {
                  if (isDemo && createdItem) {
                    onAddFound(createdItem);
                  } else {
                    setMsg('Found item posted.');
                    setTab('browse');
                    onReload();
                  }
                }}
              />
            )}

            {tab === 'report-lost' && (
              <ReportLost
                meta={meta}
                session={session}
                isDemo={isDemo}
                demoItems={found}
                setErr={setErr}
                onClaimDone={(claimedId) => {
                  if (isDemo) {
                    onClaimSuccess(claimedId);
                  } else {
                    onReload();
                  }
                }}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
