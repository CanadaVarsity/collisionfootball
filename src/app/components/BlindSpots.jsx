/** Blind-spot board: top collisions across all phases and tag clusters. */
export default function BlindSpots({ v }) {
  return (
    <section className="u-blind" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div className="card" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
          <span className="pill">Blind-Spot Board</span>
          <h2 className="disp" style={{ margin: '0', fontSize: '26px', fontWeight: '700', lineHeight: '1.1' }}>
            Confidence-Weighted Blind Spots &amp; Hidden Patterns
          </h2>
        </div>
        <p style={{ margin: '0', color: 'var(--muted)', fontSize: '14px' }}>
          All three phases ranked on one list. A tag is flagged as a pattern when it shows up on 2 or more rows and
          carries 30% or more of the total weighted collision score.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          <span className="chip acc">{v.formulaChip}</span>
          <span className="chip">{v.blind.flagCount} pattern(s) flagged</span>
        </div>
      </div>
      {v.blind.hasHeadline && (
        <div
          style={{
            border: '2px solid var(--blind)',
            borderRadius: '14px',
            padding: '16px 20px',
            background: 'color-mix(in srgb, var(--blind) 8%, var(--panel))',
          }}
        >
          <span className="k" style={{ color: 'var(--blind)' }}>
            Biggest hidden pattern
          </span>
          <p style={{ margin: '0', fontSize: '18px', fontWeight: '600' }}>{v.blind.headline}</p>
          <p style={{ margin: '4px 0 0', fontSize: '13px', color: 'var(--muted)' }}>
            Ask whether the staff has started treating this as normal.
          </p>
        </div>
      )}
      <div className="card" style={{ overflow: 'hidden' }}>
        <h3
          className="disp"
          style={{ margin: '0', padding: '16px 20px', fontSize: '20px', fontWeight: '800', textTransform: 'uppercase' }}
        >
          Top blind spots · all phases
        </h3>
        {v.blind.noRows && (
          <p style={{ margin: '0', padding: '0 20px 20px', color: 'var(--muted)' }}>
            Add collision rows in Offense, Defense or Special Teams to rank them here.
          </p>
        )}
        {v.blind.top.map((t, tI) => (
          <div key={t.id ?? tI} className={`top-row ${t.uCls}`}>
            <span className="rank top" style={{ minWidth: '48px', height: '48px', fontSize: '20px' }}>
              {t.rank}
            </span>
            <div style={{ minWidth: '0', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'baseline' }}>
                <span className="unit-tag">{t.unitLabel}</span>
                <strong style={{ fontSize: '16px' }}>{t.situation}</strong>
              </div>
              <span style={{ fontSize: '13px', color: 'var(--muted)' }}>{t.call}</span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                <span className={t.sampleCls}>{t.sampleText}</span>
                {t.tags.map((g, gI) => (
                  <span key={g.id ?? gI} className="chip">
                    {g.label}
                  </span>
                ))}
                <span className="chip">{t.linkText}</span>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '6px' }}>
              <span
                className="mono"
                style={{ fontSize: '26px', fontWeight: '700', lineHeight: '1', color: 'var(--acc)' }}
              >
                {t.scoreText}
              </span>
              <span className="mono" style={{ fontSize: '12px', color: 'var(--muted)' }}>
                {t.rawText}
              </span>
              <button type="button" className="btn sm" onClick={t.toggle}>
                {t.toggleLabel}
              </button>
            </div>
          </div>
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '14px' }}>
        {v.blind.clusters.map((c, cI) => (
          <div
            key={c.id ?? cI}
            className="card"
            style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                gap: '8px',
                alignItems: 'baseline',
                flexWrap: 'wrap',
              }}
            >
              <strong className="disp" style={{ fontSize: '20px' }}>
                {c.label}
              </strong>
              <span style={{ fontSize: '12px', color: 'var(--muted)' }}>{c.coverage}</span>
            </div>
            {c.empty && (
              <p style={{ margin: '0', fontSize: '13px', color: 'var(--muted)' }}>
                No rows tagged yet. Fill in the blind-spot context on each row.
              </p>
            )}
            {c.groups.map((g, gI) => (
              <div key={g.id ?? gI} style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: '8px',
                    alignItems: 'center',
                    fontSize: '14px',
                  }}
                >
                  <span
                    style={{
                      fontWeight: '600',
                      display: 'inline-flex',
                      gap: '8px',
                      alignItems: 'center',
                      flexWrap: 'wrap',
                    }}
                  >
                    {g.label}
                    {g.flag && <span className="chip warn">Pattern</span>}
                  </span>
                  <span className="mono" style={{ fontSize: '12px', color: 'var(--muted)', whiteSpace: 'nowrap' }}>
                    {g.count} · {g.share}
                  </span>
                </div>
                <div className="bar" aria-hidden="true">
                  <i style={{ width: g.fill }} />
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
