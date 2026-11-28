/** Constraint-locked practice compiler, scout cards and export. */
export default function PracticeCompiler({ v }) {
  return (
    <section className="u-compiler" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div className="card no-print" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '18px' }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '16px',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: '1 1 480px', minWidth: '0' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
              <span className="pill">Tool B · Constraint Lock</span>
              <h2 className="disp" style={{ margin: '0', fontSize: '26px', fontWeight: '700', lineHeight: '1.1' }}>
                Constraint-Locked Practice Compiler
              </h2>
            </div>
            <p style={{ margin: '0', color: 'var(--muted)', fontSize: '14px' }}>
              Takes every row marked In script, ranks them by priority, and fills each period with the reps the clock
              can hold. Anything past your cap goes to the walkthrough / cut bin, so the script never outruns the
              period.
            </p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            <div
              style={{
                padding: '10px 16px',
                border: '1px solid var(--line)',
                borderRadius: '12px',
                textAlign: 'center',
                minWidth: '110px',
              }}
            >
              <span className="k">Total clock</span>
              <span className="mono" style={{ fontSize: '22px', fontWeight: '700' }}>
                {v.comp.totalMin} min
              </span>
            </div>
            <div
              style={{
                padding: '10px 16px',
                border: '1px solid var(--line)',
                borderRadius: '12px',
                textAlign: 'center',
                minWidth: '110px',
              }}
            >
              <span className="k">Locked reps</span>
              <span className="mono" style={{ fontSize: '22px', fontWeight: '700', color: 'var(--good)' }}>
                {v.comp.totalReps}
              </span>
            </div>
            <div
              style={{
                padding: '10px 16px',
                border: '1px solid var(--gold)',
                borderRadius: '12px',
                textAlign: 'center',
                minWidth: '110px',
              }}
            >
              <span className="k">Active / cap</span>
              <span className="mono" style={{ fontSize: '22px', fontWeight: '700', color: 'var(--gold)' }}>
                {v.comp.ratio}
              </span>
            </div>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '12px' }}>
          <label className="fld">
            <span>Offense minutes</span>
            <input className="num" type="number" min="0" value={v.cfg.offMin ?? ''} onChange={v.onCfg.offMin} />
          </label>
          <label className="fld">
            <span>Defense minutes</span>
            <input className="num" type="number" min="0" value={v.cfg.defMin ?? ''} onChange={v.onCfg.defMin} />
          </label>
          <label className="fld">
            <span>Special teams min</span>
            <input className="num" type="number" min="0" value={v.cfg.stMin ?? ''} onChange={v.onCfg.stMin} />
          </label>
          <label className="fld">
            <span>Off/Def tempo sec/rep</span>
            <input className="num" type="number" min="10" value={v.cfg.odPace ?? ''} onChange={v.onCfg.odPace} />
          </label>
          <label className="fld">
            <span>ST tempo sec/rep</span>
            <input className="num" type="number" min="10" value={v.cfg.stPace ?? ''} onChange={v.onCfg.stPace} />
          </label>
          <label className="fld">
            <span>Max adjustments cap</span>
            <input
              className="num"
              type="number"
              min="1"
              value={v.set.maxCap ?? ''}
              onChange={v.on.maxCap}
              style={{ borderColor: 'var(--gold)' }}
            />
          </label>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '12px' }}>
          {v.comp.capacity.map((u, uI) => (
            <div
              key={u.id ?? uI}
              className={u.cls}
              style={{
                padding: '12px 14px',
                border: '1px solid var(--line)',
                borderRadius: '12px',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px' }}>
                <span className="unit-tag">{u.label}</span>
                <span className="mono" style={{ fontSize: '13px', color: 'var(--muted)' }}>
                  {u.math}
                </span>
              </div>
              <div className="bar" aria-hidden="true">
                <i style={{ width: u.fill }} />
              </div>
              <span style={{ fontSize: '13px', color: 'var(--muted)' }}>{u.status}</span>
            </div>
          ))}
        </div>
      </div>
      {v.comp.hasParked && (
        <div
          className="no-print"
          style={{
            border: '2px solid var(--warn)',
            borderRadius: '14px',
            padding: '18px 20px',
            background: 'color-mix(in srgb, var(--warn) 9%, var(--panel))',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
          }}
        >
          <div>
            <h3
              className="disp"
              style={{
                margin: '0',
                fontSize: '20px',
                fontWeight: '800',
                textTransform: 'uppercase',
                color: 'var(--warn)',
              }}
            >
              Over-scripting guardrail · parked to walkthrough / cut bin
            </h3>
            <p style={{ margin: '4px 0 0', fontSize: '14px', color: 'var(--muted)' }}>
              These rows are in the script but did not make the live reps. The usual reasons: they ranked below the{' '}
              {v.set.maxCap}-adjustment cap, they were marked Cut after the last practice, or their unit has no period
              minutes.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '10px' }}>
            {v.comp.parked.map((p, pI) => (
              <div
                key={p.id ?? pI}
                className={p.uCls}
                style={{
                  border: '1px solid var(--line)',
                  borderRadius: '12px',
                  background: 'var(--panel)',
                  padding: '12px 14px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap' }}>
                  <span className="unit-tag">
                    {p.unitLabel} · {p.scoreText}
                  </span>
                  <span className="chip warn">{p.reason}</span>
                </div>
                <strong style={{ fontSize: '15px' }}>{p.situation}</strong>
                <span style={{ fontSize: '13px', color: 'var(--muted)' }}>{p.call}</span>
                <button type="button" className="btn sm" style={{ alignSelf: 'flex-start' }} onClick={p.drop}>
                  Take out of script
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
      <div className="card" style={{ overflow: 'hidden' }}>
        <div
          style={{
            padding: '16px 20px',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '10px',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div>
            <h3
              className="disp"
              style={{ margin: '0', fontSize: '22px', fontWeight: '800', textTransform: 'uppercase' }}
            >
              Compiled Practice Script
            </h3>
            <p style={{ margin: '2px 0 0', fontSize: '13px', color: 'var(--muted)' }}>{v.printMeta}</p>
          </div>
          <span className="chip no-print">Reps = period seconds ÷ tempo, split by priority</span>
        </div>
        {v.comp.noBlocks && (
          <p style={{ margin: '0', padding: '28px 20px', borderTop: '1px solid var(--line)', color: 'var(--muted)' }}>
            Nothing scripted yet. Check In script on rows in Offense, Defense or Special Teams.
          </p>
        )}
        {v.comp.blocks.map((b, bI) => (
          <div key={b.id ?? bI} className={`script-row ${b.uCls}`}>
            <div>
              <span className="unit-tag">{b.unitLabel}</span>
              <span
                className="mono"
                style={{ display: 'block', fontSize: '12px', color: 'var(--muted)', marginTop: '4px' }}
              >
                {b.clockWindow}
              </span>
            </div>
            <div>
              <span className="k">Reps</span>
              <span className="mono" style={{ fontSize: '24px', fontWeight: '700', color: 'var(--acc)' }}>
                {b.lockedReps}
              </span>
            </div>
            <div>
              <span className="k">Situation</span>
              <strong>{b.situation}</strong>
              <span style={{ display: 'block', fontSize: '12px', color: 'var(--muted)' }}>{b.tagLine}</span>
            </div>
            <div>
              <span className="k">Scout look · card line</span>
              {b.oppDesc}
            </div>
            <div>
              <span className="k">Our call / adjustment</span>
              {b.call}
            </div>
            <div>
              <span className="k">Player cue</span>
              {b.cue}
            </div>
            <div className="no-print">
              <span className="k">Did it stick?</span>
              <div className="seg tight" role="group" aria-label="Did it stick">
                {b.stickOpts.map((s, sI) => (
                  <button key={s.id ?? sI} type="button" className={s.cls} aria-pressed={s.pressed} onClick={s.pick}>
                    {s.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            gap: '8px',
            alignItems: 'baseline',
          }}
        >
          <h3 className="disp" style={{ margin: '0', fontSize: '22px', fontWeight: '800', textTransform: 'uppercase' }}>
            Scout Team &amp; Sideline Cards
          </h3>
          <span className="no-print" style={{ fontSize: '13px', color: 'var(--muted)' }}>
            One card per active block, ready to print
          </span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '14px' }}>
          {v.comp.blocks.map((b, bI) => (
            <div key={b.id ?? bI} className={`scard ${b.uCls}`}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px' }}>
                <span className="unit-tag">{b.unitLabel}</span>
                <span className="mono" style={{ fontSize: '12px', color: 'var(--muted)' }}>
                  {b.lockedReps} reps · {b.clockShort}
                </span>
              </div>
              <strong className="disp" style={{ fontSize: '22px', lineHeight: '1.1' }}>
                {b.situation}
              </strong>
              <div>
                <span className="k">Scout look</span>
                {b.oppDesc}
              </div>
              <div>
                <span className="k">Our call</span>
                {b.call}
              </div>
              <div style={{ padding: '10px 12px', borderRadius: '9px', background: 'var(--field)', fontWeight: '600' }}>
                {b.cue}
              </div>
              <span style={{ fontSize: '12px', color: 'var(--muted)' }}>{b.tagLine}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="card no-print" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <div>
          <h3 className="disp" style={{ margin: '0', fontSize: '20px', fontWeight: '800', textTransform: 'uppercase' }}>
            Print, export &amp; backup
          </h3>
          <p style={{ margin: '2px 0 0', fontSize: '13px', color: 'var(--muted)' }}>
            CSV holds the script for this profile. The JSON backup holds every profile, column and setting. Your work
            also saves in this browser automatically.
          </p>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
          <button type="button" className="btn primary" onClick={v.printScript}>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M7 9V3h10v6M7 17H5a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2M7 14h10v7H7z" />
            </svg>
            Print script &amp; scout cards
          </button>
          <button type="button" className="btn" onClick={v.exportCSV}>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
            </svg>
            Export CSV
          </button>
          <button type="button" className="btn" onClick={v.exportJSON}>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
            </svg>
            JSON backup
          </button>
          <label className="btn file-btn">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 20V9M7 13l5-5 5 5M5 4h14" />
            </svg>
            Import JSON file
            <input
              type="file"
              accept=".json,application/json"
              onChange={v.importFile}
              aria-label="Import JSON backup file"
            />
          </label>
          <button type="button" className="btn" onClick={v.resetSample}>
            Reset to sample data
          </button>
        </div>
        {v.hasExport && (
          <label className="fld">
            <span>{v.exportLabel}: copy this if the download was blocked</span>
            <textarea readOnly={true} value={v.exportText ?? ''} />
          </label>
        )}
        <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-end', flexWrap: 'wrap' }}>
          <label className="fld" style={{ flex: '1 1 320px' }}>
            <span>Or paste a JSON backup</span>
            <textarea
              value={v.importText ?? ''}
              onChange={v.setImportText}
              placeholder="Paste a full backup or a single profile here"
              style={{ minHeight: '64px' }}
            />
          </label>
          <button type="button" className="btn" onClick={v.importPasted}>
            Import pasted JSON
          </button>
        </div>
      </div>
    </section>
  );
}
