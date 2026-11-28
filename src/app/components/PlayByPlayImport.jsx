/** Play-by-play CSV import wizard. */
export default function PlayByPlayImport({ v }) {
  return (
    <section className="u-compiler" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <datalist id="pbp-cols">
        {v.imp.headerList.map((h, hI) => (
          <option key={h.id ?? hI} value={h.name} />
        ))}
      </datalist>
      <div className="card" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
            <span className="pill">Import · Play-by-play CSV</span>
            <h2 className="disp" style={{ margin: '0', fontSize: '26px', fontWeight: '700', lineHeight: '1.1' }}>
              Turn play-by-play into collision rows
            </h2>
          </div>
          <p style={{ margin: '0', color: 'var(--muted)', fontSize: '14px' }}>
            Load a CSV with one row per play, exported from your film or stats platform or your own breakdown sheet.
            Import it once as opponent film to fill the tendency side, then once as your self-scout to fill the leak
            side. Rows with the same situation pair up automatically.
          </p>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
          <label className="btn primary file-btn">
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
            Choose CSV file
            <input
              type="file"
              accept=".csv,.tsv,.txt,text/csv"
              onChange={v.imp.chooseFile}
              aria-label="Choose play-by-play CSV file"
            />
          </label>
          <button type="button" className="btn" onClick={v.imp.loadSample}>
            Load sample play-by-play
          </button>
          <button type="button" className="btn" onClick={v.imp.template}>
            Download CSV template
          </button>
          {v.imp.loaded && (
            <button type="button" className="btn danger" onClick={v.imp.clear}>
              Clear file
            </button>
          )}
          <span className="chip">{v.imp.status}</span>
        </div>
        {v.imp.notLoaded && (
          <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-end', flexWrap: 'wrap' }}>
            <label className="fld" style={{ flex: '1 1 360px' }}>
              <span>Or paste CSV text</span>
              <textarea
                value={v.imp.paste ?? ''}
                onChange={v.imp.setPaste}
                placeholder="Down,Dist,Yard Ln,Play Type,Coverage,Gain…"
                style={{ minHeight: '72px' }}
              />
            </label>
            <button type="button" className="btn" onClick={v.imp.usePaste}>
              Use pasted CSV
            </button>
          </div>
        )}
      </div>
      {v.imp.loaded && (
        <>
          <div className="card" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <h3
              className="disp"
              style={{ margin: '0', fontSize: '20px', fontWeight: '800', textTransform: 'uppercase' }}
            >
              1 · What is this file?
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              <div className="seg" role="group" aria-label="File source">
                {v.imp.modeOpts.map((o, oI) => (
                  <button key={o.id ?? oI} type="button" className={o.cls} aria-pressed={o.pressed} onClick={o.pick}>
                    {o.label}
                  </button>
                ))}
              </div>
              <div className="seg" role="group" aria-label="Unit">
                {v.imp.unitOpts.map((o, oI) => (
                  <button key={o.id ?? oI} type="button" className={o.cls} aria-pressed={o.pressed} onClick={o.pick}>
                    {o.label}
                  </button>
                ))}
              </div>
            </div>
            <p style={{ margin: '0', fontSize: '14px', color: 'var(--muted)' }}>{v.imp.hint}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'flex-end' }}>
              <label className="fld" style={{ flex: '1 1 200px', maxWidth: '280px' }}>
                <span>Only plays where column</span>
                <input
                  list="pbp-cols"
                  value={v.imp.filterCol ?? ''}
                  onChange={v.imp.setFilterCol}
                  placeholder="e.g., Off Team"
                />
              </label>
              <label className="fld" style={{ flex: '1 1 160px', maxWidth: '220px' }}>
                <span>equals</span>
                <input value={v.imp.filterVal ?? ''} onChange={v.imp.setFilterVal} placeholder="e.g., OPP" />
              </label>
              <span className="chip" style={{ minHeight: '42px' }}>
                {v.imp.filterSummary}
              </span>
            </div>
          </div>
          <div className="card" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div>
              <h3
                className="disp"
                style={{ margin: '0', fontSize: '20px', fontWeight: '800', textTransform: 'uppercase' }}
              >
                2 · Match columns
              </h3>
              <p style={{ margin: '4px 0 0', fontSize: '13px', color: 'var(--muted)' }}>
                Columns were matched by name where possible. Type or pick a header from your file to change a match, and
                leave a field blank to skip it.
              </p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '12px' }}>
              {v.imp.targets.map((t, tI) => (
                <div key={t.id ?? tI} style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', alignItems: 'center' }}>
                    <label
                      htmlFor={t.id}
                      style={{
                        fontSize: '11px',
                        fontWeight: '700',
                        letterSpacing: '.07em',
                        textTransform: 'uppercase',
                        color: 'var(--muted)',
                      }}
                    >
                      {t.label}
                    </label>
                    <span className={t.cls} style={{ padding: '2px 8px' }}>
                      {t.status}
                    </span>
                  </div>
                  <input
                    id={t.id}
                    list="pbp-cols"
                    value={t.value ?? ''}
                    onChange={t.on}
                    placeholder="Column in your file"
                    style={{
                      font: 'inherit',
                      fontSize: '14px',
                      color: 'var(--text)',
                      background: 'var(--field)',
                      border: '1px solid var(--line)',
                      borderRadius: '9px',
                      padding: '9px 11px',
                      minHeight: '42px',
                      width: '100%',
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
          <div className="card" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <h3
              className="disp"
              style={{ margin: '0', fontSize: '20px', fontWeight: '800', textTransform: 'uppercase' }}
            >
              3 · Build situations
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
              <span className="k" style={{ margin: '0 8px 0 0' }}>
                Group by down &amp; distance, plus
              </span>
              {v.imp.gbOpts.map((o, oI) => (
                <button
                  key={o.id ?? oI}
                  type="button"
                  className={o.cls}
                  aria-pressed={o.pressed}
                  onClick={o.pick}
                  style={{ minHeight: '36px', fontSize: '13px' }}
                >
                  {o.label}
                </button>
              ))}
              <label className="fld" style={{ width: '150px', marginLeft: 'auto' }}>
                <span>Min plays per row</span>
                <input className="num" type="number" min="1" value={v.imp.minPlays ?? ''} onChange={v.imp.setMin} />
              </label>
            </div>
            {v.imp.isOpp && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'flex-end' }}>
                <label className="fld" style={{ flex: '1 1 240px', maxWidth: '340px' }}>
                  <span>Tendency to measure (column)</span>
                  <input
                    list="pbp-cols"
                    value={v.imp.tendCol ?? ''}
                    onChange={v.imp.setTend}
                    placeholder="e.g., Coverage"
                  />
                </label>
                <p style={{ margin: '0', flex: '1 1 300px', fontSize: '13px', color: 'var(--muted)' }}>
                  For each situation, the most common value in this column becomes the tendency. Its count and the
                  situation's play count become Opp hits and Opp snaps.
                </p>
              </div>
            )}
            {v.imp.isSelf && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {v.imp.showLeakSeg && (
                  <div className="seg" role="group" aria-label="Leak rule" style={{ alignSelf: 'flex-start' }}>
                    {v.imp.leakOpts.map((o, oI) => (
                      <button
                        key={o.id ?? oI}
                        type="button"
                        className={o.cls}
                        aria-pressed={o.pressed}
                        onClick={o.pick}
                      >
                        {o.label}
                      </button>
                    ))}
                  </div>
                )}
                {v.imp.isSuccRule && (
                  <p style={{ margin: '0', fontSize: '13px', color: 'var(--muted)' }}>
                    {v.imp.succText} If your file has a Success column, that is used instead.
                  </p>
                )}
                {v.imp.isColRule && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'flex-end' }}>
                    <label className="fld" style={{ flex: '1 1 220px', maxWidth: '300px' }}>
                      <span>Leak column</span>
                      <input
                        list="pbp-cols"
                        value={v.imp.leakCol ?? ''}
                        onChange={v.imp.setLeakCol}
                        placeholder="e.g., Missed Tackles"
                      />
                    </label>
                    <label className="fld" style={{ flex: '1 1 180px', maxWidth: '240px' }}>
                      <span>Value contains (optional)</span>
                      <input value={v.imp.leakVal ?? ''} onChange={v.imp.setLeakVal} placeholder="e.g., Sack" />
                    </label>
                    <p style={{ margin: '0', flex: '1 1 260px', fontSize: '13px', color: 'var(--muted)' }}>
                      Leave the value blank to count any non-zero, non-empty entry as a leak.
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
          <div className="card" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '10px',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <h3
                className="disp"
                style={{ margin: '0', fontSize: '20px', fontWeight: '800', textTransform: 'uppercase' }}
              >
                4 · Preview &amp; import
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {v.imp.stats.map((s, sI) => (
                  <span key={s.id ?? sI} className="chip">
                    {s.label}:{' '}
                    <strong className="mono" style={{ color: 'var(--text)' }}>
                      {s.value}
                    </strong>
                  </span>
                ))}
              </div>
            </div>
            {v.imp.hasWarnings && (
              <div
                style={{
                  border: '1.5px solid var(--warn)',
                  borderRadius: '12px',
                  padding: '12px 14px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px',
                }}
              >
                {v.imp.warnings.map((w, wI) => (
                  <span key={w.id ?? wI} style={{ fontSize: '14px', color: 'var(--warn)' }}>
                    {w.text}
                  </span>
                ))}
              </div>
            )}
            {v.imp.preview.map((p, pI) => (
              <div
                key={p.id ?? pI}
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'minmax(0, 1.3fr) minmax(0, 1.4fr) auto',
                  gap: '8px 16px',
                  alignItems: 'center',
                  padding: '12px 14px',
                  border: '1px solid var(--line)',
                  borderRadius: '12px',
                  background: 'var(--field)',
                }}
              >
                <div style={{ minWidth: '0' }}>
                  <strong style={{ display: 'block', fontSize: '15px' }}>{p.label}</strong>
                  <span style={{ fontSize: '13px', color: 'var(--muted)' }}>{p.plays}</span>
                </div>
                <div style={{ minWidth: '0' }}>
                  <span style={{ display: 'block', fontSize: '14px' }}>{p.desc}</span>
                  <span className="mono" style={{ fontSize: '13px', color: 'var(--muted)' }}>
                    {p.rate}
                  </span>
                  {p.hasDetail && (
                    <span style={{ display: 'block', fontSize: '12px', color: 'var(--muted)' }}>{p.detail}</span>
                  )}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', alignItems: 'flex-end' }}>
                  <span className={p.statusCls}>{p.status}</span>
                  <span className={p.sampleCls}>{p.sampleText}</span>
                </div>
              </div>
            ))}
            {v.imp.hasPreview && (
              <p style={{ margin: '0', fontSize: '13px', color: 'var(--muted)' }}>{v.imp.moreText}</p>
            )}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center' }}>
              <button type="button" className="btn primary" onClick={v.imp.doImport} disabled={!!v.imp.notReady}>
                {v.imp.importLabel}
              </button>
              <span style={{ fontSize: '13px', color: 'var(--muted)', flex: '1 1 300px' }}>
                {v.imp.nextHint} Your edits to calls, cues and tags are kept. Imported counts and results overwrite
                earlier imports.
              </span>
            </div>
          </div>
        </>
      )}
    </section>
  );
}
