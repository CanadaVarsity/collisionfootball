/** Collapsible staff setup: level presets, guardrails, modules and custom columns. */
export default function StaffSetup({ v }) {
  return (
    <section className="wrap no-print" style={{ paddingTop: '20px' }} aria-label="Staff setup">
      <div className="card">
        <button type="button" className="setup-toggle" aria-expanded={v.setupExpanded} onClick={v.toggleSetup}>
          <span
            className="disp"
            style={{ fontSize: '20px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '.03em' }}
          >
            Staff Setup
          </span>
          <span style={{ flex: '1 1 260px', fontSize: '13px', color: 'var(--muted)' }}>{v.setupSummary}</span>
          <span className="chip">{v.setupToggleLabel}</span>
        </button>
        {v.setupOpen && (
          <div
            style={{
              padding: '4px 20px 22px',
              display: 'grid',
              gap: '22px',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              borderTop: '1px solid var(--line)',
              paddingTop: '20px',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <span className="eyebrow">Level mode preset</span>
              <div className="seg" role="group" aria-label="Level mode">
                {v.levels.map((l, lI) => (
                  <button key={l.id ?? lI} type="button" className={l.cls} aria-pressed={l.pressed} onClick={l.pick}>
                    {l.label}
                  </button>
                ))}
              </div>
              <p style={{ margin: '0', fontSize: '13px', color: 'var(--muted)' }}>{v.levelBlurb}</p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '10px' }}>
                <label className="fld">
                  <span>Off/Def sample ≥ snaps</span>
                  <input className="num" type="number" min="1" value={v.set.odSample ?? ''} onChange={v.on.odSample} />
                </label>
                <label className="fld">
                  <span>ST sample ≥ reps</span>
                  <input className="num" type="number" min="1" value={v.set.stSample ?? ''} onChange={v.on.stSample} />
                </label>
                <label className="fld">
                  <span>Cue word limit</span>
                  <input className="num" type="number" min="3" value={v.set.cueLimit ?? ''} onChange={v.on.cueLimit} />
                </label>
                <label className="fld">
                  <span>Max active adjustments</span>
                  <input className="num" type="number" min="1" value={v.set.maxCap ?? ''} onChange={v.on.maxCap} />
                </label>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <span className="eyebrow">Confidence weighting by sample size (n)</span>
                <div className="seg" role="group" aria-label="Confidence weighting">
                  {v.confOpts.map((o, oI) => (
                    <button key={o.id ?? oI} type="button" className={o.cls} aria-pressed={o.pressed} onClick={o.pick}>
                      {o.label}
                    </button>
                  ))}
                </div>
                <p style={{ margin: '0', fontSize: '13px', color: 'var(--muted)' }}>{v.confBlurb}</p>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <span className="eyebrow">Optional modules</span>
              {v.moduleList.map((m, mI) => (
                <div
                  key={m.id ?? mI}
                  style={{
                    display: 'flex',
                    gap: '14px',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '12px 14px',
                    border: '1px solid var(--line)',
                    borderRadius: '12px',
                    background: 'var(--field)',
                  }}
                >
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', minWidth: '0' }}>
                    <strong style={{ fontSize: '15px' }}>{m.label}</strong>
                    <span style={{ fontSize: '13px', color: 'var(--muted)' }}>{m.desc}</span>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    className="switch"
                    aria-checked={m.checked}
                    aria-label={m.label}
                    onClick={m.toggle}
                  >
                    <span className="knob" />
                  </button>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <span className="eyebrow">Custom columns on every row</span>
              <p style={{ margin: '0', fontSize: '13px', color: 'var(--muted)' }}>
                Every row already has a Tag / Metric and a Film / Scouting Note. Add columns of your own, such as
                personnel, hash, formation or clip ID. They show on all rows, scout cards and the CSV.
              </p>
              {v.columns.map((c, cI) => (
                <div key={c.id ?? cI} style={{ display: 'flex', gap: '8px', alignItems: 'flex-end', flexWrap: 'wrap' }}>
                  <label className="fld" style={{ flex: '1 1 150px' }}>
                    <span>Column name</span>
                    <input value={c.name ?? ''} onChange={c.rename} />
                  </label>
                  <div className="seg tight" role="group" aria-label="Column type">
                    <button type="button" className={c.textCls} onClick={c.asText}>
                      Text
                    </button>
                    <button type="button" className={c.numCls} onClick={c.asNum}>
                      Number
                    </button>
                  </div>
                  <button
                    type="button"
                    className="btn icon-btn sm danger"
                    aria-label="Remove column"
                    onClick={c.remove}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      aria-hidden="true"
                    >
                      <path d="M6 6l12 12M18 6L6 18" />
                    </svg>
                  </button>
                </div>
              ))}
              <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-end', flexWrap: 'wrap' }}>
                <label className="fld" style={{ flex: '1 1 160px' }}>
                  <span>New column</span>
                  <input value={v.newColName ?? ''} onChange={v.setNewColName} placeholder="e.g., Formation" />
                </label>
                <button type="button" className="btn sm" onClick={v.addColumn}>
                  + Add column
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
