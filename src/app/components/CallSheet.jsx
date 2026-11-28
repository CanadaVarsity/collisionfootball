/** Situational and game-day call sheet module. */
export default function CallSheet({ v }) {
  return (
    <section className="u-module" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div className="card" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
          <span className="pill">Module · Game day</span>
          <h2 className="disp" style={{ margin: '0', fontSize: '26px', fontWeight: '700' }}>
            Situational &amp; Game-Day Call Sheet
          </h2>
        </div>
        <p style={{ margin: '0', color: 'var(--muted)', fontSize: '14px' }}>
          Tap + and − to count each situation during practice or the game. To link a call to a situation, use the
          Call-sheet link chips on any row, and its call and cue will show up under that situation here, highest
          weighted score first. Rows tagged Red-Zone, 2-Min or Late-Down are suggested until you link them.
        </p>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '14px' }}>
        {v.sits.map((s, sI) => (
          <div
            key={s.id ?? sI}
            className="card"
            style={{
              padding: '16px',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              borderTop: '4px solid var(--mod)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '10px', alignItems: 'center' }}>
              <strong className="disp" style={{ fontSize: '22px', lineHeight: '1.1' }}>
                {s.label}
              </strong>
              <div className="counter">
                <button type="button" className="btn icon-btn sm" aria-label={s.decAria} onClick={s.dec}>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14" />
                  </svg>
                </button>
                <span className="val" aria-live="polite">
                  {s.count}
                </span>
                <button type="button" className="btn icon-btn sm" aria-label={s.incAria} onClick={s.inc}>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </button>
              </div>
            </div>
            {s.empty && <p style={{ margin: '0', fontSize: '13px', color: 'var(--muted)' }}>No calls linked yet.</p>}
            {s.linked.map((l, lI) => (
              <div
                key={l.id ?? lI}
                className={l.uCls}
                style={{
                  padding: '10px 12px',
                  border: '1px solid var(--line)',
                  borderRadius: '10px',
                  background: 'var(--field)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '4px',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px' }}>
                  <span className="unit-tag">{l.unitLabel}</span>
                  <span style={{ fontSize: '12px', color: 'var(--muted)' }}>{l.status}</span>
                </div>
                <strong style={{ fontSize: '14px' }}>{l.call}</strong>
                <span style={{ fontSize: '13px' }}>{l.cue}</span>
              </div>
            ))}
            {s.suggested.map((g, gI) => (
              <div
                key={g.id ?? gI}
                style={{
                  padding: '10px 12px',
                  border: '1px dashed var(--blind)',
                  borderRadius: '10px',
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '8px',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <div style={{ minWidth: '0', flex: '1 1 180px' }}>
                  <span className="k" style={{ color: 'var(--blind)' }}>
                    Suggested · {g.splitLabel} · {g.scoreText}
                  </span>
                  <strong style={{ fontSize: '14px' }}>{g.situation}</strong>
                </div>
                <button type="button" className="btn sm" onClick={g.link}>
                  Link
                </button>
              </div>
            ))}
            {s.custom && (
              <button type="button" className="btn sm danger" style={{ alignSelf: 'flex-start' }} onClick={s.remove}>
                Remove situation
              </button>
            )}
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-end', flexWrap: 'wrap' }}>
        <label className="fld" style={{ flex: '0 1 320px' }}>
          <span>Add a situation</span>
          <input value={v.newSitLabel ?? ''} onChange={v.setNewSit} placeholder="e.g., Coming out (own 10)" />
        </label>
        <button type="button" className="btn" onClick={v.addSit}>
          + Add situation
        </button>
        <button type="button" className="btn" onClick={v.resetCounts}>
          Reset counts
        </button>
      </div>
    </section>
  );
}
