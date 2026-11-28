/** Expandable play-data detail fields for one collision row. */
export default function PlayDataDetail({ r }) {
  return (
    <details className="pd">
      <summary>
        <svg
          className="chev"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M9 6l6 6-6 6" />
        </svg>
        <span
          style={{
            fontSize: '13px',
            fontWeight: '800',
            letterSpacing: '.08em',
            textTransform: 'uppercase',
            color: 'var(--acc)',
          }}
        >
          Play-data detail
        </span>
        <span className="chip">{r.pdCount}</span>
        <span style={{ fontSize: '13px', color: 'var(--muted)' }}>Hash, field position, score, looks, results</span>
      </summary>
      <div className="pd-body">
        <div>
          <span className="pd-h">Situation detail</span>
          <div className="pd-grid">
            <label className="fld">
              <span>Field position</span>
              <select value={r.fpos ?? ''} onChange={r.on.fpos}>
                <option value="">Any</option>
                <option value="backed">Backed up (own 1–10)</option>
                <option value="own">Own territory</option>
                <option value="mid">Midfield</option>
                <option value="plus">Plus territory</option>
                <option value="rz">Red zone</option>
                <option value="gl">Goal line</option>
              </select>
            </label>
            <label className="fld">
              <span>Hash</span>
              <select value={r.hash ?? ''} onChange={r.on.hash}>
                <option value="">Any</option>
                <option value="L">Left hash</option>
                <option value="M">Middle</option>
                <option value="R">Right hash</option>
              </select>
            </label>
            <label className="fld">
              <span>Quarter</span>
              <select value={r.qtr ?? ''} onChange={r.on.qtr}>
                <option value="">Any</option>
                <option value="q1">1st</option>
                <option value="q2">2nd</option>
                <option value="q3">3rd</option>
                <option value="q4">4th</option>
                <option value="ot">OT</option>
              </select>
            </label>
            <label className="fld">
              <span>Score state</span>
              <select value={r.scoreSt ?? ''} onChange={r.on.scoreSt}>
                <option value="">Any</option>
                <option value="up9">Leading by 9+</option>
                <option value="up1">Leading by 1–8</option>
                <option value="tied">Tied</option>
                <option value="dn1">Trailing by 1–8</option>
                <option value="dn9">Trailing by 9+</option>
              </select>
            </label>
            <label className="fld">
              <span>Drive context</span>
              <select value={r.drive ?? ''} onChange={r.on.drive}>
                <option value="">Any</option>
                <option value="open">Opening script</option>
                <option value="sudden">Sudden change</option>
                <option value="postbig">After explosive play</option>
                <option value="fourmin">4-min / clock-kill</option>
                <option value="normal">Normal drive</option>
              </select>
            </label>
          </div>
        </div>
        {r.showOD && (
          <>
            <div>
              <span className="pd-h">{r.offLookLabel}</span>
              <div className="pd-grid">
                <label className="fld">
                  <span>Formation</span>
                  <input value={r.form ?? ''} onChange={r.on.form} placeholder="e.g., Trips Rt, unbalanced" />
                </label>
                <label className="fld">
                  <span>Backfield / QB</span>
                  <select value={r.back ?? ''} onChange={r.on.back}>
                    <option value="">Any</option>
                    <option value="uc">Under center</option>
                    <option value="gun">Shotgun</option>
                    <option value="pistol">Pistol</option>
                    <option value="empty">Empty</option>
                  </select>
                </label>
                <label className="fld">
                  <span>Play type</span>
                  <select value={r.ptype ?? ''} onChange={r.on.ptype}>
                    <option value="">Any</option>
                    <option value="run">Run</option>
                    <option value="pass">Dropback pass</option>
                    <option value="pa">Play-action</option>
                    <option value="rpo">RPO</option>
                    <option value="screen">Screen</option>
                    <option value="draw">Draw</option>
                    <option value="option">Option</option>
                    <option value="trick">Trick play</option>
                  </select>
                </label>
                <label className="fld">
                  <span>Run / pass concept</span>
                  <input value={r.concept ?? ''} onChange={r.on.concept} placeholder="e.g., Outside zone, Flood" />
                </label>
                <label className="fld">
                  <span>Motion / shift</span>
                  <select value={r.motion ?? ''} onChange={r.on.motion}>
                    <option value="">Any</option>
                    <option value="none">None</option>
                    <option value="motion">Motion</option>
                    <option value="shift">Shift</option>
                    <option value="both">Shift + motion</option>
                  </select>
                </label>
                <label className="fld">
                  <span>Tempo</span>
                  <select value={r.tempo ?? ''} onChange={r.on.tempo}>
                    <option value="">Any</option>
                    <option value="huddle">Huddle</option>
                    <option value="nohuddle">No-huddle</option>
                    <option value="hurry">Hurry-up</option>
                  </select>
                </label>
                <label className="fld">
                  <span># in pass pro</span>
                  <input className="num" type="number" min="0" value={r.protect ?? ''} onChange={r.on.protect} />
                </label>
              </div>
            </div>
            <div>
              <span className="pd-h">{r.defLookLabel}</span>
              <div className="pd-grid">
                <label className="fld">
                  <span>Front</span>
                  <input value={r.front ?? ''} onChange={r.on.front} placeholder="e.g., Under, Odd, Nickel" />
                </label>
                <label className="fld">
                  <span>Coverage</span>
                  <input value={r.cov ?? ''} onChange={r.on.cov} placeholder="e.g., Quarters, Cover 3" />
                </label>
                <label className="fld">
                  <span>Middle of field</span>
                  <select value={r.mof ?? ''} onChange={r.on.mof}>
                    <option value="">Any</option>
                    <option value="open">Open (2-high)</option>
                    <option value="closed">Closed (1-high)</option>
                    <option value="zero">Zero</option>
                  </select>
                </label>
                <label className="fld">
                  <span>Box count</span>
                  <input className="num" type="number" min="0" value={r.box ?? ''} onChange={r.on.box} />
                </label>
                <label className="fld">
                  <span># rushers</span>
                  <input className="num" type="number" min="0" value={r.rush ?? ''} onChange={r.on.rush} />
                </label>
                <label className="fld">
                  <span>Pressure type</span>
                  <select value={r.pressure ?? ''} onChange={r.on.pressure}>
                    <option value="">Any</option>
                    <option value="four">4-man rush</option>
                    <option value="three">3-man / spy</option>
                    <option value="blitz">Blitz</option>
                    <option value="sim">Sim pressure</option>
                    <option value="stunt">Stunt / twist</option>
                    <option value="drop8">Drop 8</option>
                  </select>
                </label>
                <label className="fld">
                  <span>Press vs off</span>
                  <select value={r.press ?? ''} onChange={r.on.press}>
                    <option value="">Any</option>
                    <option value="press">Press</option>
                    <option value="off">Off</option>
                    <option value="mixed">Mixed</option>
                  </select>
                </label>
              </div>
            </div>
          </>
        )}
        {r.showST && (
          <div>
            <span className="pd-h">Special teams detail</span>
            <div className="pd-grid">
              <label className="fld">
                <span>ST play type</span>
                <select value={r.stType ?? ''} onChange={r.on.stType}>
                  <option value="">Any</option>
                  <option value="ko">Kickoff</option>
                  <option value="kor">Kickoff return</option>
                  <option value="punt">Punt</option>
                  <option value="pr">Punt return</option>
                  <option value="fg">FG / PAT</option>
                  <option value="fgb">FG / PAT block</option>
                </select>
              </label>
              <label className="fld">
                <span>Kick / punt type</span>
                <select value={r.kick ?? ''} onChange={r.on.kick}>
                  <option value="">Any</option>
                  <option value="deep">Deep</option>
                  <option value="squib">Squib</option>
                  <option value="onside">Onside</option>
                  <option value="sky">Sky / pooch</option>
                  <option value="rugby">Rugby punt</option>
                  <option value="standard">Standard punt</option>
                  <option value="directional">Directional</option>
                </select>
              </label>
              <label className="fld">
                <span>Hang time (s)</span>
                <input className="num" type="number" min="0" step="0.01" value={r.hang ?? ''} onChange={r.on.hang} />
              </label>
              <label className="fld">
                <span>Get-off (s)</span>
                <input
                  className="num"
                  type="number"
                  min="0"
                  step="0.01"
                  value={r.getoff ?? ''}
                  onChange={r.on.getoff}
                />
              </label>
              <label className="fld">
                <span>Snap time (s)</span>
                <input className="num" type="number" min="0" step="0.01" value={r.snapT ?? ''} onChange={r.on.snapT} />
              </label>
              <label className="fld">
                <span>Return / landing side</span>
                <select value={r.retDir ?? ''} onChange={r.on.retDir}>
                  <option value="">Any</option>
                  <option value="L">Left</option>
                  <option value="M">Middle</option>
                  <option value="R">Right</option>
                </select>
              </label>
            </div>
          </div>
        )}
        <div>
          <span className="pd-h">Results in this situation</span>
          <div className="pd-grid">
            <label className="fld">
              <span>Avg yards / play</span>
              <input className="num" type="number" step="0.1" value={r.avgYds ?? ''} onChange={r.on.avgYds} />
            </label>
            <label className="fld">
              <span>Success rate %</span>
              <input className="num" type="number" min="0" max="100" value={r.succ ?? ''} onChange={r.on.succ} />
            </label>
            <label className="fld">
              <span>Explosive plays</span>
              <input className="num" type="number" min="0" value={r.expl ?? ''} onChange={r.on.expl} />
            </label>
            <label className="fld">
              <span>Missed tackles</span>
              <input className="num" type="number" min="0" value={r.mt ?? ''} onChange={r.on.mt} />
            </label>
          </div>
        </div>
      </div>
    </details>
  );
}
