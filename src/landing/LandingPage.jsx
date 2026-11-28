/** collisionfootball.com marketing landing page. */
export default function LandingPage() {
  return (
    <div
      style={{
        background: '#0a1120',
        color: '#e8eef8',
        fontFamily: "'Barlow', system-ui, sans-serif",
        fontSize: '17px',
        lineHeight: '1.55',
        minHeight: '100vh',
      }}
    >
      <header className="lp-nav" style={{ borderBottom: '1px solid #1d2a42' }}>
        <div
          style={{
            maxWidth: '1200px',
            margin: '0 auto',
            padding: '16px 24px',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '12px 28px',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <a
            href="#top"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              textDecoration: 'none',
              color: '#e8eef8',
            }}
          >
            <svg width="34" height="34" viewBox="0 0 34 34" fill="none" aria-hidden="true">
              <circle cx="12" cy="17" r="9" stroke="#34d399" strokeWidth="2.5" />
              <circle cx="22" cy="17" r="9" stroke="#60a5fa" strokeWidth="2.5" />
              <path d="M17 9.6a9 9 0 0 1 0 14.8a9 9 0 0 1 0-14.8z" fill="#fbbf24" />
            </svg>
            <span
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontWeight: '800',
                fontSize: '24px',
                letterSpacing: '.02em',
                textTransform: 'uppercase',
              }}
            >
              Collision Football
            </span>
          </a>
          <nav aria-label="Main" style={{ display: 'flex', flexWrap: 'wrap', gap: '4px 22px', alignItems: 'center' }}>
            <a className="lnk" href="#how">
              How it works
            </a>
            <a className="lnk" href="#features">
              Features
            </a>
            <a className="lnk" href="#editions">
              Editions
            </a>
            <a className="lnk" href="#faq">
              FAQ
            </a>
            <a className="lp-btn gold" href="./app/" style={{ minHeight: '44px', fontSize: '15px' }}>
              Try the demo
            </a>
          </nav>
        </div>
      </header>
      <section
        id="top"
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '88px 24px 72px',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '56px',
          alignItems: 'center',
        }}
      >
        <div style={{ flex: '1 1 480px', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <span
            style={{
              fontSize: '13px',
              fontWeight: '700',
              letterSpacing: '.14em',
              textTransform: 'uppercase',
              color: '#a3b3ca',
            }}
          >
            Tendency-to-practice compiler · HS · College · Pro
          </span>
          <h1
            className="lp-hero"
            style={{
              margin: '0',
              fontFamily: "'Barlow Condensed', sans-serif",
              fontWeight: '800',
              fontSize: '76px',
              lineHeight: '.95',
              textTransform: 'uppercase',
              letterSpacing: '.005em',
            }}
          >
            Their tendencies.
            <br />
            <span style={{ color: '#a3b3ca' }}>Your leaks.</span>
            <br />
            <span style={{ color: '#fbbf24' }}>Tomorrow's script.</span>
          </h1>
          <p style={{ margin: '0', fontSize: '20px', color: '#c3cfdf', maxWidth: '560px' }}>
            Collision Football finds the spots where an opponent's habits hit your unit's weak points, keeps
            small-sample film from fooling you, and builds a practice script that fits the clock.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
            <a className="lp-btn gold" href="./app/">
              Try the free demo
            </a>
            <a className="lp-btn" href="#how">
              See how it works
            </a>
          </div>
          <p style={{ margin: '0', fontSize: '14px', color: '#a3b3ca' }}>
            Runs in your browser. No login. Your data stays on your machine.
          </p>
        </div>
        <div
          style={{
            flex: '1 1 440px',
            minWidth: '0',
            background: '#111a2c',
            border: '1px solid #26354f',
            borderRadius: '18px',
            padding: '22px',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            boxShadow: '0 30px 80px rgba(0, 0, 0, .35)',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '12px',
              flexWrap: 'wrap',
            }}
          >
            <span
              style={{
                fontSize: '12px',
                fontWeight: '800',
                letterSpacing: '.12em',
                textTransform: 'uppercase',
                color: '#34d399',
              }}
            >
              Offense · sample collision
            </span>
            <span
              style={{
                fontSize: '12px',
                fontWeight: '700',
                color: '#4ade80',
                border: '1px solid #4ade80',
                borderRadius: '999px',
                padding: '4px 10px',
              }}
            >
              Reliable · n=18
            </span>
          </div>
          <div
            style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontWeight: '700',
              fontSize: '30px',
              lineHeight: '1.1',
            }}
          >
            2nd &amp; 7+ · Open field
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div style={{ background: '#0c1525', border: '1px solid #26354f', borderRadius: '12px', padding: '14px' }}>
              <div
                style={{
                  fontSize: '11px',
                  fontWeight: '800',
                  letterSpacing: '.1em',
                  textTransform: 'uppercase',
                  color: '#a3b3ca',
                }}
              >
                Their tendency
              </div>
              <div style={{ fontWeight: '600', marginTop: '4px' }}>Boundary nickel blitz</div>
              <div
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontWeight: '700',
                  fontSize: '26px',
                  marginTop: '6px',
                }}
              >
                73.1%
              </div>
              <div style={{ fontSize: '13px', color: '#a3b3ca' }}>19 of 26 snaps</div>
            </div>
            <div style={{ background: '#0c1525', border: '1px solid #26354f', borderRadius: '12px', padding: '14px' }}>
              <div
                style={{
                  fontSize: '11px',
                  fontWeight: '800',
                  letterSpacing: '.1em',
                  textTransform: 'uppercase',
                  color: '#a3b3ca',
                }}
              >
                Our leak
              </div>
              <div style={{ fontWeight: '600', marginTop: '4px' }}>Free rusher / hot miss</div>
              <div
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontWeight: '700',
                  fontSize: '26px',
                  marginTop: '6px',
                }}
              >
                38.9%
              </div>
              <div style={{ fontSize: '13px', color: '#a3b3ca' }}>7 of 18 snaps</div>
            </div>
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              gap: '12px',
              padding: '14px 0',
              borderTop: '1px solid #26354f',
              borderBottom: '1px solid #26354f',
            }}
          >
            <div>
              <div
                style={{
                  fontSize: '11px',
                  fontWeight: '800',
                  letterSpacing: '.1em',
                  textTransform: 'uppercase',
                  color: '#a3b3ca',
                }}
              >
                Call
              </div>
              <div style={{ fontWeight: '600' }}>Tempo Whip / Snag + half-slide boundary</div>
            </div>
            <div style={{ textAlign: 'right', flex: 'none' }}>
              <div
                style={{
                  fontSize: '11px',
                  fontWeight: '800',
                  letterSpacing: '.1em',
                  textTransform: 'uppercase',
                  color: '#a3b3ca',
                }}
              >
                Raw collision
              </div>
              <div
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontWeight: '700',
                  fontSize: '34px',
                  lineHeight: '1',
                  color: '#fbbf24',
                }}
              >
                28.4
              </div>
            </div>
          </div>
          <div style={{ background: '#18243b', borderRadius: '10px', padding: '12px 14px', fontWeight: '600' }}>
            QB/OL: "ID boundary nickel. Hot to Whip if he walks down."
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', fontSize: '13px', color: '#a3b3ca' }}>
            <span style={{ border: '1px solid #26354f', borderRadius: '999px', padding: '4px 10px' }}>
              Opp Tendency
            </span>
            <span style={{ border: '1px solid #26354f', borderRadius: '999px', padding: '4px 10px' }}>
              Execution / Cue
            </span>
            <span style={{ border: '1px solid #26354f', borderRadius: '999px', padding: '4px 10px' }}>
              11 words of 12
            </span>
            <span style={{ border: '1px solid #26354f', borderRadius: '999px', padding: '4px 10px' }}>
              6 of 20 reps
            </span>
          </div>
        </div>
      </section>
      <section style={{ borderTop: '1px solid #1d2a42', borderBottom: '1px solid #1d2a42', background: '#0d1526' }}>
        <div
          style={{
            maxWidth: '1200px',
            margin: '0 auto',
            padding: '72px 24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '36px',
          }}
        >
          <div style={{ maxWidth: '720px' }}>
            <span
              style={{
                fontSize: '13px',
                fontWeight: '700',
                letterSpacing: '.14em',
                textTransform: 'uppercase',
                color: '#fbbf24',
              }}
            >
              The problem
            </span>
            <h2
              style={{
                margin: '10px 0 0',
                fontFamily: "'Barlow Condensed', sans-serif",
                fontWeight: '800',
                fontSize: '48px',
                lineHeight: '1',
                textTransform: 'uppercase',
              }}
            >
              Three ways a good game plan dies on Tuesday
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
            <div
              style={{
                background: '#111a2c',
                border: '1px solid #26354f',
                borderRadius: '16px',
                padding: '26px',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
              }}
            >
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: '700', color: '#fb923c' }}>01</span>
              <h3
                style={{
                  margin: '0',
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontWeight: '700',
                  fontSize: '28px',
                  lineHeight: '1.1',
                }}
              >
                Script bloat
              </h3>
              <p style={{ margin: '0', color: '#c3cfdf' }}>
                Fifty plays in a twenty-minute period. Transitions get rushed and the last reps of the period, often the
                most important ones, never happen.
              </p>
            </div>
            <div
              style={{
                background: '#111a2c',
                border: '1px solid #26354f',
                borderRadius: '16px',
                padding: '26px',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
              }}
            >
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: '700', color: '#fb923c' }}>02</span>
              <h3
                style={{
                  margin: '0',
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontWeight: '700',
                  fontSize: '28px',
                  lineHeight: '1.1',
                }}
              >
                Small-sample panic
              </h3>
              <p style={{ margin: '0', color: '#c3cfdf' }}>
                Two of three on film looks like 67%. A whole week gets built around it while the pattern they ran
                nineteen times barely gets a rep.
              </p>
            </div>
            <div
              style={{
                background: '#111a2c',
                border: '1px solid #26354f',
                borderRadius: '16px',
                padding: '26px',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
              }}
            >
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: '700', color: '#fb923c' }}>03</span>
              <h3
                style={{
                  margin: '0',
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontWeight: '700',
                  fontSize: '28px',
                  lineHeight: '1.1',
                }}
              >
                Coaching points that don't survive full speed
              </h3>
              <p style={{ margin: '0', color: '#c3cfdf' }}>
                A paragraph in the meeting room is nothing at full speed. Players need one key and one action they can
                read in a second.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section
        id="how"
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '88px 24px',
          display: 'flex',
          flexDirection: 'column',
          gap: '40px',
        }}
      >
        <div style={{ maxWidth: '720px' }}>
          <span
            style={{
              fontSize: '13px',
              fontWeight: '700',
              letterSpacing: '.14em',
              textTransform: 'uppercase',
              color: '#fbbf24',
            }}
          >
            How it works
          </span>
          <h2
            style={{
              margin: '10px 0 0',
              fontFamily: "'Barlow Condensed', sans-serif",
              fontWeight: '800',
              fontSize: '48px',
              lineHeight: '1',
              textTransform: 'uppercase',
            }}
          >
            From film counts to a locked script in four steps
          </h2>
        </div>
        <ol
          style={{
            listStyle: 'none',
            margin: '0',
            padding: '0',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '20px',
          }}
        >
          <li
            style={{
              borderTop: '4px solid #34d399',
              paddingTop: '18px',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
            }}
          >
            <span
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontWeight: '800',
                fontSize: '20px',
                color: '#34d399',
              }}
            >
              Step 1 · Log
            </span>
            <strong style={{ fontSize: '20px' }}>Pair their tendency with your leak</strong>
            <span style={{ color: '#c3cfdf' }}>
              For each situation, enter what the opponent does and where your unit breaks down, with real hit and snap
              counts. Do it for offense, defense and special teams.
            </span>
          </li>
          <li
            style={{
              borderTop: '4px solid #60a5fa',
              paddingTop: '18px',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
            }}
          >
            <span
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontWeight: '800',
                fontSize: '20px',
                color: '#60a5fa',
              }}
            >
              Step 2 · Rank
            </span>
            <strong style={{ fontSize: '20px' }}>Score every collision</strong>
            <span style={{ color: '#c3cfdf' }}>
              Opponent % × your leak %, adjusted for sample size. The overlaps that will cost you most rise to the top,
              and flukes get flagged for a second look at the film.
            </span>
          </li>
          <li
            style={{
              borderTop: '4px solid #fbbf24',
              paddingTop: '18px',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
            }}
          >
            <span
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontWeight: '800',
                fontSize: '20px',
                color: '#fbbf24',
              }}
            >
              Step 3 · Lock
            </span>
            <strong style={{ fontSize: '20px' }}>Fit the script to the clock</strong>
            <span style={{ color: '#c3cfdf' }}>
              Enter period minutes and tempo. Reps are split by priority, and anything past your adjustment cap goes to
              a walkthrough / cut bin.
            </span>
          </li>
          <li
            style={{
              borderTop: '4px solid #fb923c',
              paddingTop: '18px',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
            }}
          >
            <span
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontWeight: '800',
                fontSize: '20px',
                color: '#fb923c',
              }}
            >
              Step 4 · Check
            </span>
            <strong style={{ fontSize: '20px' }}>Mark what stuck</strong>
            <span style={{ color: '#c3cfdf' }}>
              After practice, tag every item Clean, +1 Rep or Cut. Tomorrow's script starts from what actually worked.
            </span>
          </li>
        </ol>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '20px' }}>
          <div
            style={{
              background: '#111a2c',
              border: '1px solid #26354f',
              borderRadius: '16px',
              padding: '26px',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
            }}
          >
            <span
              style={{
                fontSize: '12px',
                fontWeight: '800',
                letterSpacing: '.12em',
                textTransform: 'uppercase',
                color: '#c084fc',
              }}
            >
              Why sample size matters
            </span>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'minmax(0, 1fr) auto auto',
                gap: '10px 18px',
                alignItems: 'baseline',
                fontSize: '15px',
              }}
            >
              <span
                style={{
                  fontSize: '12px',
                  color: '#a3b3ca',
                  fontWeight: '700',
                  textTransform: 'uppercase',
                  letterSpacing: '.08em',
                }}
              >
                Collision
              </span>
              <span
                style={{
                  fontSize: '12px',
                  color: '#a3b3ca',
                  fontWeight: '700',
                  textTransform: 'uppercase',
                  letterSpacing: '.08em',
                  textAlign: 'right',
                }}
              >
                Raw
              </span>
              <span
                style={{
                  fontSize: '12px',
                  color: '#a3b3ca',
                  fontWeight: '700',
                  textTransform: 'uppercase',
                  letterSpacing: '.08em',
                  textAlign: 'right',
                }}
              >
                Weighted
              </span>
              <span>
                Red zone press-man
                <br />
                <span style={{ color: '#fbbf24', fontSize: '13px' }}>7 of 9 vs. 4 of 9</span>
              </span>
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: '700', textAlign: 'right' }}>
                34.5 <span style={{ color: '#a3b3ca' }}>#1</span>
              </span>
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: '700', textAlign: 'right' }}>
                11.0 <span style={{ color: '#a3b3ca' }}>#2</span>
              </span>
              <span>
                Boundary nickel blitz
                <br />
                <span style={{ color: '#4ade80', fontSize: '13px' }}>19 of 26 vs. 7 of 18</span>
              </span>
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: '700', textAlign: 'right' }}>
                28.4 <span style={{ color: '#a3b3ca' }}>#2</span>
              </span>
              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontWeight: '700',
                  textAlign: 'right',
                  color: '#fbbf24',
                }}
              >
                13.0 <span style={{ color: '#a3b3ca' }}>#1</span>
              </span>
            </div>
            <p style={{ margin: '0', color: '#c3cfdf', fontSize: '15px' }}>
              On raw percentages, a nine-snap look beats a pattern they ran twenty-six times. Weighted by sample size at
              90% confidence, the proven pattern goes back on top, and the red-zone look gets flagged for a film check.
              Both scores stay on screen, so the staff can see why.
            </p>
          </div>
          <div
            style={{
              background: '#111a2c',
              border: '1px solid #26354f',
              borderRadius: '16px',
              padding: '26px',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
            }}
          >
            <span
              style={{
                fontSize: '12px',
                fontWeight: '800',
                letterSpacing: '.12em',
                textTransform: 'uppercase',
                color: '#fbbf24',
              }}
            >
              Why the clock wins
            </span>
            <div
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontWeight: '700',
                fontSize: '26px',
                lineHeight: '1.3',
              }}
            >
              12 min × 60 ÷ 35 s
              <br />
              <span style={{ color: '#fbbf24' }}>= 20 reps</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                <span style={{ flex: '0 0 70%', height: '12px', borderRadius: '999px', background: '#34d399' }} />
                <span style={{ fontSize: '14px', color: '#c3cfdf' }}>Collision #1 · 14 reps</span>
              </div>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                <span style={{ flex: '0 0 30%', height: '12px', borderRadius: '999px', background: '#60a5fa' }} />
                <span style={{ fontSize: '14px', color: '#c3cfdf' }}>Collision #2 · 6 reps</span>
              </div>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                <span
                  style={{ flex: '0 0 30%', height: '12px', borderRadius: '999px', border: '2px dashed #fb923c' }}
                />
                <span style={{ fontSize: '14px', color: '#c3cfdf' }}>Over the cap · parked to walkthrough</span>
              </div>
            </div>
            <p style={{ margin: '0', color: '#c3cfdf', fontSize: '15px' }}>
              The period holds what the clock holds. Reps are split by priority, and anything past your cap goes to the
              walkthrough bin instead of being crammed into the period.
            </p>
          </div>
        </div>
      </section>
      <section id="features" style={{ borderTop: '1px solid #1d2a42', background: '#0d1526' }}>
        <div
          style={{
            maxWidth: '1200px',
            margin: '0 auto',
            padding: '88px 24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '40px',
          }}
        >
          <div style={{ maxWidth: '720px' }}>
            <span
              style={{
                fontSize: '13px',
                fontWeight: '700',
                letterSpacing: '.14em',
                textTransform: 'uppercase',
                color: '#fbbf24',
              }}
            >
              What's inside
            </span>
            <h2
              style={{
                margin: '10px 0 0',
                fontFamily: "'Barlow Condensed', sans-serif",
                fontWeight: '800',
                fontSize: '48px',
                lineHeight: '1',
                textTransform: 'uppercase',
              }}
            >
              All three phases. One week. One script.
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '18px' }}>
            <div
              style={{
                border: '1px solid #26354f',
                borderRadius: '16px',
                padding: '24px',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
                background: '#111a2c',
              }}
            >
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#c084fc"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="9" />
                <circle cx="12" cy="12" r="4" />
                <path d="M12 3v3M12 18v3M3 12h3M18 12h3" />
              </svg>
              <h3 style={{ margin: '0', fontSize: '20px' }}>Blind-spot board</h3>
              <p style={{ margin: '0', color: '#c3cfdf', fontSize: '15px' }}>
                Tag rows by down &amp; distance, field zone / hash, personnel / tempo, game script and root cause. It
                shows when one cause, like Execution / Cue, is behind most of what's hurting you.
              </p>
            </div>
            <div
              style={{
                border: '1px solid #26354f',
                borderRadius: '16px',
                padding: '24px',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
                background: '#111a2c',
              }}
            >
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#2dd4bf"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="4" y="3" width="16" height="18" rx="2" />
                <path d="M8 8h8M8 12h8M8 16h5" />
              </svg>
              <h3 style={{ margin: '0', fontSize: '20px' }}>Situational call sheet</h3>
              <p style={{ margin: '0', color: '#c3cfdf', fontSize: '15px' }}>
                Counters for 3rd &amp; medium, red zone, backed up, 2-minute and 4th &amp; short, with your top-ranked
                calls and cues listed under each one.
              </p>
            </div>
            <div
              style={{
                border: '1px solid #26354f',
                borderRadius: '16px',
                padding: '24px',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
                background: '#111a2c',
              }}
            >
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#2dd4bf"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M3 12h4l3-8 4 16 3-8h4" />
              </svg>
              <h3 style={{ margin: '0', fontSize: '20px' }}>Workload guardrail</h3>
              <p style={{ margin: '0', color: '#c3cfdf', fontSize: '15px' }}>
                Check rep caps, throw and contact counts, sprint / HSR volume, ACWR and RPE against the reps you
                actually scripted. Turn it off if you don't track load.
              </p>
            </div>
            <div
              style={{
                border: '1px solid #26354f',
                borderRadius: '16px',
                padding: '24px',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
                background: '#111a2c',
              }}
            >
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#2dd4bf"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 5h16v14H4z" />
                <path d="M8 9l3 3-3 3M13 15h3" />
              </svg>
              <h3 style={{ margin: '0', fontSize: '20px' }}>Self-scout &amp; film ledger</h3>
              <p style={{ margin: '0', color: '#c3cfdf', fontSize: '15px' }}>
                Log opponent tendencies, self-scout tells and execution leaks with clip IDs. Mark each one Clean, +1 Rep
                or Cut after practice.
              </p>
            </div>
            <div
              style={{
                border: '1px solid #26354f',
                borderRadius: '16px',
                padding: '24px',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
                background: '#111a2c',
              }}
            >
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#fbbf24"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 6h16M4 12h16M4 18h10" />
                <circle cx="19" cy="18" r="2" />
              </svg>
              <h3 style={{ margin: '0', fontSize: '20px' }}>Opponent profiles &amp; custom columns</h3>
              <p style={{ margin: '0', color: '#c3cfdf', fontSize: '15px' }}>
                Save every opponent and switch between them in one click. Add your own columns for formation, clip ID or
                any metric your staff uses.
              </p>
            </div>
            <div
              style={{
                border: '1px solid #26354f',
                borderRadius: '16px',
                padding: '24px',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
                background: '#111a2c',
              }}
            >
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#fbbf24"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M7 9V3h10v6M7 17H5a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2M7 14h10v7H7z" />
              </svg>
              <h3 style={{ margin: '0', fontSize: '20px' }}>Scout cards, CSV &amp; backup</h3>
              <p style={{ margin: '0', color: '#c3cfdf', fontSize: '15px' }}>
                Print the script and the scout-team cards, export the script to CSV, or save a JSON backup to share with
                the whole staff.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section
        id="editions"
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '88px 24px',
          display: 'flex',
          flexDirection: 'column',
          gap: '40px',
        }}
      >
        <div style={{ maxWidth: '760px' }}>
          <span
            style={{
              fontSize: '13px',
              fontWeight: '700',
              letterSpacing: '.14em',
              textTransform: 'uppercase',
              color: '#fbbf24',
            }}
          >
            Editions
          </span>
          <h2
            style={{
              margin: '10px 0 0',
              fontFamily: "'Barlow Condensed', sans-serif",
              fontWeight: '800',
              fontSize: '48px',
              lineHeight: '1',
              textTransform: 'uppercase',
            }}
          >
            Set up for your level. Every guardrail adjustable.
          </h2>
          <p style={{ margin: '14px 0 0', color: '#c3cfdf' }}>
            Both rule sets are built in: 12-man Canadian and 11-man American. Each edition sets suggested defaults, and
            every module can be switched on or off.
          </p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
          <div
            style={{
              border: '1px solid #26354f',
              borderRadius: '18px',
              padding: '28px',
              display: 'flex',
              flexDirection: 'column',
              gap: '14px',
              background: '#111a2c',
            }}
          >
            <h3
              style={{
                margin: '0',
                fontFamily: "'Barlow Condensed', sans-serif",
                fontWeight: '800',
                fontSize: '30px',
                textTransform: 'uppercase',
              }}
            >
              High School
            </h3>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: '700', fontSize: '28px' }}>
              [YOUR PRICE]
            </div>
            <ul
              style={{
                margin: '0',
                paddingLeft: '20px',
                color: '#c3cfdf',
                display: 'flex',
                flexDirection: 'column',
                gap: '6px',
              }}
            >
              <li>Sample flag under 8 snaps (under 5 for special teams)</li>
              <li>Player cues of 8 words or fewer</li>
              <li>2 active adjustments per practice</li>
              <li>80% confidence weighting</li>
            </ul>
            <a className="lp-btn" href="./app/" style={{ marginTop: 'auto' }}>
              Try the demo
            </a>
          </div>
          <div
            style={{
              border: '2px solid #fbbf24',
              borderRadius: '18px',
              padding: '28px',
              display: 'flex',
              flexDirection: 'column',
              gap: '14px',
              background: '#111a2c',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px' }}>
              <h3
                style={{
                  margin: '0',
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontWeight: '800',
                  fontSize: '30px',
                  textTransform: 'uppercase',
                }}
              >
                College
              </h3>
              <span
                style={{
                  fontSize: '12px',
                  fontWeight: '800',
                  letterSpacing: '.1em',
                  textTransform: 'uppercase',
                  color: '#07101d',
                  background: '#fbbf24',
                  borderRadius: '999px',
                  padding: '4px 10px',
                }}
              >
                Default
              </span>
            </div>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: '700', fontSize: '28px' }}>
              [YOUR PRICE]
            </div>
            <ul
              style={{
                margin: '0',
                paddingLeft: '20px',
                color: '#c3cfdf',
                display: 'flex',
                flexDirection: 'column',
                gap: '6px',
              }}
            >
              <li>Sample flag under 10 snaps (under 6 for special teams)</li>
              <li>Player cues of 12 words or fewer</li>
              <li>3 active adjustments per practice</li>
              <li>90% confidence weighting</li>
            </ul>
            <a className="lp-btn gold" href="./app/" style={{ marginTop: 'auto' }}>
              Try the demo
            </a>
          </div>
          <div
            style={{
              border: '1px solid #26354f',
              borderRadius: '18px',
              padding: '28px',
              display: 'flex',
              flexDirection: 'column',
              gap: '14px',
              background: '#111a2c',
            }}
          >
            <h3
              style={{
                margin: '0',
                fontFamily: "'Barlow Condensed', sans-serif",
                fontWeight: '800',
                fontSize: '30px',
                textTransform: 'uppercase',
              }}
            >
              Pro
            </h3>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: '700', fontSize: '28px' }}>
              [YOUR PRICE]
            </div>
            <ul
              style={{
                margin: '0',
                paddingLeft: '20px',
                color: '#c3cfdf',
                display: 'flex',
                flexDirection: 'column',
                gap: '6px',
              }}
            >
              <li>Sample flag under 14 snaps (under 8 for special teams)</li>
              <li>Player cues of 10 words or fewer</li>
              <li>4 active adjustments per practice</li>
              <li>95% confidence weighting</li>
            </ul>
            <a className="lp-btn" href="./app/" style={{ marginTop: 'auto' }}>
              Try the demo
            </a>
          </div>
        </div>
      </section>
      <section style={{ borderTop: '1px solid #1d2a42', borderBottom: '1px solid #1d2a42', background: '#0d1526' }}>
        <div
          style={{
            maxWidth: '1200px',
            margin: '0 auto',
            padding: '72px 24px',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '32px',
          }}
        >
          <div style={{ gridColumn: '1 / -1', maxWidth: '720px' }}>
            <span
              style={{
                fontSize: '13px',
                fontWeight: '700',
                letterSpacing: '.14em',
                textTransform: 'uppercase',
                color: '#fbbf24',
              }}
            >
              Built for skeptical staffs
            </span>
            <h2
              style={{
                margin: '10px 0 0',
                fontFamily: "'Barlow Condensed', sans-serif",
                fontWeight: '800',
                fontSize: '44px',
                lineHeight: '1',
                textTransform: 'uppercase',
              }}
            >
              No black box. No AI filler. Just your numbers.
            </h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <strong style={{ fontSize: '19px' }}>Every score shows its math</strong>
            <span style={{ color: '#c3cfdf' }}>
              Hits, snaps, percentages, raw score and weighted score are all on screen. Any coach on staff can check it.
            </span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <strong style={{ fontSize: '19px' }}>Your data stays with you</strong>
            <span style={{ color: '#c3cfdf' }}>
              It runs in your browser with no login, and nothing is sent to a server. You can back it up to a file
              whenever you want.
            </span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <strong style={{ fontSize: '19px' }}>Fits the way you already work</strong>
            <span style={{ color: '#c3cfdf' }}>
              Type in counts from any film breakdown. Custom columns hold your clip IDs and terminology.
            </span>
          </div>
        </div>
      </section>
      <section
        id="faq"
        style={{
          maxWidth: '900px',
          margin: '0 auto',
          padding: '88px 24px',
          display: 'flex',
          flexDirection: 'column',
          gap: '28px',
        }}
      >
        <h2
          style={{
            margin: '0',
            fontFamily: "'Barlow Condensed', sans-serif",
            fontWeight: '800',
            fontSize: '48px',
            lineHeight: '1',
            textTransform: 'uppercase',
          }}
        >
          Questions coaches ask
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <details style={{ borderTop: '1px solid #26354f', padding: '14px 0' }}>
            <summary>
              <strong style={{ fontSize: '19px' }}>Does it work for 12-man Canadian football?</strong>
              <svg
                className="plus"
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#fbbf24"
                strokeWidth="2.4"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M12 5v14M5 12h14" />
              </svg>
            </summary>
            <p style={{ margin: '8px 0 4px', color: '#c3cfdf' }}>
              Yes. Each opponent profile can be set to 12-man Canadian or 11-man American rules, and you enter
              situations in your own terms.
            </p>
          </details>
          <details style={{ borderTop: '1px solid #26354f', padding: '14px 0' }}>
            <summary>
              <strong style={{ fontSize: '19px' }}>Do I need an account or an install?</strong>
              <svg
                className="plus"
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#fbbf24"
                strokeWidth="2.4"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M12 5v14M5 12h14" />
              </svg>
            </summary>
            <p style={{ margin: '8px 0 4px', color: '#c3cfdf' }}>
              No. It runs in a web browser on a laptop or tablet. Your work saves in that browser, and a JSON backup
              moves it to another device or another coach.
            </p>
          </details>
          <details style={{ borderTop: '1px solid #26354f', padding: '14px 0' }}>
            <summary>
              <strong style={{ fontSize: '19px' }}>Does it connect to my film platform?</strong>
              <svg
                className="plus"
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#fbbf24"
                strokeWidth="2.4"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M12 5v14M5 12h14" />
              </svg>
            </summary>
            <p style={{ margin: '8px 0 4px', color: '#c3cfdf' }}>
              Not directly. You enter the counts from your breakdown, and custom columns and film notes hold clip IDs so
              you can jump back to the tape.
            </p>
          </details>
          <details style={{ borderTop: '1px solid #26354f', padding: '14px 0' }}>
            <summary>
              <strong style={{ fontSize: '19px' }}>What does "confidence weighting" actually do?</strong>
              <svg
                className="plus"
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#fbbf24"
                strokeWidth="2.4"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M12 5v14M5 12h14" />
              </svg>
            </summary>
            <p style={{ margin: '8px 0 4px', color: '#c3cfdf' }}>
              It lowers each percentage according to how many snaps it's based on, so small samples can't rank on luck.
              You choose 80%, 90% or 95%, or turn it off and rank on raw percentages.
            </p>
          </details>
          <details style={{ borderTop: '1px solid #26354f', borderBottom: '1px solid #26354f', padding: '14px 0' }}>
            <summary>
              <strong style={{ fontSize: '19px' }}>Can the whole staff use it?</strong>
              <svg
                className="plus"
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#fbbf24"
                strokeWidth="2.4"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M12 5v14M5 12h14" />
              </svg>
            </summary>
            <p style={{ margin: '8px 0 4px', color: '#c3cfdf' }}>
              Yes. One coordinator builds the week and shares the backup file, and every position coach gets the same
              script, cards and cues.
            </p>
          </details>
        </div>
      </section>
      <section style={{ padding: '0 24px 96px' }}>
        <div
          style={{
            maxWidth: '1200px',
            margin: '0 auto',
            borderRadius: '24px',
            padding: '56px 32px',
            background: '#fbbf24',
            color: '#07101d',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '28px',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ flex: '1 1 460px', minWidth: '0' }}>
            <h2
              style={{
                margin: '0',
                fontFamily: "'Barlow Condensed', sans-serif",
                fontWeight: '800',
                fontSize: '52px',
                lineHeight: '.95',
                textTransform: 'uppercase',
              }}
            >
              Script the reps that matter.
            </h2>
            <p style={{ margin: '12px 0 0', fontSize: '18px', fontWeight: '500' }}>
              Get early access and updates for the season.
            </p>
          </div>
          <form style={{ flex: '1 1 380px', display: 'flex', flexWrap: 'wrap', gap: '10px' }} action="#">
            <label
              htmlFor="lp-email"
              style={{ position: 'absolute', width: '1px', height: '1px', overflow: 'hidden', clip: 'rect(0 0 0 0)' }}
            >
              Email address
            </label>
            <input
              id="lp-email"
              type="email"
              placeholder="coach@school.edu"
              style={{
                flex: '1 1 220px',
                minHeight: '52px',
                borderRadius: '12px',
                border: '2px solid #07101d',
                background: '#ffffff',
                color: '#07101d',
                font: 'inherit',
                fontSize: '16px',
                padding: '0 16px',
              }}
            />
            <button
              type="submit"
              style={{
                minHeight: '52px',
                padding: '0 24px',
                borderRadius: '12px',
                border: '0',
                background: '#07101d',
                color: '#fbbf24',
                font: 'inherit',
                fontWeight: '700',
                fontSize: '16px',
                cursor: 'pointer',
              }}
            >
              Get early access
            </button>
          </form>
        </div>
      </section>
      <footer style={{ borderTop: '1px solid #1d2a42' }}>
        <div
          style={{
            maxWidth: '1200px',
            margin: '0 auto',
            padding: '28px 24px',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '12px 28px',
            justifyContent: 'space-between',
            fontSize: '14px',
            color: '#a3b3ca',
          }}
        >
          <span>© 2026 Collision Football · collisionfootball.com</span>
          <span>Contact: [YOUR EMAIL]</span>
        </div>
      </footer>
    </div>
  );
}
