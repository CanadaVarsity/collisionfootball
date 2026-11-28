/** Masthead: ruleset toggle, theme toggle and opponent profiles. */
export default function Header({ v }) {
  return (
    <header className="no-print" style={{ background: 'var(--panel)', borderBottom: '1px solid var(--line)' }}>
      <div
        className="wrap"
        style={{
          paddingTop: '22px',
          paddingBottom: '14px',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '16px',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', minWidth: '0' }}>
          <span className="eyebrow">Tendency-to-Practice Compiler · HS · College · Pro</span>
          <h1
            className="disp"
            style={{
              margin: '0',
              fontSize: '44px',
              lineHeight: '1',
              fontWeight: '800',
              letterSpacing: '.01em',
              textTransform: 'uppercase',
            }}
          >
            Collision Football
          </h1>
          <p className="disp" style={{ margin: '4px 0 0', fontSize: '20px', fontWeight: '600', color: 'var(--gold)' }}>
            Their tendencies. Your leaks. Tomorrow's script.
          </p>
          <p style={{ margin: '2px 0 0', fontSize: '14px', color: 'var(--muted)' }}>{v.rulesSubtitle}</p>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
          <div className="seg" role="group" aria-label="Ruleset for this profile">
            {v.rulesets.map((o, oI) => (
              <button key={o.id ?? oI} type="button" className={o.cls} aria-pressed={o.pressed} onClick={o.pick}>
                {o.label}
              </button>
            ))}
          </div>
          <button type="button" className="btn" onClick={v.toggleTheme}>
            {v.themeLabel}
          </button>
        </div>
      </div>
      <div
        className="wrap"
        style={{ paddingBottom: '18px', display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}
      >
        <span className="eyebrow" style={{ marginRight: '2px' }}>
          Opponent profiles
        </span>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {v.profiles.map((p, pI) => (
            <button key={p.id ?? pI} type="button" className={p.cls} aria-pressed={p.pressed} onClick={p.pick}>
              {p.name}
            </button>
          ))}
        </div>
        <label className="fld" style={{ flex: '1 1 220px', maxWidth: '320px' }}>
          <span className="sr">Active profile name</span>
          <input value={v.profileName ?? ''} onChange={v.renameProfile} placeholder="Opponent · Week" />
        </label>
        <button type="button" className="btn sm" onClick={v.newProfile}>
          + New profile
        </button>
        <button type="button" className="btn sm" onClick={v.dupProfile}>
          Duplicate
        </button>
        <button type="button" className="btn sm danger" onClick={v.deleteProfile} disabled={!!v.cantDelete}>
          {v.deleteLabel}
        </button>
      </div>
    </header>
  );
}
