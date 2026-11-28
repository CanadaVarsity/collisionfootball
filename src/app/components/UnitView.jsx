import CollisionRow from './CollisionRow.jsx';

/** Offense / Defense / Special Teams collision rows with filters. */
export default function UnitView({ v }) {
  return (
    <section className={v.unitCls} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div
        className="card no-print"
        style={{
          padding: '20px',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '16px',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: '1 1 520px', minWidth: '0' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
            <span className="pill">{v.unit.pill}</span>
            <h2 className="disp" style={{ margin: '0', fontSize: '26px', fontWeight: '700', lineHeight: '1.1' }}>
              {v.unit.title}
            </h2>
          </div>
          <p style={{ margin: '0', color: 'var(--muted)', fontSize: '14px' }}>{v.unit.desc}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            <span className="chip">
              Sample ≥ {v.unit.threshold} {v.unit.snapWord}
            </span>
            <span className="chip">Cue ≤ {v.set.cueLimit} words</span>
            <span className="chip acc">{v.formulaChip}</span>
          </div>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          <button type="button" className="btn" onClick={v.rankUnit}>
            Rank by priority
          </button>
          <button type="button" className="btn primary" onClick={v.addUnitRow}>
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
            Add collision row
          </button>
        </div>
      </div>
      <div
        className="card no-print"
        style={{ padding: '14px 20px', display: 'flex', flexDirection: 'column', gap: '10px' }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', alignItems: 'center' }}>
          <span className="k" style={{ margin: '0 8px 0 0', minWidth: '110px' }}>
            Split type
          </span>
          {v.filt.splits.map((f, fI) => (
            <button
              key={f.id ?? fI}
              type="button"
              className={f.cls}
              aria-pressed={f.pressed}
              onClick={f.pick}
              style={{ minHeight: '34px', fontSize: '12px' }}
            >
              {f.label}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', alignItems: 'center' }}>
          <span className="k" style={{ margin: '0 8px 0 0', minWidth: '110px' }}>
            Root cause
          </span>
          {v.filt.causes.map((f, fI) => (
            <button
              key={f.id ?? fI}
              type="button"
              className={f.cls}
              aria-pressed={f.pressed}
              onClick={f.pick}
              style={{ minHeight: '34px', fontSize: '12px' }}
            >
              {f.label}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'flex-end' }}>
          <label className="fld" style={{ flex: '1 1 260px', maxWidth: '440px' }}>
            <span>Search D&amp;D, zone / hash, personnel, tags</span>
            <input value={v.filt.q ?? ''} onChange={v.filt.setQ} placeholder="e.g., boundary, 21, tempo" />
          </label>
          <span className="chip" style={{ minHeight: '42px' }}>
            {v.filt.summary}
          </span>
          {v.filt.active && (
            <button type="button" className="btn sm" onClick={v.filt.clear}>
              Clear filters
            </button>
          )}
        </div>
      </div>
      {v.noMatch && (
        <div className="card" style={{ padding: '28px 24px', textAlign: 'center', color: 'var(--muted)' }}>
          No rows match these filters.
        </div>
      )}
      {v.noRows && (
        <div className="card" style={{ padding: '40px 24px', textAlign: 'center', color: 'var(--muted)' }}>
          <p style={{ margin: '0 0 14px', fontSize: '16px' }}>No collision rows for this unit yet.</p>
          <button type="button" className="btn primary" onClick={v.addUnitRow}>
            Add the first row
          </button>
        </div>
      )}
      {v.rows.map((r, rI) => (
        <CollisionRow key={r.id ?? rI} r={r} />
      ))}
      {v.hasRows && (
        <button type="button" className="btn no-print" style={{ alignSelf: 'flex-start' }} onClick={v.addUnitRow}>
          + Add another row
        </button>
      )}
    </section>
  );
}
