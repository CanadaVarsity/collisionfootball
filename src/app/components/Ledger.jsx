/** Self-scout and film tendency ledger module. */
export default function Ledger({ v }) {
  return (
    <section className="u-module" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div className="card" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
          <span className="pill">Module · Film</span>
          <h2 className="disp" style={{ margin: '0', fontSize: '26px', fontWeight: '700' }}>
            Self-Scout &amp; Film Tendency Ledger
          </h2>
        </div>
        <p style={{ margin: '0', color: 'var(--muted)', fontSize: '14px' }}>
          After practice, mark each scripted item. Clean means it stuck. +1 Rep keeps it in tomorrow's script. Cut
          removes it from the next compile, but the row stays in Tool A.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          <span className="chip good">Clean {v.stick.clean}</span>
          <span className="chip warn">+1 Rep {v.stick.more}</span>
          <span className="chip bad">Cut {v.stick.cut}</span>
          <span className="chip">Pending {v.stick.pending}</span>
        </div>
      </div>
      <div className="card" style={{ overflow: 'hidden' }}>
        <h3
          className="disp"
          style={{ margin: '0', padding: '16px 20px', fontSize: '20px', fontWeight: '800', textTransform: 'uppercase' }}
        >
          Did it stick?
        </h3>
        {v.stick.none && (
          <p style={{ margin: '0', padding: '0 20px 20px', color: 'var(--muted)' }}>
            No rows are marked In script yet.
          </p>
        )}
        {v.stick.rows.map((r, rI) => (
          <div
            key={r.id ?? rI}
            className={r.uCls}
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '12px 20px',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '14px 20px',
              borderTop: '1px solid var(--line)',
            }}
          >
            <div style={{ flex: '1 1 320px', minWidth: '0' }}>
              <span className="unit-tag">
                {r.unitLabel} · {r.where}
              </span>
              <strong style={{ display: 'block', fontSize: '15px' }}>{r.situation}</strong>
              <span style={{ fontSize: '13px', color: 'var(--muted)' }}>{r.call}</span>
            </div>
            <div className="seg tight" role="group" aria-label="Did it stick">
              {r.stickOpts.map((s, sI) => (
                <button key={s.id ?? sI} type="button" className={s.cls} aria-pressed={s.pressed} onClick={s.pick}>
                  {s.label}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          gap: '10px',
          alignItems: 'baseline',
        }}
      >
        <h3 className="disp" style={{ margin: '0', fontSize: '20px', fontWeight: '800', textTransform: 'uppercase' }}>
          Tendency ledger
        </h3>
        <button type="button" className="btn sm" onClick={v.addLedger}>
          + Log entry
        </button>
      </div>
      {v.ledger.map((g, gI) => (
        <article
          key={g.id ?? gI}
          className="card"
          style={{
            padding: '16px',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
            gap: '10px',
            alignItems: 'end',
          }}
        >
          <label className="fld">
            <span>Type</span>
            <select value={g.type ?? ''} onChange={g.on.type}>
              <option value="opp">Opponent tendency</option>
              <option value="self">Self-scout tell</option>
              <option value="exec">Execution leak</option>
            </select>
          </label>
          <label className="fld">
            <span>Situation</span>
            <input value={g.situation ?? ''} onChange={g.on.situation} />
          </label>
          <label className="fld" style={{ gridColumn: 'span 2' }}>
            <span>What we saw</span>
            <input value={g.desc ?? ''} onChange={g.on.desc} />
          </label>
          <label className="fld">
            <span>Hits</span>
            <input className="num" type="number" min="0" value={g.count ?? ''} onChange={g.on.count} />
          </label>
          <label className="fld">
            <span>Of snaps</span>
            <input className="num" type="number" min="0" value={g.snaps ?? ''} onChange={g.on.snaps} />
          </label>
          <div style={{ paddingBottom: '6px' }}>
            <span className="k">Rate</span>
            <span className="pct" style={{ fontSize: '18px' }}>
              {g.rate}
            </span>{' '}
            <span className={g.sampleCls} style={{ marginLeft: '6px' }}>
              {g.sampleText}
            </span>
          </div>
          <label className="fld">
            <span>Clip IDs / source</span>
            <input value={g.source ?? ''} onChange={g.on.source} />
          </label>
          <label className="fld" style={{ gridColumn: 'span 2' }}>
            <span>Note</span>
            <input value={g.note ?? ''} onChange={g.on.note} />
          </label>
          <button type="button" className="btn icon-btn" aria-label="Delete entry" onClick={g.remove}>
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
        </article>
      ))}
    </section>
  );
}
