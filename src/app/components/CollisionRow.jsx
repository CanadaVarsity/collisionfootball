import PlayDataDetail from './PlayDataDetail.jsx';

/** One collision row: opponent tendency vs. self-scout leak, call, cue and tags. */
export default function CollisionRow({ r }) {
  return (
    <article className="card" style={{ padding: '18px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', alignItems: 'center' }}>
        <span className={r.rankCls} aria-label={r.rankAria}>
          {r.rankLabel}
        </span>
        <label className="fld" style={{ flex: '1 1 280px' }}>
          <span>Situation (down / distance / zone / tag)</span>
          <input value={r.situation ?? ''} onChange={r.on.situation} placeholder={r.ph.sit} />
        </label>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', minWidth: '128px' }}>
          <span className="k">{r.scoreLabel}</span>
          <span className="mono" style={{ fontSize: '30px', fontWeight: '700', lineHeight: '1', color: 'var(--acc)' }}>
            {r.scoreText}
          </span>
          <span className="mono" style={{ fontSize: '12px', color: 'var(--muted)', marginTop: '4px' }}>
            {r.rawText}
          </span>
        </div>
        <span className={r.sampleCls}>{r.sampleText}</span>
        {r.hasShift && <span className={r.shiftCls}>{r.shiftText}</span>}
        <label
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            minHeight: '44px',
            padding: '0 12px',
            border: '1px solid var(--line)',
            borderRadius: '10px',
            cursor: 'pointer',
            fontWeight: '700',
            fontSize: '14px',
          }}
        >
          <input
            type="checkbox"
            checked={!!r.include}
            onChange={r.on.include}
            style={{ width: '18px', height: '18px', accentColor: 'var(--acc)' }}
          />
          <span>In script</span>
        </label>
        <button type="button" className="btn icon-btn" aria-label="Delete row" onClick={r.remove}>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" />
          </svg>
        </button>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '12px' }}>
        <fieldset className="side">
          <legend>{r.oppLabel}</legend>
          <label className="fld">
            <span>Tendency</span>
            <input value={r.oppDesc ?? ''} onChange={r.on.oppDesc} placeholder={r.ph.opp} />
          </label>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr auto', gap: '10px', alignItems: 'end' }}>
            <label className="fld">
              <span>Opp hits</span>
              <input className="num" type="number" min="0" value={r.oppHits ?? ''} onChange={r.on.oppHits} />
            </label>
            <label className="fld">
              <span>Opp {r.snapWord}</span>
              <input className="num" type="number" min="0" value={r.oppSnaps ?? ''} onChange={r.on.oppSnaps} />
            </label>
            <div style={{ paddingBottom: '6px', textAlign: 'right' }}>
              <span className="k">Opp %</span>
              <span className="pct">{r.oppPctText}</span>
            </div>
          </div>
        </fieldset>
        <fieldset className="side">
          <legend>{r.selfLabel}</legend>
          <label className="fld">
            <span>Self-scout leak</span>
            <input value={r.selfDesc ?? ''} onChange={r.on.selfDesc} placeholder={r.ph.self} />
          </label>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr auto', gap: '10px', alignItems: 'end' }}>
            <label className="fld">
              <span>Our leaks</span>
              <input className="num" type="number" min="0" value={r.selfHits ?? ''} onChange={r.on.selfHits} />
            </label>
            <label className="fld">
              <span>Our {r.snapWord}</span>
              <input className="num" type="number" min="0" value={r.selfSnaps ?? ''} onChange={r.on.selfSnaps} />
            </label>
            <div style={{ paddingBottom: '6px', textAlign: 'right' }}>
              <span className="k">Leak %</span>
              <span className="pct">{r.selfPctText}</span>
            </div>
          </div>
        </fieldset>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '12px' }}>
        <label className="fld">
          <span>Call / counter adjustment</span>
          <input value={r.call ?? ''} onChange={r.on.call} placeholder={r.ph.call} />
        </label>
        <div className="fld">
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px' }}>
            <label
              htmlFor={r.cueId}
              style={{
                fontSize: '11px',
                fontWeight: '700',
                letterSpacing: '.07em',
                textTransform: 'uppercase',
                color: 'var(--muted)',
              }}
            >
              Player cue: pre-snap key → action
            </label>
            <span className={r.cueCls}>{r.cueText}</span>
          </div>
          <input id={r.cueId} value={r.cue ?? ''} onChange={r.on.cue} placeholder={r.ph.cue} />
        </div>
      </div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '12px',
          padding: '12px',
          borderRadius: '12px',
          border: '1px solid color-mix(in srgb, var(--blind) 45%, var(--line))',
        }}
      >
        <span className="k" style={{ gridColumn: '1 / -1', margin: '0', color: 'var(--blind)' }}>
          Blind-spot context
        </span>
        <label className="fld">
          <span>Down &amp; distance</span>
          <input value={r.dd ?? ''} onChange={r.on.dd} placeholder={'e.g., 2nd & 7+'} />
        </label>
        <label className="fld">
          <span>Field side / zone</span>
          <input value={r.zone ?? ''} onChange={r.on.zone} placeholder="e.g., Boundary" />
        </label>
        <label className="fld">
          <span>Personnel</span>
          <input value={r.pers ?? ''} onChange={r.on.pers} placeholder="e.g., 21 pers" />
        </label>
        <label className="fld">
          <span>Game script / split</span>
          <select value={r.split ?? ''} onChange={r.on.split}>
            <option value="">Not tagged</option>
            <option value="opp">Opp Tendency</option>
            <option value="tell">Self-Scout Tell</option>
            <option value="late">Late-Down</option>
            <option value="rz">Red-Zone</option>
            <option value="twomin">2-Min</option>
            <option value="base">Early-Down / Base</option>
          </select>
        </label>
        <label className="fld">
          <span>Root cause</span>
          <select value={r.cause ?? ''} onChange={r.on.cause}>
            <option value="">Not tagged</option>
            <option value="scheme">Scheme / Alignment</option>
            <option value="exec">Execution / Cue</option>
            <option value="fatigue">Workload / Fatigue</option>
          </select>
        </label>
      </div>
      {r.showPD && <PlayDataDetail r={r} />}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '12px',
          paddingTop: '12px',
          borderTop: '1px dashed var(--line)',
        }}
      >
        <label className="fld">
          <span>Custom tag / metric</span>
          <input value={r.tag ?? ''} onChange={r.on.tag} placeholder="e.g., 11 pers · boundary hash" />
        </label>
        <label className="fld" style={{ gridColumn: 'span 2' }}>
          <span>Film / scouting note</span>
          <input value={r.note ?? ''} onChange={r.on.note} placeholder="Clip IDs, timestamps, what to watch" />
        </label>
        {r.customFields.map((c, cI) => (
          <label key={c.id ?? cI} className="fld">
            <span>{c.name}</span>
            <input className={c.cls} type={c.type} value={c.value ?? ''} onChange={c.on} />
          </label>
        ))}
      </div>
      {r.showBuckets && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
          <span className="k" style={{ margin: '0 4px 0 0' }}>
            Call-sheet link
          </span>
          {r.buckets.map((b, bI) => (
            <button
              key={b.id ?? bI}
              type="button"
              className={b.cls}
              aria-pressed={b.pressed}
              onClick={b.pick}
              style={{ minHeight: '34px', fontSize: '12px' }}
            >
              {b.label}
            </button>
          ))}
        </div>
      )}
    </article>
  );
}
