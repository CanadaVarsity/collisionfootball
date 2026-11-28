/** GPS / workload and load-cap guardrail module. */
export default function Workload({ v }) {
  return (
    <section className="u-module" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div className="card" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
          <span className="pill">Module · Workload</span>
          <h2 className="disp" style={{ margin: '0', fontSize: '26px', fontWeight: '700' }}>
            GPS / Workload &amp; Load Cap Guardrail
          </h2>
        </div>
        <p style={{ margin: '0', color: 'var(--muted)', fontSize: '14px' }}>
          Each group's planned reps come straight from the compiled script for its unit. A row gets flagged when the
          planned reps go over its rep cap, the throw/contact count goes over its cap, ACWR is above 1.5 or below 0.8,
          or RPE is 8 or higher.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {v.comp.capacity.map((u, uI) => (
            <span key={u.id ?? uI} className={`chip ${u.cls}`} style={{ color: 'var(--acc)' }}>
              {u.label}: {u.assigned} scripted reps
            </span>
          ))}
        </div>
      </div>
      {v.workload.map((w, wI) => (
        <article
          key={w.id ?? wI}
          className={`card ${w.uCls}`}
          style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px', borderLeft: '0' }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'flex-end' }}>
            <label className="fld" style={{ flex: '1 1 180px' }}>
              <span>Position group / player</span>
              <input value={w.group ?? ''} onChange={w.on.group} placeholder="e.g., WR / SB" />
            </label>
            <label className="fld" style={{ flex: '0 1 170px' }}>
              <span>Unit</span>
              <select value={w.unit ?? ''} onChange={w.on.unit}>
                <option value="offense">Offense</option>
                <option value="defense">Defense</option>
                <option value="special">Special Teams</option>
              </select>
            </label>
            <div style={{ minWidth: '120px' }}>
              <span className="k">Planned reps</span>
              <span className="mono" style={{ fontSize: '24px', fontWeight: '700', color: 'var(--acc)' }}>
                {w.planned}
              </span>
            </div>
            <div
              style={{ flex: '1 1 220px', display: 'flex', flexWrap: 'wrap', gap: '6px', justifyContent: 'flex-end' }}
            >
              {w.flags.map((f, fI) => (
                <span key={f.id ?? fI} className={f.cls}>
                  {f.label}
                </span>
              ))}
            </div>
            <button type="button" className="btn icon-btn" aria-label="Remove group" onClick={w.remove}>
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
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '10px' }}>
            <label className="fld">
              <span>Rep cap</span>
              <input className="num" type="number" min="0" value={w.repCap ?? ''} onChange={w.on.repCap} />
            </label>
            <label className="fld">
              <span>Load (AU)</span>
              <input className="num" type="number" min="0" value={w.load ?? ''} onChange={w.on.load} />
            </label>
            <label className="fld">
              <span>Sprint / HSR yd</span>
              <input className="num" type="number" min="0" value={w.hsr ?? ''} onChange={w.on.hsr} />
            </label>
            <label className="fld">
              <span>Throws / contacts</span>
              <input className="num" type="number" min="0" value={w.contacts ?? ''} onChange={w.on.contacts} />
            </label>
            <label className="fld">
              <span>Count cap</span>
              <input className="num" type="number" min="0" value={w.contactCap ?? ''} onChange={w.on.contactCap} />
            </label>
            <label className="fld">
              <span>ACWR</span>
              <input className="num" type="number" min="0" step="0.05" value={w.acwr ?? ''} onChange={w.on.acwr} />
            </label>
            <label className="fld">
              <span>RPE (1–10)</span>
              <input className="num" type="number" min="0" max="10" value={w.rpe ?? ''} onChange={w.on.rpe} />
            </label>
            <label className="fld" style={{ gridColumn: 'span 2' }}>
              <span>Note</span>
              <input value={w.note ?? ''} onChange={w.on.note} placeholder="Return-to-play, pitch count, etc." />
            </label>
          </div>
        </article>
      ))}
      <button type="button" className="btn" style={{ alignSelf: 'flex-start' }} onClick={v.addWorkload}>
        + Add group / player
      </button>
    </section>
  );
}
