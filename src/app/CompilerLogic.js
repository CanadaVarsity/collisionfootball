import { Component } from 'react';

const STORAGE_KEY = 'collision-football-v1';

/**
 * State and view-model logic for the Collision Football compiler.
 *
 * All data lives in `state.data` (settings, modules, custom columns and opponent
 * profiles) and persists to localStorage. `renderVals()` turns state into the
 * flat view model the components in ./components render, including every
 * event handler, so the components stay presentational.
 */
export default class CompilerLogic extends Component {
  constructor(props) {
    super(props);
    let data = null;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) data = this.normalize(JSON.parse(raw));
    } catch (e) {
      data = null;
    }
    this.state = {
      data: data || this.seed(),
      view: 'offense',
      setupOpen: true,
      dark: null,
      exportText: '',
      exportLabel: '',
      importText: '',
      toast: '',
      confirmDelete: false,
      newColName: '',
      newSitLabel: '',
      filt: { split: '', cause: '', q: '' },
      imp: this.impDefaults(),
    };
  }

  componentWillUnmount() {
    clearTimeout(this._t);
    clearTimeout(this._d);
  }

  uid() {
    return 'x' + Math.random().toString(36).slice(2, 10);
  }
  num(v, d) {
    const n = parseFloat(v);
    return isFinite(n) ? n : d === undefined ? 0 : d;
  }
  pct(h, s) {
    const sn = this.num(s),
      hn = this.num(h);
    if (sn <= 0) return 0;
    return Math.round((hn / sn) * 1000) / 10;
  }
  score(r) {
    return Math.round((this.pct(r.oppHits, r.oppSnaps) * this.pct(r.selfHits, r.selfSnaps)) / 10) / 10;
  }
  words(s) {
    const c = (s || '').trim();
    return c ? c.split(/\s+/).length : 0;
  }
  zOf(conf) {
    return { 80: 1.282, 90: 1.645, 95: 1.96 }[conf] || 1.645;
  }
  wilson(h, s, z) {
    const n = this.num(s),
      k = Math.min(this.num(h), n);
    if (n <= 0) return 0;
    const p = k / n,
      z2 = z * z;
    const lb = (p + z2 / (2 * n) - z * Math.sqrt((p * (1 - p)) / n + z2 / (4 * n * n))) / (1 + z2 / n);
    return Math.round(Math.max(0, lb) * 1000) / 10;
  }
  wscore(r, st) {
    const z = this.zOf(this.num(st.conf, 90));
    return Math.round((this.wilson(r.oppHits, r.oppSnaps, z) * this.wilson(r.selfHits, r.selfSnaps, z)) / 10) / 10;
  }
  rankScore(r, st) {
    return st.weight === false ? this.score(r) : this.wscore(r, st);
  }
  splitOpts() {
    return [
      { id: 'opp', label: 'Opp Tendency' },
      { id: 'tell', label: 'Self-Scout Tell' },
      { id: 'late', label: 'Late-Down' },
      { id: 'rz', label: 'Red-Zone' },
      { id: 'twomin', label: '2-Min' },
      { id: 'base', label: 'Early-Down / Base' },
    ];
  }
  causeOpts() {
    return [
      { id: 'scheme', label: 'Scheme / Alignment' },
      { id: 'exec', label: 'Execution / Cue' },
      { id: 'fatigue', label: 'Workload / Fatigue' },
    ];
  }
  splitLabel(id) {
    const o = this.splitOpts().find((x) => x.id === id);
    return o ? o.label : '';
  }
  causeLabel(id) {
    const o = this.causeOpts().find((x) => x.id === id);
    return o ? o.label : '';
  }
  pdDefs() {
    if (this._pd) return this._pd;
    const O = (pairs) => pairs.map((p) => ({ id: p[0], label: p[1] }));
    this._pd = [
      {
        k: 'fpos',
        label: 'Field position',
        opts: O([
          ['backed', 'Backed up (own 1–10)'],
          ['own', 'Own territory'],
          ['mid', 'Midfield'],
          ['plus', 'Plus territory'],
          ['rz', 'Red zone'],
          ['gl', 'Goal line'],
        ]),
      },
      {
        k: 'hash',
        label: 'Hash',
        opts: O([
          ['L', 'Left hash'],
          ['M', 'Middle'],
          ['R', 'Right hash'],
        ]),
      },
      {
        k: 'qtr',
        label: 'Quarter',
        opts: O([
          ['q1', '1st'],
          ['q2', '2nd'],
          ['q3', '3rd'],
          ['q4', '4th'],
          ['ot', 'OT'],
        ]),
      },
      {
        k: 'scoreSt',
        label: 'Score state',
        opts: O([
          ['up9', 'Leading by 9+'],
          ['up1', 'Leading by 1–8'],
          ['tied', 'Tied'],
          ['dn1', 'Trailing by 1–8'],
          ['dn9', 'Trailing by 9+'],
        ]),
      },
      {
        k: 'drive',
        label: 'Drive context',
        opts: O([
          ['open', 'Opening script'],
          ['sudden', 'Sudden change'],
          ['postbig', 'After explosive play'],
          ['fourmin', '4-min / clock-kill'],
          ['normal', 'Normal drive'],
        ]),
      },
      { k: 'form', label: 'Formation' },
      {
        k: 'back',
        label: 'Backfield / QB',
        opts: O([
          ['uc', 'Under center'],
          ['gun', 'Shotgun'],
          ['pistol', 'Pistol'],
          ['empty', 'Empty'],
        ]),
      },
      {
        k: 'ptype',
        label: 'Play type',
        opts: O([
          ['run', 'Run'],
          ['pass', 'Dropback pass'],
          ['pa', 'Play-action'],
          ['rpo', 'RPO'],
          ['screen', 'Screen'],
          ['draw', 'Draw'],
          ['option', 'Option'],
          ['trick', 'Trick play'],
        ]),
      },
      { k: 'concept', label: 'Run / pass concept' },
      {
        k: 'motion',
        label: 'Motion / shift',
        opts: O([
          ['none', 'None'],
          ['motion', 'Motion'],
          ['shift', 'Shift'],
          ['both', 'Shift + motion'],
        ]),
      },
      {
        k: 'tempo',
        label: 'Tempo',
        opts: O([
          ['huddle', 'Huddle'],
          ['nohuddle', 'No-huddle'],
          ['hurry', 'Hurry-up'],
        ]),
      },
      { k: 'protect', label: '# in pass pro' },
      { k: 'front', label: 'Front' },
      { k: 'cov', label: 'Coverage' },
      {
        k: 'mof',
        label: 'Middle of field',
        opts: O([
          ['open', 'Open (2-high)'],
          ['closed', 'Closed (1-high)'],
          ['zero', 'Zero'],
        ]),
      },
      { k: 'box', label: 'Box count' },
      { k: 'rush', label: '# rushers' },
      {
        k: 'pressure',
        label: 'Pressure type',
        opts: O([
          ['four', '4-man rush'],
          ['three', '3-man / spy'],
          ['blitz', 'Blitz'],
          ['sim', 'Sim pressure'],
          ['stunt', 'Stunt / twist'],
          ['drop8', 'Drop 8'],
        ]),
      },
      {
        k: 'press',
        label: 'Press vs off',
        opts: O([
          ['press', 'Press'],
          ['off', 'Off'],
          ['mixed', 'Mixed'],
        ]),
      },
      {
        k: 'stType',
        label: 'ST play type',
        opts: O([
          ['ko', 'Kickoff'],
          ['kor', 'Kickoff return'],
          ['punt', 'Punt'],
          ['pr', 'Punt return'],
          ['fg', 'FG / PAT'],
          ['fgb', 'FG / PAT block'],
        ]),
      },
      {
        k: 'kick',
        label: 'Kick / punt type',
        opts: O([
          ['deep', 'Deep'],
          ['squib', 'Squib'],
          ['onside', 'Onside'],
          ['sky', 'Sky / pooch'],
          ['rugby', 'Rugby punt'],
          ['standard', 'Standard punt'],
          ['directional', 'Directional'],
        ]),
      },
      { k: 'hang', label: 'Hang time (s)' },
      { k: 'getoff', label: 'Get-off (s)' },
      { k: 'snapT', label: 'Snap time (s)' },
      {
        k: 'retDir',
        label: 'Return / landing side',
        opts: O([
          ['L', 'Left'],
          ['M', 'Middle'],
          ['R', 'Right'],
        ]),
      },
      { k: 'avgYds', label: 'Avg yards / play' },
      { k: 'succ', label: 'Success rate %' },
      { k: 'expl', label: 'Explosive plays' },
      { k: 'mt', label: 'Missed tackles' },
    ];
    return this._pd;
  }
  pdKeysFor(unit) {
    const situ = ['fpos', 'hash', 'qtr', 'scoreSt', 'drive'],
      res = ['avgYds', 'succ', 'expl', 'mt'];
    const od = [
      'form',
      'back',
      'ptype',
      'concept',
      'motion',
      'tempo',
      'protect',
      'front',
      'cov',
      'mof',
      'box',
      'rush',
      'pressure',
      'press',
    ];
    const stk = ['stType', 'kick', 'hang', 'getoff', 'snapT', 'retDir'];
    return situ.concat(unit === 'special' ? stk : od, res);
  }
  pdLabel(k, v) {
    if (v === undefined || v === null) return '';
    const d = this.pdDefs().find((x) => x.k === k);
    if (!d || !d.opts) return String(v);
    const o = d.opts.find((x) => x.id === v);
    return o ? o.label : String(v);
  }
  sample(r, st) {
    const thr = r.unit === 'special' ? this.num(st.stSample, 6) : this.num(st.odSample, 10);
    const min = Math.min(this.num(r.oppSnaps), this.num(r.selfSnaps));
    return { ok: min >= thr, thr: thr, min: min };
  }
  unitLabel(u) {
    return { offense: 'Offense', defense: 'Defense', special: 'Special Teams' }[u] || u;
  }

  // ---------- Play-by-play CSV import ----------
  impDefaults() {
    return {
      text: '',
      fileName: '',
      mode: 'opp',
      unit: 'offense',
      map: {},
      gb: {},
      tendCol: '',
      leakRule: 'success',
      leakCol: '',
      leakVal: '',
      filterCol: '',
      filterVal: '',
      minPlays: '3',
      paste: '',
      isSample: false,
    };
  }
  pbpTargets() {
    return [
      { k: 'down', label: 'Down', syn: ['dn', 'down'] },
      { k: 'dist', label: 'Distance', syn: ['dist', 'distance', 'togo', 'ydstogo', 'yardstogo', 'ytg'] },
      {
        k: 'yard',
        label: 'Yard line / field position',
        syn: [
          'yardln',
          'yardline',
          'ydln',
          'fieldposition',
          'fieldpos',
          'spot',
          'los',
          'ballon',
          'yardlinenumber',
          'yl',
        ],
      },
      { k: 'hash', label: 'Hash', syn: ['hash', 'hashmark', 'hsh'] },
      { k: 'qtr', label: 'Quarter', syn: ['qtr', 'quarter', 'qt', 'period'] },
      {
        k: 'scoreDiff',
        label: 'Score differential',
        syn: ['scorediff', 'scoredifferential', 'margin', 'scoremargin', 'diff'],
      },
      { k: 'ptype', label: 'Play type (run / pass / ST)', syn: ['playtype', 'runpass', 'rp', 'type'] },
      { k: 'pers', label: 'Personnel', syn: ['personnel', 'pers', 'offpers', 'offensivepersonnel', 'offpersonnel'] },
      { k: 'form', label: 'Formation', syn: ['offform', 'formation', 'offformation', 'form'] },
      {
        k: 'back',
        label: 'Backfield / QB alignment',
        syn: ['backfield', 'qbalign', 'qbalignment', 'shotgun', 'qbposition', 'backset'],
      },
      {
        k: 'concept',
        label: 'Play / concept',
        syn: ['offplay', 'playname', 'concept', 'play', 'runconcept', 'passconcept'],
      },
      { k: 'motion', label: 'Motion / shift', syn: ['motion', 'shift', 'motionshift', 'motiondir'] },
      { k: 'tempo', label: 'Tempo', syn: ['tempo', 'nohuddle', 'pace'] },
      { k: 'front', label: 'Defensive front', syn: ['deffront', 'front', 'defensivefront'] },
      { k: 'cov', label: 'Coverage', syn: ['coverage', 'cov', 'defcoverage', 'coveragescheme', 'defcov'] },
      { k: 'mof', label: 'Middle of field', syn: ['mof', 'middleoffield', 'safeties', 'shell', 'safetyshell'] },
      { k: 'box', label: 'Box count', syn: ['box', 'boxcount', 'inbox', 'defendersinbox', 'playersinbox'] },
      { k: 'rush', label: '# rushers', syn: ['rushers', 'numrushers', 'passrushers', 'rushcount'] },
      { k: 'pressure', label: 'Pressure / blitz', syn: ['blitz', 'pressure', 'pressuretype', 'stunt', 'defpressure'] },
      { k: 'yards', label: 'Yards gained', syn: ['gnls', 'gainloss', 'gain', 'yards', 'yds', 'yardsgained'] },
      { k: 'success', label: 'Success (Y/N)', syn: ['success', 'successful', 'offsuccess', 'offensesuccess'] },
      { k: 'mt', label: 'Missed tackles', syn: ['mt', 'missedtackles', 'missedtackle', 'mts'] },
      { k: 'stType', label: 'ST play type', syn: ['sttype', 'stplaytype', 'specialteams', 'stplay'] },
      { k: 'kick', label: 'Kick / punt type', syn: ['kicktype', 'punttype', 'kick'] },
      { k: 'hang', label: 'Hang time', syn: ['hang', 'hangtime'] },
    ];
  }
  pbpParse(text) {
    const first = text.split(/\r?\n/)[0] || '';
    const cnt = (ch) => first.split(ch).length - 1;
    const d = cnt('\t') > cnt(',') && cnt('\t') >= cnt(';') ? '\t' : cnt(';') > cnt(',') ? ';' : ',';
    const rows = [];
    let row = [],
      f = '',
      q = false;
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (q) {
        if (c === '"') {
          if (text[i + 1] === '"') {
            f += '"';
            i++;
          } else q = false;
        } else f += c;
      } else if (c === '"') q = true;
      else if (c === d) {
        row.push(f);
        f = '';
      } else if (c === '\n') {
        row.push(f);
        rows.push(row);
        row = [];
        f = '';
      } else if (c !== '\r') f += c;
    }
    if (f !== '' || row.length) {
      row.push(f);
      rows.push(row);
    }
    const clean = rows.filter((r) => r.some((x) => String(x).trim() !== ''));
    const seen = {};
    const headers = (clean[0] || []).map((h, i) => {
      let name = String(h).trim() || 'Column ' + (i + 1);
      if (seen[name]) {
        seen[name] += 1;
        name = name + ' (' + seen[name] + ')';
      } else seen[name] = 1;
      return name;
    });
    const data = clean.slice(1).map((r) => {
      const o = {};
      headers.forEach((h, i) => {
        o[h] = String(r[i] === undefined ? '' : r[i]).trim();
      });
      return o;
    });
    return { headers, data };
  }
  pbpParsed(text) {
    if (!text) return null;
    if (this._pc && this._pc.text === text) return this._pc.res;
    const res = this.pbpParse(text);
    this._pc = { text: text, res: res };
    return res;
  }
  pbpAutoMap(headers) {
    const n = (s) =>
      String(s)
        .toLowerCase()
        .replace(/[^a-z0-9]/g, '');
    const map = {},
      taken = {};
    const T = this.pbpTargets();
    T.forEach((t) => {
      const h = headers.find((x) => !taken[x] && t.syn.indexOf(n(x)) >= 0);
      if (h) {
        map[t.k] = h;
        taken[h] = 1;
      }
    });
    T.forEach((t) => {
      if (map[t.k]) return;
      const h = headers.find((x) => !taken[x] && t.syn.some((s) => s.length >= 4 && n(x).indexOf(s) >= 0));
      if (h) {
        map[t.k] = h;
        taken[h] = 1;
      }
    });
    return map;
  }
  pbpNorm(k, v) {
    const s = String(v || '').trim(),
      l = s.toLowerCase();
    if (!s) return '';
    switch (k) {
      case 'hash':
        return /^l/.test(l) ? 'L' : /^r/.test(l) ? 'R' : /^(m|c)/.test(l) ? 'M' : '';
      case 'ptype':
        return /rpo/.test(l)
          ? 'rpo'
          : /screen/.test(l)
            ? 'screen'
            : /draw/.test(l)
              ? 'draw'
              : /option/.test(l)
                ? 'option'
                : /(play.?action|^pa$|\bpa\b|boot)/.test(l)
                  ? 'pa'
                  : /(trick|reverse|flea)/.test(l)
                    ? 'trick'
                    : /(pass|drop)/.test(l)
                      ? 'pass'
                      : /(run|rush)/.test(l)
                        ? 'run'
                        : '';
      case 'stType':
        return /block/.test(l) && /(fg|field|pat|xp)/.test(l)
          ? 'fgb'
          : /(fg|field goal|pat|extra|xp)/.test(l)
            ? 'fg'
            : /(punt ret|^pr$|\bpr\b)/.test(l)
              ? 'pr'
              : /punt/.test(l)
                ? 'punt'
                : /(ko ret|kick.?off ret|kor|^kr$|\bkr\b)/.test(l)
                  ? 'kor'
                  : /(kick.?off|^ko$|\bko\b)/.test(l)
                    ? 'ko'
                    : '';
      case 'kick':
        return /squib/.test(l)
          ? 'squib'
          : /onside/.test(l)
            ? 'onside'
            : /(sky|pooch)/.test(l)
              ? 'sky'
              : /rugby/.test(l)
                ? 'rugby'
                : /direction/.test(l)
                  ? 'directional'
                  : /deep/.test(l)
                    ? 'deep'
                    : /(standard|spiral|end over)/.test(l)
                      ? 'standard'
                      : '';
      case 'back':
        return /pistol/.test(l)
          ? 'pistol'
          : /empty/.test(l)
            ? 'empty'
            : /(gun|^sg$)/.test(l)
              ? 'gun'
              : /(under|^uc$|\buc\b|^i\b|^i-|ace)/.test(l)
                ? 'uc'
                : '';
      case 'motion':
        return /^(n|no|none|0|-)$/.test(l)
          ? 'none'
          : /shift/.test(l) && /motion/.test(l)
            ? 'both'
            : /shift/.test(l)
              ? 'shift'
              : 'motion';
      case 'tempo':
        return /(hurry|2.?min|two)/.test(l)
          ? 'hurry'
          : /(no.?huddle|^nh$|tempo|fast|quick)/.test(l)
            ? 'nohuddle'
            : /huddle/.test(l)
              ? 'huddle'
              : '';
      case 'mof':
        return /(zero|^0)/.test(l)
          ? 'zero'
          : /(open|two|^2|quarter|cover ?2|cover ?4|cover ?6|c2|c4|tampa)/.test(l)
            ? 'open'
            : /(closed|one|^1|single|cover ?1|cover ?3|c1|c3)/.test(l)
              ? 'closed'
              : '';
      case 'pressure':
        return /drop ?8|drop eight/.test(l)
          ? 'drop8'
          : /sim/.test(l)
            ? 'sim'
            : /(stunt|twist)/.test(l)
              ? 'stunt'
              : /(blitz|dog|^5|^6|^7)/.test(l)
                ? 'blitz'
                : /(^3|three|spy)/.test(l)
                  ? 'three'
                  : /(^4|four|base)/.test(l)
                    ? 'four'
                    : '';
      default:
        return s;
    }
  }
  pbpYes(v) {
    return /^(y|yes|1|true|t|s|success|successful)$/i.test(String(v || '').trim());
  }
  pbpMode(arr) {
    const c = {};
    let best = '',
      bc = 0;
    arr.forEach((v) => {
      if (v === '' || v === undefined || v === null) return;
      c[v] = (c[v] || 0) + 1;
      if (c[v] > bc) {
        bc = c[v];
        best = v;
      }
    });
    return { v: best, c: bc, total: arr.filter((v) => v !== '' && v !== undefined && v !== null).length };
  }

  pbpAggregate(parsed, I, P, tendCol, leakRule) {
    const can = P.ruleset === 'canadian',
      F = can ? 110 : 100;
    const has = (h) => !!h && parsed.headers.indexOf(h) >= 0;
    const col = (k) => (has(I.map[k]) ? I.map[k] : '');
    const unit = I.unit,
      warnings = [];
    let rows = parsed.data;
    const total = rows.length;
    if (has(I.filterCol) && String(I.filterVal || '').trim()) {
      const fv = String(I.filterVal).trim().toLowerCase();
      rows = rows.filter(
        (r) =>
          String(r[I.filterCol] || '')
            .trim()
            .toLowerCase() === fv,
      );
    }
    const filtered = rows.length;
    const yc = col('yard');
    let yConv = 'none';
    if (yc) {
      const vals = rows.map((r) => r[yc]).filter(Boolean);
      if (vals.some((v) => /own|opp|^[+-]/i.test(v.trim()))) yConv = 'signed';
      else {
        let mx = 0;
        vals.forEach((v) => {
          const x = Math.abs(parseFloat(v));
          if (isFinite(x) && x > mx) mx = x;
        });
        yConv = mx > F / 2 ? 'goal' : 'unknown';
      }
      if (yConv === 'unknown' && vals.length)
        warnings.push(
          'Yard line values have no own/opp marker (like -25, OWN 25 or OPP 25), so field position was skipped.',
        );
    }
    const ytgOf = (v) => {
      const s = String(v || '')
        .trim()
        .toLowerCase();
      const num = parseFloat(s.replace(/[^0-9.\-]/g, ''));
      if (!isFinite(num)) return null;
      if (/own/.test(s)) return F - Math.abs(num);
      if (/opp/.test(s)) return Math.abs(num);
      if (yConv === 'signed') return num < 0 ? F + num : num === 0 ? F / 2 : num;
      if (yConv === 'goal') return F - num;
      return null;
    };
    const fposOf = (y) =>
      y === null
        ? ''
        : y <= 5
          ? 'gl'
          : y <= 20
            ? 'rz'
            : y <= 40
              ? 'plus'
              : y >= F - 10
                ? 'backed'
                : y >= F - 40
                  ? 'own'
                  : 'mid';
    const ord = ['', '1st', '2nd', '3rd', '4th'];
    const words = { first: 1, second: 2, third: 3, fourth: 4 };
    const downOf = (v) => {
      const s = String(v || '')
        .trim()
        .toLowerCase();
      const n = parseInt(s, 10);
      if (n >= 1 && n <= 4) return n;
      return words[s] || 0;
    };
    const distOf = (v) => {
      const s = String(v || '')
        .trim()
        .toLowerCase();
      if (/goal|^g$/.test(s)) return { g: true, n: null };
      const n = parseFloat(s);
      return { g: false, n: isFinite(n) ? n : null };
    };
    const ddOf = (down, dist) => {
      if (dist.g) return ord[down] + ' & Goal';
      const n = dist.n;
      if (down === 1) return n >= 10 ? '1st & 10+' : '1st & <10';
      return ord[down] + (n <= 3 ? ' & Short (1–3)' : n <= 6 ? ' & Medium (4–6)' : ' & Long (7+)');
    };
    const scoreOf = (v) => {
      const n = parseFloat(v);
      if (!isFinite(n)) return '';
      return n >= 9 ? 'up9' : n >= 1 ? 'up1' : n === 0 ? 'tied' : n > -9 ? 'dn1' : 'dn9';
    };
    const qtrOf = (v) => {
      const n = parseInt(v, 10);
      return n >= 1 && n <= 4 ? 'q' + n : n >= 5 ? 'ot' : '';
    };
    const succOf = (down, dist, g, ytg) => {
      if (!isFinite(g)) return null;
      const need = dist.g ? ytg : dist.n;
      if (!(need > 0)) return null;
      const pct = can ? (down === 1 ? 0.5 : 1) : down === 1 ? 0.4 : down === 2 ? 0.6 : 1;
      return g >= need * pct;
    };
    const gb = I.gb || {};
    const groups = {};
    let skippedDD = 0,
      skippedST = 0;
    rows.forEach((p) => {
      const v = (k) => (col(k) ? p[col(k)] || '' : '');
      const pt = this.pbpNorm('ptype', v('ptype'));
      const stT = this.pbpNorm('stType', v('stType') || v('ptype'));
      let down = 0,
        dist = { g: false, n: null },
        label;
      if (unit === 'special') {
        if (!stT) {
          skippedST++;
          return;
        }
        label = this.pdLabel('stType', stT);
      } else {
        if (stT && !pt) {
          skippedST++;
          return;
        }
        down = downOf(v('down'));
        dist = distOf(v('dist'));
        if (!down || (!dist.g && !(dist.n > 0))) {
          skippedDD++;
          return;
        }
        label = ddOf(down, dist);
      }
      const ytg = yc ? ytgOf(v('yard')) : null;
      const fpos = fposOf(ytg);
      const parts = [label];
      if (gb.fpos && fpos) parts.push(this.pdLabel('fpos', fpos));
      if (gb.hash && this.pbpNorm('hash', v('hash'))) parts.push(this.pdLabel('hash', this.pbpNorm('hash', v('hash'))));
      if (gb.pers && v('pers')) parts.push(v('pers') + ' pers');
      if (gb.form && v('form')) parts.push(v('form'));
      if (gb.qtr && qtrOf(v('qtr'))) parts.push(this.pdLabel('qtr', qtrOf(v('qtr'))) + ' qtr');
      const key = parts.join(' · ');
      if (!groups[key]) groups[key] = { key: key, dd: label, plays: [], down: down };
      const g = parseFloat(v('yards'));
      let succ = null;
      if (col('success')) succ = this.pbpYes(v('success'));
      else if (unit !== 'special') succ = succOf(down, dist, g, ytg);
      groups[key].plays.push({ p: p, down: down, ytg: ytg, fpos: fpos, pt: pt, g: g, succ: succ });
    });
    const minPlays = Math.max(1, Math.floor(this.num(I.minPlays, 3)));
    const detailKeys = [
      'hash',
      'pers',
      'form',
      'back',
      'concept',
      'motion',
      'tempo',
      'front',
      'cov',
      'mof',
      'box',
      'rush',
      'pressure',
      'ptype',
      'stType',
      'kick',
    ];
    let skippedMin = 0;
    const situations = [];
    Object.keys(groups).forEach((key) => {
      const G = groups[key],
        n = G.plays.length;
      if (n < minPlays) {
        skippedMin++;
        return;
      }
      const detail = {};
      detailKeys.forEach((k) => {
        if (!col(k) && !(k === 'stType' && col('ptype'))) return;
        const src = k === 'stType' && !col('stType') ? 'ptype' : k;
        const m = this.pbpMode(G.plays.map((x) => this.pbpNorm(k, x.p[col(src)])));
        if (m.v) detail[k] = m.v;
      });
      if (col('hang')) {
        const hv = G.plays.map((x) => parseFloat(x.p[col('hang')])).filter((x) => isFinite(x));
        if (hv.length) detail.hang = (hv.reduce((a, b) => a + b, 0) / hv.length).toFixed(2);
      }
      const fm = this.pbpMode(G.plays.map((x) => x.fpos));
      if (fm.v && fm.c / Math.max(1, fm.total) >= 0.5) detail.fpos = fm.v;
      if (col('qtr')) {
        const qm = this.pbpMode(G.plays.map((x) => qtrOf(x.p[col('qtr')])));
        if (qm.v) detail.qtr = qm.v;
      }
      if (col('scoreDiff')) {
        const sm = this.pbpMode(G.plays.map((x) => scoreOf(x.p[col('scoreDiff')])));
        if (sm.v) detail.scoreSt = sm.v;
      }
      const res = {};
      const ys = G.plays.map((x) => x.g).filter((x) => isFinite(x));
      if (ys.length) {
        res.avgYds = (ys.reduce((a, b) => a + b, 0) / ys.length).toFixed(1);
        res.expl = String(
          G.plays.filter(
            (x) =>
              isFinite(x.g) &&
              x.g >=
                (['run', 'draw', 'option'].indexOf(x.pt) >= 0
                  ? 10
                  : ['pass', 'pa', 'screen', 'rpo', 'trick'].indexOf(x.pt) >= 0
                    ? 20
                    : 15),
          ).length,
        );
      }
      const sk = G.plays.filter((x) => x.succ !== null);
      if (sk.length) res.succ = String(Math.round((sk.filter((x) => x.succ).length / sk.length) * 100));
      if (col('mt')) res.mt = String(G.plays.reduce((a, x) => a + (parseFloat(x.p[col('mt')]) || 0), 0));
      let side = null;
      if (I.mode === 'opp') {
        if (has(tendCol)) {
          const m = this.pbpMode(G.plays.map((x) => x.p[tendCol]));
          side = m.v ? { desc: tendCol + ': ' + m.v, hits: m.c, snaps: m.total } : null;
        }
      } else if (leakRule === 'success') {
        if (sk.length) {
          const leaks = unit === 'defense' ? sk.filter((x) => x.succ).length : sk.filter((x) => !x.succ).length;
          side = {
            desc: unit === 'defense' ? 'Opponent success allowed (success rate)' : 'Unsuccessful plays (success rate)',
            hits: leaks,
            snaps: sk.length,
          };
        }
      } else if (has(I.leakCol)) {
        const lv = String(I.leakVal || '')
          .trim()
          .toLowerCase();
        const isLeak = (x) => {
          const s = String(x.p[I.leakCol] || '')
            .trim()
            .toLowerCase();
          return lv ? s.indexOf(lv) >= 0 : s !== '' && !/^(0|n|no|none|-)$/.test(s);
        };
        side = {
          desc: I.leakCol + (lv ? ' = ' + I.leakVal : ' recorded'),
          hits: G.plays.filter(isLeak).length,
          snaps: n,
        };
      }
      let split = '';
      if (unit !== 'special') {
        if (detail.fpos === 'rz' || detail.fpos === 'gl') split = 'rz';
        else if (detail.tempo === 'hurry') split = 'twomin';
        else if (G.down >= (can ? 2 : 3)) split = 'late';
      }
      situations.push({ key: key, dd: G.dd, n: n, detail: detail, res: res, side: side, split: split });
    });
    situations.sort((a, b) => b.n - a.n);
    if (I.mode === 'opp' && !has(tendCol))
      warnings.push(
        'Pick a tendency column in step 3. That is the call you want to measure, such as coverage, pressure or play type.',
      );
    if (I.mode === 'self' && leakRule === 'success' && !col('success') && !col('yards'))
      warnings.push(
        'The success rate needs a Yards gained or Success column. Map one in step 2, or switch to a column rule.',
      );
    if (I.mode === 'self' && leakRule === 'column' && !has(I.leakCol))
      warnings.push('Pick the column that marks a leak in step 3, such as Missed tackles, Penalty or Result.');
    if (unit !== 'special' && (!col('down') || !col('dist')))
      warnings.push('Map Down and Distance in step 2 to build situations.');
    if (unit === 'special' && !col('stType') && !col('ptype'))
      warnings.push('Map an ST play type or Play type column so punts, kickoffs and field goals can be found.');
    if (total && !filtered) warnings.push('The filter matched no plays. Check the column and value in step 1.');
    return {
      situations,
      total,
      filtered,
      skippedDD,
      skippedST,
      skippedMin,
      warnings,
      used: situations.reduce((a, s) => a + s.n, 0),
    };
  }

  pbpSample(can) {
    let seed = 20261128;
    const R = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    const pick = (a) => a[Math.floor(R() * a.length)];
    const H = can ? 55 : 50;
    const out = [
      [
        'Game',
        'Qtr',
        'Down',
        'Dist',
        'Yard Ln',
        'Hash',
        'Off Team',
        'Def Team',
        'Score Diff',
        'Play Type',
        'Personnel',
        'Formation',
        'Backfield',
        'Play',
        'Tempo',
        'Front',
        'Coverage',
        'MOF',
        'Box',
        'Rushers',
        'Pressure',
        'Gain',
        'Missed Tackles',
      ],
    ];
    const pairs = [
      ['OPP', 'Other'],
      ['Other', 'OPP'],
      ['US', 'Other'],
      ['Other', 'US'],
    ];
    for (let i = 0; i < 360; i++) {
      const pr = pairs[i % 4],
        off = pr[0],
        def = pr[1];
      const down = 1 + Math.floor(R() * 3);
      const dist = down === 1 ? 10 : pick([1, 2, 3, 3, 4, 5, 6, 7, 8, 9, 11, 14]);
      const yl = (R() < 0.5 ? -1 : 1) * (1 + Math.floor(R() * (H - 1)));
      const passP = down === 1 ? 0.42 : dist >= 7 ? 0.82 : 0.55;
      const ptype = R() < passP ? (R() < 0.2 ? 'Play Action' : 'Pass') : 'Run';
      const longY = down >= 2 && dist >= 7;
      const cov =
        def === 'OPP'
          ? longY
            ? pick(['Cover 1', 'Cover 0', 'Cover 1', 'Quarters'])
            : pick(['Cover 3', 'Quarters', 'Cover 3', 'Cover 2'])
          : pick(['Cover 3', 'Quarters', 'Cover 2', 'Cover 1']);
      const pressure = def === 'OPP' && longY && R() < 0.6 ? 'Blitz' : pick(['4-Man', '4-Man', 'Sim', 'Stunt']);
      const mof = cov === 'Cover 0' ? 'Zero' : cov === 'Cover 1' || cov === 'Cover 3' ? 'Closed' : 'Open';
      const form = pick(['Trips Rt', 'Trips Lt', 'Doubles', 'Bunch', 'Empty', 'Pro']);
      let gain;
      if (ptype === 'Run') gain = Math.round(-2 + R() * 9 + (R() < 0.08 ? 12 : 0));
      else gain = R() < 0.38 ? 0 : Math.round(R() * 14 + (R() < 0.1 ? 18 : 0));
      if (off === 'US' && pressure === 'Blitz' && R() < 0.55) gain = R() < 0.5 ? -6 : 0;
      if (off === 'US' && longY && ptype !== 'Run' && R() < 0.3) gain = 0;
      out.push([
        'Game ' + (1 + Math.floor(i / 90)),
        1 + Math.floor(R() * 4),
        down,
        dist,
        yl,
        pick(['L', 'M', 'R']),
        off,
        def,
        Math.round((R() * 2 - 1) * 17),
        ptype,
        pick(['11', '11', '12', '21', '10']),
        form,
        form === 'Empty' ? 'Empty' : pick(['Shotgun', 'Shotgun', 'Pistol', 'Under Center']),
        ptype === 'Run'
          ? pick(['Inside Zone', 'Outside Zone', 'Power', 'Counter'])
          : pick(['Stick', 'Smash', 'Flood', 'Mesh', 'Four Verts']),
        R() < 0.25 ? 'No-Huddle' : 'Huddle',
        pick(['Over', 'Under', 'Odd', 'Nickel']),
        cov,
        mof,
        ptype === 'Run' ? pick([6, 7, 7, 8]) : pick([5, 6, 6, 7]),
        pressure === 'Blitz' ? pick([5, 6]) : 4,
        pressure,
        gain,
        R() < 0.12 ? 1 : 0,
      ]);
    }
    return out.map((r) => r.join(',')).join('\n');
  }

  importView(S, P, st) {
    const I = S.imp;
    const set = (patch) => this.setState((s) => ({ imp: Object.assign({}, s.imp, patch) }));
    const parsed = this.pbpParsed(I.text);
    const headers = parsed ? parsed.headers : [];
    const has = (h) => !!h && headers.indexOf(h) >= 0;
    const unit = I.unit,
      mode = I.mode;
    const tendDefault =
      mode !== 'opp'
        ? ''
        : unit === 'offense'
          ? I.map.cov || I.map.pressure || ''
          : unit === 'defense'
            ? I.map.ptype || I.map.concept || ''
            : I.map.kick || I.map.stType || '';
    const tendCol = I.tendCol || tendDefault;
    const leakRule = unit === 'special' ? 'column' : I.leakRule;
    const agg = parsed ? this.pbpAggregate(parsed, I, P, tendCol, leakRule) : null;
    const sampleFilter = (m, u) =>
      m === 'opp'
        ? u === 'defense'
          ? ['Off Team', 'OPP']
          : ['Def Team', 'OPP']
        : u === 'defense'
          ? ['Def Team', 'US']
          : ['Off Team', 'US'];
    const pickMU = (m, u) => {
      const patch = { mode: m, unit: u, tendCol: '' };
      if (I.isSample) {
        const f = sampleFilter(m, u);
        patch.filterCol = f[0];
        patch.filterVal = f[1];
      }
      set(patch);
    };
    const load = (text, name, isSample) => {
      const res = this.pbpParse(text);
      if (res.headers.length < 2 || !res.data.length) {
        this.toast('That file needs a header row and at least one play');
        return;
      }
      const patch = Object.assign(this.impDefaults(), {
        text: text,
        fileName: name,
        map: this.pbpAutoMap(res.headers),
        isSample: !!isSample,
        mode: S.imp.mode,
        unit: S.imp.unit,
      });
      if (isSample) {
        const f = sampleFilter(patch.mode, patch.unit);
        patch.filterCol = f[0];
        patch.filterVal = f[1];
      }
      this.setState({ imp: patch });
      this.toast(res.data.length + ' plays loaded · ' + Object.keys(patch.map).length + ' columns matched');
    };
    const hints = {
      'opp|offense':
        'Opponent film for your Offense rows means their DEFENSIVE snaps. Filter to plays where they are on defense, and measure coverage or pressure.',
      'opp|defense':
        'Opponent film for your Defense rows means their OFFENSIVE snaps. Filter to plays where they have the ball, and measure play type, concept or formation.',
      'opp|special':
        'Opponent film for Special Teams means their kicking-game plays. Measure kick type or return direction.',
      'self|offense':
        'Self-scout for Offense means your own offensive snaps. A leak is an unsuccessful play, or any column you choose.',
      'self|defense':
        'Self-scout for Defense means your own defensive snaps. A leak is a successful play by the opponent offense, or any column you choose.',
      'self|special':
        'Self-scout for Special Teams: choose the column that marks a breakdown, such as Missed tackles or Penalty.',
    };
    const targets = this.pbpTargets().map((t) => {
      const req = unit !== 'special' && (t.k === 'down' || t.k === 'dist');
      const val = I.map[t.k] || '';
      const ok = has(val);
      return {
        label: t.label + (req ? ' *' : ''),
        value: val,
        id: 'pbp-' + t.k,
        on: (e) => {
          const v = e.target.value;
          this.setState((s) => ({
            imp: Object.assign({}, s.imp, { map: Object.assign({}, s.imp.map, { [t.k]: v }) }),
          }));
        },
        cls: ok ? 'chip good' : val ? 'chip bad' : req ? 'chip warn' : 'chip',
        status: ok ? 'Matched' : val ? 'No such column' : req ? 'Required' : 'Not used',
      };
    });
    const gbOpts = [
      ['fpos', 'Field position'],
      ['hash', 'Hash'],
      ['pers', 'Personnel'],
      ['form', 'Formation'],
      ['qtr', 'Quarter'],
    ].map((o) => ({
      label: o[1],
      pressed: String(!!(I.gb || {})[o[0]]),
      cls: 'pchip' + ((I.gb || {})[o[0]] ? ' on' : ''),
      pick: () => set({ gb: Object.assign({}, I.gb || {}, { [o[0]]: !(I.gb || {})[o[0]] }) }),
    }));
    const sits = agg ? agg.situations : [];
    const existing = (r) =>
      P.rows.find(
        (x) =>
          x.unit === unit &&
          ((x.importKey && x.importKey === r.key) ||
            String(x.situation || '')
              .trim()
              .toLowerCase() === r.key.toLowerCase()),
      );
    const preview = sits.slice(0, 30).map((s) => {
      const ex = existing(s);
      const pct = s.side && s.side.snaps ? Math.round((s.side.hits / s.side.snaps) * 1000) / 10 : 0;
      const det = Object.keys(s.detail)
        .filter((k) => k !== 'fpos')
        .slice(0, 4)
        .map((k) => this.pdLabel(k, s.detail[k]))
        .join(' · ');
      return {
        label: s.key,
        plays: s.n + ' plays',
        desc: s.side ? s.side.desc : 'No ' + (mode === 'opp' ? 'tendency' : 'leak') + ' measured yet',
        rate: s.side ? s.side.hits + ' of ' + s.side.snaps + ' · ' + pct.toFixed(1) + '%' : '—',
        status: ex ? 'Updates existing row' : 'New row',
        statusCls: ex ? 'chip acc' : 'chip good',
        detail: det,
        hasDetail: !!det,
        sampleCls:
          s.side && s.side.snaps >= (unit === 'special' ? this.num(st.stSample, 6) : this.num(st.odSample, 10))
            ? 'chip good'
            : 'chip warn',
        sampleText: s.side
          ? s.side.snaps >= (unit === 'special' ? this.num(st.stSample, 6) : this.num(st.odSample, 10))
            ? 'Reliable n=' + s.side.snaps
            : 'Small sample n=' + s.side.snaps
          : 'n/a',
      };
    });
    const ready = sits.length > 0 && sits.some((s) => s.side);
    const doImport = () => {
      if (!ready) {
        this.toast('Nothing to import yet. Check the warnings above.');
        return;
      }
      let added = 0,
        updated = 0;
      const fname = I.fileName || 'CSV';
      this.mut((d, p) => {
        sits.forEach((s) => {
          if (!s.side) return;
          let r = p.rows.find(
            (x) =>
              x.unit === unit &&
              ((x.importKey && x.importKey === s.key) ||
                String(x.situation || '')
                  .trim()
                  .toLowerCase() === s.key.toLowerCase()),
          );
          if (!r) {
            r = this.blankRow(unit);
            r.situation = s.key;
            p.rows.push(r);
            added++;
          } else updated++;
          r.importKey = s.key;
          if (mode === 'opp') {
            r.oppDesc = s.side.desc;
            r.oppHits = String(s.side.hits);
            r.oppSnaps = String(s.side.snaps);
          } else {
            r.selfDesc = s.side.desc;
            r.selfHits = String(s.side.hits);
            r.selfSnaps = String(s.side.snaps);
            Object.keys(s.res).forEach((k) => {
              r[k] = s.res[k];
            });
          }
          Object.keys(s.detail).forEach((k) => {
            if (!r[k]) r[k] = s.detail[k];
          });
          if (!r.dd) r.dd = s.dd;
          if (!r.split && s.split) r.split = s.split;
          if (!r.tag) r.tag = 'Imported';
          const line = (mode === 'opp' ? 'Opp film: ' : 'Self-scout: ') + s.n + ' plays from ' + fname;
          r.note = r.note ? (r.note.indexOf(line) >= 0 ? r.note : r.note + ' · ' + line) : line;
        });
      });
      this.toast(
        'Imported: ' +
          added +
          ' new row' +
          (added === 1 ? '' : 's') +
          ', ' +
          updated +
          ' updated in ' +
          this.unitLabel(unit),
      );
    };
    const seg = (opts, cur, fn) =>
      opts.map((o) => ({
        label: o[1],
        pressed: String(cur === o[0]),
        cls: cur === o[0] ? 'on' : '',
        pick: () => fn(o[0]),
      }));
    return {
      loaded: !!parsed,
      notLoaded: !parsed,
      status: parsed
        ? (I.fileName || 'Pasted CSV') + ' · ' + parsed.data.length + ' plays · ' + headers.length + ' columns'
        : 'No file loaded',
      headerList: headers.map((h) => ({ name: h })),
      chooseFile: (e) => {
        const f = e.target.files && e.target.files[0];
        const el = e.target;
        if (!f) return;
        f.text().then((t) => {
          load(t, f.name, false);
          el.value = '';
        });
      },
      loadSample: () => load(this.pbpSample(P.ruleset === 'canadian'), 'sample-play-by-play.csv', true),
      template: () => {
        const t =
          'Game,Qtr,Down,Dist,Yard Ln,Hash,Off Team,Def Team,Score Diff,Play Type,Personnel,Formation,Backfield,Play,Motion,Tempo,Front,Coverage,MOF,Box,Rushers,Pressure,Gain,Success,Missed Tackles,ST Play Type,Kick Type,Hang Time\n' +
          'Week 7,1,1,10,-25,L,US,OPP,0,Run,11,Trips Rt,Shotgun,Inside Zone,N,Huddle,Over,Cover 3,Closed,7,4,4-Man,4,,0,,,\n' +
          'Week 7,1,2,6,-29,M,US,OPP,0,Pass,11,Doubles,Shotgun,Stick,Y,No-Huddle,Nickel,Cover 1,Closed,6,5,Blitz,0,,1,,,\n' +
          'Week 7,1,4,8,-29,R,US,OPP,0,Punt,,,,,,,,,,,,,,,,Punt,Directional,4.3\n';
        this.download('collision-football-play-by-play-template.csv', t, 'text/csv');
        this.toast('Template downloaded');
      },
      clear: () => this.setState({ imp: this.impDefaults() }),
      paste: I.paste,
      setPaste: (e) => this.setState({ imp: Object.assign({}, this.state.imp, { paste: e.target.value }) }),
      usePaste: () => {
        if (!String(I.paste || '').trim()) {
          this.toast('Paste CSV text first');
          return;
        }
        load(I.paste, 'Pasted CSV', false);
      },
      modeOpts: seg(
        [
          ['opp', 'Opponent film → tendency side'],
          ['self', 'Our self-scout → leak side'],
        ],
        mode,
        (m) => pickMU(m, unit),
      ),
      unitOpts: seg(
        [
          ['offense', 'Offense rows'],
          ['defense', 'Defense rows'],
          ['special', 'Special Teams rows'],
        ],
        unit,
        (u) => pickMU(mode, u),
      ),
      hint: hints[mode + '|' + unit],
      filterCol: I.filterCol,
      filterVal: I.filterVal,
      setFilterCol: (e) => set({ filterCol: e.target.value }),
      setFilterVal: (e) => set({ filterVal: e.target.value }),
      filterSummary: agg
        ? has(I.filterCol) && String(I.filterVal || '').trim()
          ? agg.filtered + ' of ' + agg.total + ' plays match the filter'
          : 'No filter. All ' + agg.total + ' plays are used'
        : '',
      targets: targets,
      gbOpts: gbOpts,
      minPlays: I.minPlays,
      setMin: (e) => set({ minPlays: e.target.value }),
      isOpp: mode === 'opp',
      isSelf: mode === 'self',
      tendCol: tendCol,
      setTend: (e) => set({ tendCol: e.target.value }),
      leakOpts:
        unit === 'special'
          ? []
          : seg(
              [
                ['success', 'Success rate'],
                ['column', 'Column rule'],
              ],
              leakRule,
              (r) => set({ leakRule: r }),
            ),
      showLeakSeg: unit !== 'special',
      isColRule: leakRule === 'column',
      isSuccRule: leakRule === 'success',
      succText:
        P.ruleset === 'canadian'
          ? 'A play is successful if it gains 50% of the distance on 1st down, or 100% on 2nd or 3rd down. Goal-to-go uses the yards to the goal line.'
          : 'A play is successful if it gains 40% of the distance on 1st down, 60% on 2nd, or 100% on 3rd or 4th. Goal-to-go uses the yards to the goal line.',
      leakCol: I.leakCol,
      leakVal: I.leakVal,
      setLeakCol: (e) => set({ leakCol: e.target.value }),
      setLeakVal: (e) => set({ leakVal: e.target.value }),
      stats: agg
        ? [
            { label: 'Plays used', value: String(agg.used) },
            { label: 'Situations', value: String(sits.length) },
            { label: 'Below min plays', value: String(agg.skippedMin) },
            {
              label: unit === 'special' ? 'Not ST plays' : 'No down & distance / ST',
              value: String(unit === 'special' ? agg.skippedST : agg.skippedDD + agg.skippedST),
            },
          ]
        : [],
      warnings: agg ? agg.warnings.map((w) => ({ text: w })) : [],
      hasWarnings: !!(agg && agg.warnings.length),
      preview: preview,
      hasPreview: preview.length > 0,
      moreText: sits.length > 30 ? 'Showing 30 of ' + sits.length + ' situations. All of them will be imported.' : '',
      ready: ready,
      notReady: !ready,
      importLabel:
        'Import ' +
        sits.filter((s) => s.side).length +
        ' situation' +
        (sits.filter((s) => s.side).length === 1 ? '' : 's') +
        ' into ' +
        this.unitLabel(unit),
      doImport: doImport,
      nextHint:
        mode === 'opp'
          ? 'Next: switch to "Our self-scout" and import your own snaps. Matching situations fill in the leak side of the same rows.'
          : "Rows now carry your leak rates. Import opponent film too if you haven't yet.",
    };
  }
  stickLabel(v) {
    return { pending: 'Pending', clean: 'Clean', more_rep: '+1 Rep', cut: 'Cut' }[v] || 'Pending';
  }

  levels() {
    return {
      hs: {
        label: 'High School',
        odSample: 8,
        stSample: 5,
        cueLimit: 8,
        maxCap: 2,
        conf: 80,
        blurb:
          'Suggested: sample ≥8 snaps Off/Def and ≥5 ST reps (thinner film), cues ≤8 words, 2 active adjustments, 80% confidence.',
      },
      college: {
        label: 'College',
        odSample: 10,
        stSample: 6,
        cueLimit: 12,
        maxCap: 3,
        conf: 90,
        blurb:
          'Suggested: sample ≥10 snaps Off/Def and ≥6 ST reps, cues ≤12 words, 3 active adjustments, 90% confidence.',
      },
      pro: {
        label: 'Pro',
        odSample: 14,
        stSample: 8,
        cueLimit: 10,
        maxCap: 4,
        conf: 95,
        blurb:
          'Suggested: sample ≥14 snaps Off/Def and ≥8 ST reps (deeper film), cues ≤10 words, 4 active adjustments, 95% confidence.',
      },
      custom: {
        label: 'Custom / All Optional',
        blurb: 'Your own numbers. Nothing is forced, and changing any guardrail by hand switches you here.',
      },
    };
  }

  defaultSits() {
    return [
      { id: 's-3m', label: '3rd & Medium', count: 0, custom: false },
      { id: 's-rz', label: 'Red Zone', count: 0, custom: false },
      { id: 's-bu', label: 'Backed Up', count: 0, custom: false },
      { id: 's-2m', label: '2-Minute / Hurry-Up', count: 0, custom: false },
      { id: 's-4d', label: '4th Down / Short Yardage', count: 0, custom: false },
    ];
  }

  unitMeta(u) {
    return {
      offense: {
        pill: 'Offense Engine',
        title: 'Offensive Self-Scout Leak & Micro-Cue Engine',
        desc: 'Pairs what the opponent defense does in a situation with where our offense leaks in that same situation, then ranks the worst collisions first.',
        opp: 'Opponent defensive tendency',
        self: 'Our offensive leak',
        snapWord: 'snaps',
        ph: {
          sit: 'e.g., 2nd & 7+ (Open Field)',
          opp: 'e.g., Boundary Nickel Blitz',
          self: 'e.g., Free Rusher / Hot Miss',
          call: 'e.g., Tempo Whip / Snag + Half-Slide',
          cue: 'QB/OL: "ID boundary nickel—hot to Whip if he walks down."',
        },
      },
      defense: {
        pill: 'Defense Engine',
        title: 'Defensive Self-Scout Leak & Micro-Cue Engine',
        desc: 'Pairs what the opponent offense does in a situation with where our defense leaks in that same situation, then ranks the worst collisions first.',
        opp: 'Opponent offensive tendency',
        self: 'Our defensive leak',
        snapWord: 'snaps',
        ph: {
          sit: 'e.g., 1st & 10 (Wide Field)',
          opp: 'e.g., Wide-Side Outside Zone',
          self: 'e.g., Edge Spill / Contain Leak',
          call: 'e.g., Under Front + Sam Box Force',
          cue: 'SAM/DE: "Box outside shoulder—force cutback to Will."',
        },
      },
      special: {
        pill: 'Special Teams Engine',
        title: 'Special Teams Collision Engine',
        desc: 'Pairs opponent kicking-game habits with our coverage, return and block-unit leaks. ST samples are smaller, so the threshold is lower.',
        opp: 'Opponent ST tendency',
        self: 'Our ST leak',
        snapWord: 'reps',
        ph: {
          sit: 'e.g., Punt Cover (Midfield)',
          opp: 'e.g., Boundary Return Wall',
          self: 'e.g., Lost Contain / Lane Fits',
          call: 'e.g., Gunner Vice + Force Lever',
          cue: 'Gunners: "Keep outside leverage—break down at 5 yards."',
        },
      },
    }[u];
  }

  blankRow(unit) {
    return {
      id: this.uid(),
      unit: unit,
      situation: '',
      oppDesc: '',
      oppHits: '',
      oppSnaps: '',
      selfDesc: '',
      selfHits: '',
      selfSnaps: '',
      call: '',
      cue: '',
      include: false,
      stick: 'pending',
      bucket: '',
      tag: '',
      note: '',
      dd: '',
      zone: '',
      pers: '',
      split: '',
      cause: '',
      fpos: '',
      hash: '',
      qtr: '',
      scoreSt: '',
      drive: '',
      form: '',
      back: '',
      ptype: '',
      concept: '',
      motion: '',
      tempo: '',
      protect: '',
      front: '',
      cov: '',
      mof: '',
      box: '',
      rush: '',
      pressure: '',
      press: '',
      stType: '',
      kick: '',
      hang: '',
      getoff: '',
      snapT: '',
      retDir: '',
      avgYds: '',
      succ: '',
      expl: '',
      mt: '',
      importKey: '',
      custom: {},
    };
  }

  sampleProfile(rs) {
    const can = rs === 'canadian';
    const R = (
      unit,
      situation,
      oppDesc,
      oppHits,
      oppSnaps,
      selfDesc,
      selfHits,
      selfSnaps,
      call,
      cue,
      include,
      stick,
      bucket,
      tag,
      note,
      pers,
      hash,
    ) => ({
      id: this.uid(),
      unit,
      situation,
      oppDesc,
      oppHits,
      oppSnaps,
      selfDesc,
      selfHits,
      selfSnaps,
      call,
      cue,
      include,
      stick,
      bucket,
      tag,
      note,
      custom: { 'c-pers': pers || '', 'c-hash': hash || '' },
    });
    const rows = can
      ? [
          R(
            'offense',
            '2nd & 7+ (Open Field)',
            'Boundary Nickel Blitz',
            19,
            26,
            'Free Rusher / Hot Breakdown',
            7,
            18,
            'No-Huddle Tempo: Whip / Snag + Half-Slide Boundary Lock',
            'QB/OL: "ID boundary nickel—hot to Whip if he walks down."',
            true,
            'clean',
            's-2m',
            'Protection ID',
            '[Clip IDs]',
            '',
            'Boundary',
          ),
          R(
            'offense',
            '1st & 10 (Middle / Wide)',
            '4-3 Over + Cloud Corner',
            17,
            25,
            'Self-Scout Tell: 82% Run in 21 Pers',
            12,
            14,
            'Waggle Boot / Smash off 21-Personnel Look',
            'QB/Waggle: "Read flat corner—high-low Smash if he squats."',
            true,
            'more_rep',
            '',
            'Tendency breaker',
            '',
            '21',
            'Middle',
          ),
          R(
            'offense',
            'Red Zone (Inside 15)',
            'Press-Man / Zero Look',
            7,
            9,
            'Timing Disruption on Fade / Out',
            4,
            9,
            'Mesh / Rub Pick from Stacked Boundary Bunch',
            'WRs: "Rub inside hip cleanly—snap head around at 5 yards."',
            false,
            'pending',
            's-rz',
            '',
            '',
            '',
            'Boundary',
          ),
          R(
            'defense',
            '1st & 10 (Wide Field)',
            'Wide-Side Outside Zone',
            16,
            24,
            'Edge Spill / Containment Leak',
            6,
            15,
            'Under Front + Sam Box Force',
            'SAM/DE: "Box outside shoulder—force cutback to unblocked Will."',
            true,
            'clean',
            '',
            '',
            '',
            '',
            'Wide',
          ),
          R(
            'defense',
            '2nd & Medium (Trips Wide)',
            '3-Level Flood Concept',
            9,
            12,
            'Late Switch / Seam Bust',
            4,
            11,
            'Quarters Solo / Banjo #2–#3',
            'HB/LB: "Pass #2 vertical—banjo #3 out with flat defender."',
            false,
            'more_rep',
            '',
            '',
            '',
            '',
            'Wide',
          ),
          R(
            'defense',
            '2nd & Long (Empty / 5-Wide)',
            'Quick Screen / RPO Glance',
            5,
            7,
            'Over-Pursuit Upfield',
            3,
            7,
            '3-Man Rush + Spy / Rally',
            'DL/LB: "Hands up in lanes—retrace fast on screen fake."',
            false,
            'pending',
            '',
            '',
            '',
            '',
            '',
          ),
          R(
            'special',
            'Punt Cover (Midfield)',
            'Boundary Return Wall',
            7,
            10,
            'Containment / 5-Yd No-Yards Fouls',
            3,
            9,
            'Boundary Gunner Vice + 5-Yard Halo Brake',
            'Gunners: "Keep outside leverage—breakdown at 5 yards, no halo fouls."',
            true,
            'clean',
            '',
            '',
            '',
            '',
            'Boundary',
          ),
          R(
            'special',
            'Kickoff Return (Deep)',
            'Pooched Kick to Wide Hash',
            6,
            9,
            'Late Front-Wall Drop / Missed Block',
            3,
            8,
            'Wide-Hash Wedge Switch',
            'Front Wall: "Drop on call—seal inside hip of #3/#4 contain."',
            false,
            'more_rep',
            '',
            '',
            '',
            '',
            'Wide',
          ),
          R(
            'special',
            'FG / PAT Block (Hash)',
            'Slow Edge Hinges on Left Wing',
            4,
            5,
            'Offside / Early Jump Penalties',
            2,
            5,
            'Timed Outside Edge Rush + Inside Push',
            'Edge Rush: "Watch ball snap only—rip outside hip of wing."',
            false,
            'pending',
            '',
            '',
            '',
            '',
            '',
          ),
        ]
      : [
          R(
            'offense',
            '3rd & 6–9 (Shotgun)',
            'Boundary Nickel Sim Pressure',
            18,
            24,
            'Free Rusher / Hot Breakdown',
            7,
            17,
            'Tempo Stick / Pivot + Half-Slide Boundary Lock',
            'QB/OL: "ID boundary nickel—hot to Pivot if he walks down."',
            true,
            'clean',
            's-3m',
            'Protection ID',
            '[Clip IDs]',
            '11',
            'Boundary',
          ),
          R(
            'offense',
            '1st & 10 (11 Personnel)',
            '4-2-5 Over + Cloud Corner',
            17,
            25,
            'Self-Scout Tell: 80% Run in Pistol',
            11,
            14,
            'Play-Action Boot / Smash off Duo Look',
            'QB/TE: "Read flat corner—high-low Smash if he squats."',
            true,
            'more_rep',
            '',
            'Tendency breaker',
            '',
            '11',
            'Middle',
          ),
          R(
            'offense',
            'Red Zone (Inside 12)',
            'Press-Man / Cover 0 Blitz',
            6,
            8,
            'Timing Disruption on Fade / Out',
            4,
            8,
            'Mesh / Rub Pick from Stacked Boundary Bunch',
            'WRs: "Rub inside hip cleanly—snap head around at 5 yards."',
            false,
            'pending',
            's-rz',
            '',
            '',
            '11',
            'Boundary',
          ),
          R(
            'defense',
            '1st & 10 (Field Hash)',
            'Wide-Side Outside Zone',
            16,
            24,
            'Edge Spill / Containment Leak',
            6,
            15,
            'Under Front + Sam Box Force',
            'SAM/DE: "Box outside shoulder—force cutback to unblocked Will."',
            true,
            'clean',
            '',
            '',
            '',
            '',
            'Field',
          ),
          R(
            'defense',
            '3rd & Medium (Trips Field)',
            '3-Level Flood Concept',
            10,
            13,
            'Late Switch / Seam Bust',
            4,
            11,
            'Quarters Solo / Banjo #2–#3',
            'Safety/LB: "Pass #2 vertical—banjo #3 out with flat defender."',
            false,
            'more_rep',
            's-3m',
            '',
            '',
            '',
            'Field',
          ),
          R(
            'defense',
            '3rd & Long (Empty / 3x2)',
            'Tunnel Screen / RPO Glance',
            5,
            7,
            'Over-Pursuit Upfield',
            3,
            7,
            '3-Man Rush + Spy / Rally',
            'DL/LB: "Hands up in lanes—retrace fast on screen fake."',
            false,
            'pending',
            '',
            '',
            '',
            '',
            '',
          ),
          R(
            'special',
            'Punt Cover (Midfield)',
            'Boundary Return Wall',
            7,
            10,
            'Lost Outside Contain / Lane Integrity',
            3,
            9,
            'Boundary Gunner Vice + Force Lever',
            'Gunners: "Keep outside leverage—force returner back inside to pursuit."',
            true,
            'clean',
            '',
            '',
            '',
            '',
            'Boundary',
          ),
          R(
            'special',
            'Kickoff Return (Deep)',
            'Sky Kick to Field Numbers',
            6,
            9,
            'Late Front-Wall Drop / Missed Block',
            3,
            8,
            'Field-Hash Wedge Switch',
            'Front Wall: "Drop on call—seal inside hip of #3/#4 contain."',
            false,
            'more_rep',
            '',
            '',
            '',
            '',
            'Field',
          ),
          R(
            'special',
            'FG / PAT Block (Hash)',
            'Slow Edge Hinges on Left Wing',
            4,
            5,
            'Offside / Early Jump Penalties',
            2,
            5,
            'Timed Outside Edge Rush + Inside Push',
            'Edge Rush: "Watch ball snap only—rip outside hip of wing."',
            false,
            'pending',
            '',
            '',
            '',
            '',
            '',
          ),
        ];
    const ctx = can
      ? [
          ['2nd & 7+', 'Boundary', 'No-huddle tempo', 'opp', 'exec', 'Trips'],
          ['1st & 10', 'Middle', '21 pers', 'tell', 'scheme', 'Pro waggle'],
          ['Goal-to-go', 'Red zone', 'Bunch', 'rz', 'exec', 'Stack bunch'],
          ['1st & 10', 'Wide', 'Base', 'opp', 'scheme', ''],
          ['2nd & Medium', 'Wide', 'Trips', 'opp', 'exec', ''],
          ['2nd & Long', 'Field', 'Empty', 'late', 'fatigue', ''],
          ['Punt', 'Boundary', 'Punt cover', 'opp', 'exec', ''],
          ['Kickoff', 'Wide', 'KR', 'opp', 'scheme', ''],
          ['FG / PAT', 'Hash', 'FG block', 'opp', 'exec', ''],
        ]
      : [
          ['3rd & 6–9', 'Boundary', '11 pers · Shotgun', 'late', 'exec', 'Trips'],
          ['1st & 10', 'Middle', '11 pers · Pistol', 'tell', 'scheme', 'Pistol'],
          ['Goal-to-go', 'Red zone', '11 pers · Bunch', 'rz', 'exec', 'Stack bunch'],
          ['1st & 10', 'Field', 'Base', 'opp', 'scheme', ''],
          ['3rd & Medium', 'Field', 'Trips', 'late', 'exec', ''],
          ['3rd & Long', 'Field', 'Empty', 'late', 'fatigue', ''],
          ['Punt', 'Boundary', 'Punt cover', 'opp', 'exec', ''],
          ['Kickoff', 'Field', 'KR', 'opp', 'scheme', ''],
          ['FG / PAT', 'Hash', 'FG block', 'opp', 'exec', ''],
        ];
    rows.forEach((r, i) => {
      const c = ctx[i] || [];
      r.dd = c[0] || '';
      r.zone = c[1] || '';
      r.pers = c[2] || '';
      r.split = c[3] || '';
      r.cause = c[4] || '';
      r.custom = { 'c-form': c[5] || '' };
    });
    const pd = can
      ? [
          { back: 'gun', ptype: 'pass', tempo: 'nohuddle', pressure: 'blitz', front: 'Nickel', fpos: 'own' },
          {
            back: 'uc',
            ptype: 'pa',
            form: 'Pro / 21',
            front: '4-3 Over',
            cov: 'Cloud corner',
            mof: 'open',
            drive: 'open',
          },
          {
            ptype: 'pass',
            form: 'Stack bunch',
            cov: 'Press-man / Cover 0',
            mof: 'zero',
            pressure: 'blitz',
            press: 'press',
            fpos: 'rz',
          },
          { ptype: 'run', concept: 'Outside zone', front: 'Under', fpos: 'mid' },
          { ptype: 'pass', concept: 'Flood', form: 'Trips', cov: 'Quarters', mof: 'open' },
          { ptype: 'screen', back: 'empty', concept: 'Quick screen / RPO glance', pressure: 'three', scoreSt: 'up9' },
          { stType: 'punt', kick: 'directional', retDir: 'L', fpos: 'mid' },
          { stType: 'kor', kick: 'sky' },
          { stType: 'fgb' },
        ]
      : [
          { back: 'gun', ptype: 'pass', pressure: 'sim', front: 'Nickel', fpos: 'own' },
          {
            back: 'pistol',
            ptype: 'pa',
            form: '11 / Pistol',
            front: '4-2-5 Over',
            cov: 'Cloud corner',
            mof: 'open',
            drive: 'open',
          },
          {
            ptype: 'pass',
            form: 'Stack bunch',
            cov: 'Cover 0',
            mof: 'zero',
            pressure: 'blitz',
            press: 'press',
            fpos: 'rz',
          },
          { ptype: 'run', concept: 'Outside zone', front: 'Under', fpos: 'mid' },
          { ptype: 'pass', concept: 'Flood', form: 'Trips', cov: 'Quarters', mof: 'open' },
          { ptype: 'screen', back: 'empty', concept: 'Tunnel screen / RPO glance', pressure: 'three', scoreSt: 'up9' },
          { stType: 'punt', kick: 'directional', retDir: 'L', fpos: 'mid' },
          { stType: 'kor', kick: 'sky' },
          { stType: 'fgb' },
        ];
    rows.forEach((r, i) => {
      const base = this.blankRow(r.unit);
      Object.keys(base).forEach((k) => {
        if (r[k] === undefined) r[k] = base[k];
      });
      Object.assign(r, pd[i] || {});
    });
    const W = (group, unit, repCap, load, hsr, contacts, contactCap, acwr, rpe, note) => ({
      id: this.uid(),
      group,
      unit,
      repCap,
      load,
      hsr,
      contacts,
      contactCap,
      acwr,
      rpe,
      note,
    });
    return {
      id: can ? 'p-can' : 'p-ame',
      name: can ? 'Sample Opponent · 12-Man' : 'Sample Opponent · 11-Man',
      ruleset: rs,
      config: { offMin: 12, defMin: 12, stMin: 6, odPace: 35, stPace: 45 },
      rows: rows,
      situations: this.defaultSits(),
      workload: [
        W('QB', 'offense', '24', '', '', '64', '80', '1.1', '6', 'Throw count'),
        W('OL', 'offense', '18', '', '', '22', '30', '1.0', '7', ''),
        W('WR / SB', 'offense', '24', '', '420', '', '', '1.6', '7', 'HSR spike after Tuesday'),
        W('DL / LB', 'defense', '22', '', '', '26', '24', '1.3', '8', 'Thud only'),
        W('Cover unit', 'special', '10', '', '260', '', '', '0.9', '5', ''),
      ],
      ledger: [
        {
          id: this.uid(),
          type: 'opp',
          situation: can ? '2nd & 7+' : '3rd & 6–9',
          desc: 'Boundary nickel walks down pre-snap',
          count: can ? '19' : '18',
          snaps: can ? '26' : '24',
          source: '[Clip IDs]',
          note: '',
        },
        {
          id: this.uid(),
          type: 'self',
          situation: '1st & 10',
          desc: can ? 'Run tell out of 21 personnel' : 'Run tell out of pistol',
          count: can ? '12' : '11',
          snaps: '14',
          source: '[Clip IDs]',
          note: 'Break it with boot',
        },
        {
          id: this.uid(),
          type: 'exec',
          situation: 'Punt Cover',
          desc: can ? '5-yd halo / no-yards fouls' : 'Lost outside contain',
          count: '3',
          snaps: '9',
          source: '',
          note: '',
        },
      ],
    };
  }

  seed() {
    return {
      v: 1,
      level: 'college',
      settings: { odSample: 10, stSample: 6, cueLimit: 12, maxCap: 3, weight: true, conf: 90 },
      modules: { situational: true, workload: true, ledger: true, playdata: true },
      columns: [{ id: 'c-form', name: 'Formation', type: 'text' }],
      activeId: 'p-can',
      profiles: [this.sampleProfile('canadian'), this.sampleProfile('american')],
    };
  }

  normProfile(p) {
    return {
      id: p.id || this.uid(),
      name: p.name || 'Opponent',
      ruleset: p.ruleset === 'american' ? 'american' : 'canadian',
      config: Object.assign({ offMin: 12, defMin: 12, stMin: 6, odPace: 35, stPace: 45 }, p.config || {}),
      rows: (Array.isArray(p.rows) ? p.rows : []).map((r) =>
        Object.assign(this.blankRow(r.unit || 'offense'), r, { custom: r.custom || {} }),
      ),
      situations: Array.isArray(p.situations) ? p.situations : this.defaultSits(),
      workload: Array.isArray(p.workload) ? p.workload : [],
      ledger: Array.isArray(p.ledger) ? p.ledger : [],
    };
  }

  normalize(d) {
    if (!d || !Array.isArray(d.profiles) || !d.profiles.length) return null;
    const out = {
      v: 1,
      level: d.level || 'custom',
      settings: Object.assign(
        { odSample: 10, stSample: 6, cueLimit: 12, maxCap: 3, weight: true, conf: 90 },
        d.settings || {},
      ),
      modules: Object.assign({ situational: true, workload: true, ledger: true, playdata: true }, d.modules || {}),
      columns: Array.isArray(d.columns) ? d.columns : [],
      profiles: d.profiles.map((p) => this.normProfile(p)),
    };
    out.activeId = out.profiles.some((p) => p.id === d.activeId) ? d.activeId : out.profiles[0].id;
    return out;
  }

  prof(d) {
    return d.profiles.find((p) => p.id === d.activeId) || d.profiles[0];
  }

  persist() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state.data));
    } catch (e) {}
  }

  // Apply an edit to a deep copy of the data right away (not in a deferred
  // updater), so handlers can read results such as import counts after calling
  // it. `_pending` keeps several edits in one event from overwriting each other.
  mut(fn) {
    const d = JSON.parse(JSON.stringify(this._pending || this.state.data));
    fn(d, this.prof(d));
    this._pending = d;
    this.setState({ data: d }, () => {
      this._pending = null;
      this.persist();
    });
  }

  toast(msg) {
    clearTimeout(this._t);
    this.setState({ toast: msg });
    this._t = setTimeout(() => this.setState({ toast: '' }), 2600);
  }

  setRow(id, k, v) {
    this.mut((d, p) => {
      const r = p.rows.find((x) => x.id === id);
      if (r) r[k] = v;
    });
  }
  rowHandler(id, k, isCheck) {
    return (e) => {
      const v = isCheck ? e.target.checked : e.target.value;
      this.setRow(id, k, v);
    };
  }
  customHandler(id, cid) {
    return (e) => {
      const v = e.target.value;
      this.mut((d, p) => {
        const r = p.rows.find((x) => x.id === id);
        if (r) {
          r.custom = r.custom || {};
          r.custom[cid] = v;
        }
      });
    };
  }
  listHandler(list, id, k) {
    return (e) => {
      const v = e.target.value;
      this.mut((d, p) => {
        const it = p[list].find((x) => x.id === id);
        if (it) it[k] = v;
      });
    };
  }

  compile(P, st) {
    const c = P.config;
    const n = (v, lo, d) => Math.max(lo, Math.floor(this.num(v, d)));
    const offMin = n(c.offMin, 0, 0),
      defMin = n(c.defMin, 0, 0),
      stMin = n(c.stMin, 0, 0);
    const odPace = n(c.odPace, 10, 35),
      stPace = n(c.stPace, 10, 45);
    const cap = n(st.maxCap, 1, 3);
    const units = {
      offense: { label: 'Offense', minutes: offMin, pace: odPace },
      defense: { label: 'Defense', minutes: defMin, pace: odPace },
      special: { label: 'Special Teams', minutes: stMin, pace: stPace },
    };
    const checked = P.rows
      .filter((r) => r.include)
      .map((r) => Object.assign({}, r, { score: this.rankScore(r, st) }))
      .sort((a, b) => b.score - a.score);
    const active = [],
      parked = [];
    checked.forEach((r) => {
      const u = units[r.unit] || units.offense;
      if (r.stick === 'cut') parked.push(Object.assign({}, r, { reason: 'Cut after practice' }));
      else if (u.minutes <= 0) parked.push(Object.assign({}, r, { reason: 'No period minutes' }));
      else if (active.length < cap) active.push(r);
      else parked.push(Object.assign({}, r, { reason: 'Over ' + cap + '-adjustment cap' }));
    });
    const blocks = [];
    const assigned = { offense: 0, defense: 0, special: 0 };
    let cursor = 0;
    ['offense', 'defense', 'special'].forEach((key) => {
      const items = active.filter((x) => x.unit === key);
      const u = units[key];
      if (!items.length || u.minutes === 0) return;
      const totalReps = Math.max(1, Math.floor((u.minutes * 60) / u.pace));
      const weightSum = items.reduce((s, x) => s + Math.max(1, x.score), 0);
      let repsA = 0,
        minsA = 0;
      items.forEach((it, i) => {
        const last = i === items.length - 1;
        const w = Math.max(1, it.score) / weightSum;
        const reps = last ? Math.max(1, totalReps - repsA) : Math.max(1, Math.round(totalReps * w));
        repsA += reps;
        const mins = last ? Math.max(1, u.minutes - minsA) : Math.max(1, Math.round(u.minutes * w));
        minsA += mins;
        const start = cursor,
          end = cursor + mins;
        cursor = end;
        assigned[key] += reps;
        blocks.push(
          Object.assign({}, it, {
            unitLabel: u.label,
            lockedReps: reps,
            clockWindow: start + ':00 – ' + end + ':00 (' + mins + 'm)',
            clockShort: start + '–' + end + ' min',
          }),
        );
      });
    });
    const capacity = ['offense', 'defense', 'special'].map((key) => {
      const u = units[key];
      const reps = u.minutes > 0 ? Math.floor((u.minutes * 60) / u.pace) : 0;
      const nActive = active.filter((x) => x.unit === key).length;
      return {
        key: key,
        label: u.label,
        cls: 'u-' + key,
        assigned: assigned[key],
        math: u.minutes + ' min × 60 ÷ ' + u.pace + 's = ' + reps + ' reps',
        fill: (u.minutes > 0 && nActive ? 100 : 0) + '%',
        status:
          u.minutes <= 0
            ? 'No period time. Rows for this unit get parked.'
            : nActive
              ? nActive + ' active adjustment' + (nActive > 1 ? 's' : '') + ' share ' + reps + ' reps'
              : reps + ' reps open, nothing active yet',
      };
    });
    const totalReps = blocks.reduce((s, b) => s + b.lockedReps, 0);
    return { blocks, active, parked, cap, capacity, assigned, totalMin: offMin + defMin + stMin, totalReps };
  }

  tagLine(r, cols) {
    const bits = [r.dd, r.zone, r.pers, this.splitLabel(r.split), this.causeLabel(r.cause)].filter(Boolean);
    if (r.tag) bits.push(r.tag);
    cols.forEach((c) => {
      const v = (r.custom || {})[c.id];
      if (v !== undefined && v !== '') bits.push(c.name + ': ' + v);
    });
    if (r.note) bits.push('Film: ' + r.note);
    return bits.join(' · ');
  }

  stickOpts(r) {
    return [
      ['pending', 'Pending'],
      ['clean', 'Clean'],
      ['more_rep', '+1 Rep'],
      ['cut', 'Cut'],
    ].map((o) => ({
      label: o[1],
      pressed: String(r.stick === o[0]),
      cls: r.stick === o[0] ? 'on st-' + o[0] : '',
      pick: () => this.setRow(r.id, 'stick', o[0]),
    }));
  }

  slug(s) {
    return (
      (s || 'profile')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '') || 'profile'
    );
  }

  download(name, text, mime) {
    try {
      const blob = new Blob([text], { type: mime });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = name;
      a.style.display = 'none';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 2000);
    } catch (e) {}
  }

  buildCSV() {
    const D = this.state.data,
      P = this.prof(D),
      comp = this.compile(P, D.settings),
      cols = D.columns;
    const q = (v) => '"' + String(v === undefined || v === null ? '' : v).replace(/"/g, '""') + '"';
    const head = [
      'Profile',
      'Ruleset',
      'Status',
      'Unit',
      'Clock Window',
      'Locked Reps',
      'Situation',
      'Scout Look (Card Line)',
      'Call / Adjustment',
      'Player Cue',
      'Raw Score',
      'Weighted Score',
      'Sample',
      'Down & Distance',
      'Field Zone / Hash',
      'Personnel / Tempo',
      'Game Script / Split',
      'Root Cause',
      'Tag / Metric',
      'Film / Scouting Note',
    ].concat(
      cols.map((c) => c.name),
      this.pdDefs().map((d) => d.label),
      ['Did It Stick?'],
    );
    const line = (r, status, clock, reps) => {
      const s = this.sample(r, D.settings);
      return [
        P.name,
        P.ruleset === 'canadian' ? '12-Man Canadian' : '11-Man American',
        status,
        this.unitLabel(r.unit),
        clock,
        reps,
        r.situation,
        r.oppDesc,
        r.call,
        r.cue,
        this.score(r).toFixed(1),
        this.wscore(r, D.settings).toFixed(1),
        s.ok ? 'Reliable' : 'Small Sample / Film Check',
        r.dd,
        r.zone,
        r.pers,
        this.splitLabel(r.split),
        this.causeLabel(r.cause),
        r.tag,
        r.note,
      ]
        .concat(
          cols.map((c) => (r.custom || {})[c.id] || ''),
          this.pdDefs().map((d) => this.pdLabel(d.k, r[d.k])),
          [this.stickLabel(r.stick)],
        )
        .map(q)
        .join(',');
    };
    const out = [head.map(q).join(',')];
    comp.blocks.forEach((b) => out.push(line(b, 'Active', b.clockWindow, b.lockedReps)));
    comp.parked.forEach((p) => out.push(line(p, 'Parked: ' + p.reason, '', 0)));
    return out.join('\n');
  }

  importJSON(text) {
    let parsed = null;
    try {
      parsed = JSON.parse(text);
    } catch (e) {
      parsed = null;
    }
    if (parsed && Array.isArray(parsed.profiles)) {
      const d = this.normalize(parsed);
      if (d) {
        this._pending = null;
        this.setState({ data: d, importText: '', view: 'offense' }, () => this.persist());
        this.toast('Backup restored: ' + d.profiles.length + ' profile(s)');
        return;
      }
    }
    if (parsed && Array.isArray(parsed.rows)) {
      const p = this.normProfile(Object.assign({}, parsed, { id: this.uid() }));
      this.mut((d) => {
        d.profiles.push(p);
        d.activeId = p.id;
      });
      this.setState({ importText: '' });
      this.toast('Profile imported: ' + p.name);
      return;
    }
    this.toast("That isn't a compiler backup");
  }

  renderVals() {
    const S = this.state,
      D = S.data,
      P = this.prof(D),
      st = D.settings;
    const dark = S.dark === null ? (this.props.dark ?? true) : S.dark;
    const mods = D.modules;
    let view = S.view;
    if (
      (view === 'callsheet' && !mods.situational) ||
      (view === 'workload' && !mods.workload) ||
      (view === 'ledger' && !mods.ledger)
    )
      view = 'compiler';
    const comp = this.compile(P, st);
    const L = this.levels();
    const cols = D.columns;
    const go = (v) => () => this.setState({ view: v });
    const weightOn = st.weight !== false;
    const confN = this.num(st.conf, 90);

    const blindAll = P.rows.map((r) => ({
      r: r,
      ws: this.rankScore(r, st),
      raw: this.score(r),
      smp: this.sample(r, st),
    }));
    const totalW = blindAll.reduce((s, x) => s + x.ws, 0) || 1;
    const bucketName = (id) => {
      const b = P.situations.find((x) => x.id === id);
      return b ? b.label : '';
    };
    const topBlind = blindAll
      .slice()
      .sort((a, b) => b.ws - a.ws)
      .slice(0, 5)
      .map((x, i) => ({
        rank: '#' + (i + 1),
        uCls: 'u-' + x.r.unit,
        unitLabel: this.unitLabel(x.r.unit),
        situation: x.r.situation || '(no situation)',
        call: x.r.call,
        scoreText: x.ws.toFixed(1),
        rawText: weightOn ? 'raw ' + x.raw.toFixed(1) : 'raw score',
        sampleCls: x.smp.ok ? 'chip good' : 'chip warn',
        sampleText: x.smp.ok ? 'n=' + x.smp.min + ' reliable' : 'Small Sample / Film Check',
        tags: [this.splitLabel(x.r.split), this.causeLabel(x.r.cause), x.r.dd, x.r.zone, x.r.pers]
          .filter(Boolean)
          .map((t) => ({ label: t })),
        linkText: x.r.bucket ? 'Call sheet: ' + bucketName(x.r.bucket) : 'No call-sheet link',
        toggle: () => this.setRow(x.r.id, 'include', !x.r.include),
        toggleLabel: x.r.include ? 'In script ✓ · remove' : 'Add to script',
      }));
    const dims = [
      { label: 'Root cause', get: (r) => this.causeLabel(r.cause) },
      { label: 'Game script / split type', get: (r) => this.splitLabel(r.split) },
      { label: 'Field side / zone', get: (r) => (r.zone || '').trim() },
      { label: 'Personnel', get: (r) => (r.pers || '').trim() },
      { label: 'Down & distance', get: (r) => (r.dd || '').trim() },
    ].concat(
      mods.playdata
        ? ['fpos', 'scoreSt', 'drive', 'ptype', 'back', 'tempo', 'pressure', 'mof', 'form', 'stType'].map((k) => ({
            label: (this.pdDefs().find((d) => d.k === k) || {}).label,
            optional: true,
            get: (r) => this.pdLabel(k, r[k]).trim(),
          }))
        : [],
    );
    let flagCount = 0,
      headline = null;
    const clusters = dims.map((dm) => {
      const g = {};
      blindAll.forEach((x) => {
        const v = dm.get(x.r);
        if (!v) return;
        const key = v.toLowerCase();
        if (!g[key]) g[key] = { label: v, count: 0, w: 0 };
        g[key].count += 1;
        g[key].w += x.ws;
      });
      const groups = Object.keys(g)
        .map((k) => g[k])
        .sort((a, b) => b.w - a.w)
        .map((x) => {
          const share = Math.round((x.w / totalW) * 100);
          const flag = x.count >= 2 && share >= 30;
          if (flag) {
            flagCount += 1;
            if (!headline || share > headline.share)
              headline = { share: share, label: x.label, count: x.count, dim: dm.label };
          }
          return {
            label: x.label,
            count: x.count + ' row' + (x.count === 1 ? '' : 's'),
            share: share + '%',
            fill: Math.min(100, share) + '%',
            flag: flag,
          };
        });
      const tagged = blindAll.filter((x) => dm.get(x.r)).length;
      return {
        label: dm.label,
        optional: !!dm.optional,
        groups: groups,
        empty: groups.length === 0,
        coverage: tagged + ' of ' + blindAll.length + ' rows tagged',
      };
    });
    const blind = {
      top: topBlind,
      clusters: clusters.filter((c) => !(c.optional && c.empty)),
      flagCount: flagCount,
      noRows: blindAll.length === 0,
      hasHeadline: !!headline,
      headline: headline
        ? headline.label +
          ' (' +
          headline.dim.toLowerCase() +
          ') carries ' +
          headline.share +
          '% of the ' +
          (weightOn ? 'weighted ' : '') +
          'collision score across ' +
          headline.count +
          ' rows.'
        : '',
    };

    const unitCount = (u) => {
      const rs = P.rows.filter((r) => r.unit === u);
      return rs.length + ' · ' + rs.filter((r) => r.include).length + ' in';
    };
    const tabs = [
      { id: 'offense', label: 'Offense', meta: unitCount('offense'), u: 'u-offense' },
      { id: 'defense', label: 'Defense', meta: unitCount('defense'), u: 'u-defense' },
      { id: 'special', label: 'Special Teams', meta: unitCount('special'), u: 'u-special' },
      { id: 'blind', label: 'Blind Spots', meta: flagCount + ' flagged', u: 'u-blind' },
      { id: 'compiler', label: 'Practice Compiler', meta: comp.active.length + '/' + comp.cap, u: 'u-compiler' },
      { id: 'import', label: 'Import CSV', meta: S.imp.text ? 'loaded' : 'play-by-play', u: 'u-compiler' },
    ];
    if (mods.situational)
      tabs.push({ id: 'callsheet', label: 'Call Sheet', meta: String(P.situations.length), u: 'u-module' });
    if (mods.workload) tabs.push({ id: 'workload', label: 'Workload', meta: String(P.workload.length), u: 'u-module' });
    if (mods.ledger)
      tabs.push({ id: 'ledger', label: 'Self-Scout Ledger', meta: String(P.ledger.length), u: 'u-module' });
    tabs.forEach((t) => {
      t.cls = 'tab ' + t.u + (view === t.id ? ' on' : '');
      t.current = view === t.id ? 'page' : 'false';
      t.go = go(t.id);
    });

    const isUnit = ['offense', 'defense', 'special'].indexOf(view) >= 0;
    const unitKey = isUnit ? view : 'offense';
    const meta = this.unitMeta(unitKey);
    const unitRowsRaw = P.rows.filter((r) => r.unit === unitKey);
    const ranked = unitRowsRaw.map((r) => ({ id: r.id, s: this.rankScore(r, st) })).sort((a, b) => b.s - a.s);
    const rawRanked = unitRowsRaw.map((r) => ({ id: r.id, s: this.score(r) })).sort((a, b) => b.s - a.s);
    const cueLimit = Math.max(1, Math.floor(this.num(st.cueLimit, 12)));
    const bucketDefs = P.situations;

    const rows = unitRowsRaw.map((r) => {
      const raw = this.score(r);
      const sc = this.rankScore(r, st);
      const rank = ranked.findIndex((x) => x.id === r.id) + 1;
      const rawRank = rawRanked.findIndex((x) => x.id === r.id) + 1;
      const smp = this.sample(r, st);
      const w = this.words(r.cue);
      const on = {};
      [
        'situation',
        'oppDesc',
        'oppHits',
        'oppSnaps',
        'selfDesc',
        'selfHits',
        'selfSnaps',
        'call',
        'cue',
        'tag',
        'note',
        'dd',
        'zone',
        'pers',
        'split',
        'cause',
      ]
        .concat(this.pdDefs().map((d) => d.k))
        .forEach((k) => {
          on[k] = this.rowHandler(r.id, k);
        });
      const pdKeys = this.pdKeysFor(unitKey);
      const pdFilled = pdKeys.filter((k) => r[k] !== undefined && r[k] !== null && String(r[k]).trim() !== '').length;
      on.include = this.rowHandler(r.id, 'include', true);
      return Object.assign({}, r, {
        showPD: !!mods.playdata,
        showOD: unitKey !== 'special',
        showST: unitKey === 'special',
        offLookLabel: unitKey === 'offense' ? 'Our offense look' : 'Their offense look',
        defLookLabel: unitKey === 'offense' ? 'Their defense look' : 'Our defense look',
        pdCount: pdFilled + ' of ' + pdKeys.length + ' filled',
        on: on,
        ph: meta.ph,
        oppLabel: meta.opp,
        selfLabel: meta.self,
        snapWord: meta.snapWord,
        oppPctText: this.pct(r.oppHits, r.oppSnaps).toFixed(1) + '%',
        selfPctText: this.pct(r.selfHits, r.selfSnaps).toFixed(1) + '%',
        scoreText: sc.toFixed(1),
        scoreLabel: weightOn ? 'Weighted score' : 'Priority score',
        rawText: weightOn ? 'raw ' + raw.toFixed(1) : 'Opp % × Leak %',
        hasShift: weightOn && rawRank !== rank,
        shiftText: 'Raw #' + rawRank + ' → weighted #' + rank,
        shiftCls: rank > rawRank ? 'chip warn' : 'chip good',
        rankLabel: '#' + rank,
        rankAria: 'Collision rank ' + rank,
        rankCls: rank <= 3 && sc > 0 ? 'rank top' : 'rank',
        sampleCls: smp.ok ? 'chip good' : 'chip warn',
        sampleText: smp.ok
          ? 'Reliable · n=' + smp.min + ' ' + meta.snapWord
          : 'Small Sample / Film Check · n=' + smp.min + ' < ' + smp.thr,
        cueId: 'cue-' + r.id,
        cueCls: w > cueLimit ? 'chip bad' : w === 0 ? 'chip' : 'chip good',
        cueText:
          w > cueLimit ? w + ' / ' + cueLimit + ' words, trim ' + (w - cueLimit) : w + ' / ' + cueLimit + ' words',
        remove: () => {
          this.mut((d, p) => {
            p.rows = p.rows.filter((x) => x.id !== r.id);
          });
          this.toast('Row deleted');
        },
        customFields: cols.map((c) => ({
          name: c.name || 'Untitled',
          type: c.type === 'number' ? 'number' : 'text',
          cls: c.type === 'number' ? 'num' : '',
          value: (r.custom || {})[c.id] ?? '',
          on: this.customHandler(r.id, c.id),
        })),
        showBuckets: !!mods.situational,
        buckets: bucketDefs.map((b) => ({
          label: b.label,
          pressed: String(r.bucket === b.id),
          cls: 'pchip' + (r.bucket === b.id ? ' on' : ''),
          pick: () => this.setRow(r.id, 'bucket', r.bucket === b.id ? '' : b.id),
        })),
      });
    });

    const F = S.filt || { split: '', cause: '', q: '' };
    const qq = (F.q || '').trim().toLowerCase();
    const shownRows = rows.filter(
      (r) =>
        (!F.split || r.split === F.split) &&
        (!F.cause || r.cause === F.cause) &&
        (!qq ||
          [r.dd, r.zone, r.pers, r.tag, r.situation, r.note, r.form, r.concept, r.front, r.cov]
            .concat(Object.values(r.custom || {}))
            .join(' ')
            .toLowerCase()
            .indexOf(qq) >= 0),
    );
    const setF = (patch) => this.setState({ filt: Object.assign({}, F, patch) });
    const chipList = (opts, key) =>
      [{ id: '', label: 'All' }].concat(opts).map((o) => ({
        label: o.label,
        pressed: String(F[key] === o.id),
        cls: 'pchip' + (F[key] === o.id ? ' on' : ''),
        pick: () => setF({ [key]: o.id }),
      }));
    const filt = {
      q: F.q,
      setQ: (e) => setF({ q: e.target.value }),
      splits: chipList(this.splitOpts(), 'split'),
      causes: chipList(this.causeOpts(), 'cause'),
      active: !!(F.split || F.cause || qq),
      clear: () => setF({ split: '', cause: '', q: '' }),
      summary: 'Showing ' + shownRows.length + ' of ' + rows.length + ' rows',
    };

    const decorate = (b) =>
      Object.assign({}, b, {
        uCls: 'u-' + b.unit,
        scoreText: (b.score !== undefined ? b.score : this.rankScore(b, st)).toFixed(1),
        unitLabel: this.unitLabel(b.unit),
        tagLine: this.tagLine(b, cols),
        stickOpts: this.stickOpts(b),
        drop: () => this.setRow(b.id, 'include', false),
      });
    const compOut = {
      totalMin: comp.totalMin,
      totalReps: comp.totalReps,
      ratio: comp.active.length + ' / ' + comp.cap,
      capacity: comp.capacity,
      blocks: comp.blocks.map(decorate),
      parked: comp.parked.map(decorate),
      hasParked: comp.parked.length > 0,
      noBlocks: comp.blocks.length === 0,
    };

    const levelList = ['hs', 'college', 'pro', 'custom'].map((k) => ({
      label: L[k].label,
      pressed: String(D.level === k),
      cls: D.level === k ? 'on' : '',
      pick: () =>
        this.mut((d) => {
          d.level = k;
          if (k !== 'custom') {
            const x = L[k];
            d.settings = {
              odSample: x.odSample,
              stSample: x.stSample,
              cueLimit: x.cueLimit,
              maxCap: x.maxCap,
              weight: d.settings.weight !== false,
              conf: x.conf,
            };
          }
        }),
    }));
    const setOn = {};
    ['odSample', 'stSample', 'cueLimit', 'maxCap'].forEach((k) => {
      setOn[k] = (e) => {
        const v = e.target.value;
        this.mut((d) => {
          d.settings[k] = v;
          d.level = 'custom';
        });
      };
    });
    const cfgOn = {};
    ['offMin', 'defMin', 'stMin', 'odPace', 'stPace'].forEach((k) => {
      cfgOn[k] = (e) => {
        const v = e.target.value;
        this.mut((d, p) => {
          p.config[k] = v;
        });
      };
    });

    const moduleDefs = [
      {
        k: 'situational',
        label: 'Situational & Game-Day Call Sheet',
        desc: 'Situation counters with the linked calls and cues',
      },
      {
        k: 'workload',
        label: 'GPS / Workload & Load Cap',
        desc: 'Load, HSR, throw/contact counts and ACWR/RPE checked against scripted reps',
      },
      {
        k: 'ledger',
        label: 'Self-Scout & Film Ledger',
        desc: 'Tendency log plus the post-practice "Did it stick?" check',
      },
      {
        k: 'playdata',
        label: 'Detailed play-data fields',
        desc: 'Hash, field position, quarter, score, drive, formation, front, coverage, pressure, ST timing and results on each row',
      },
    ];
    const moduleList = moduleDefs.map((m) => ({
      label: m.label,
      desc: m.desc,
      checked: String(!!mods[m.k]),
      toggle: () =>
        this.mut((d) => {
          d.modules[m.k] = !d.modules[m.k];
        }),
    }));
    const modsOn = moduleDefs.filter((m) => mods[m.k]).length;

    const columns = cols.map((c) => ({
      name: c.name,
      rename: (e) => {
        const v = e.target.value;
        this.mut((d) => {
          const x = d.columns.find((y) => y.id === c.id);
          if (x) x.name = v;
        });
      },
      textCls: c.type !== 'number' ? 'on' : '',
      numCls: c.type === 'number' ? 'on' : '',
      asText: () =>
        this.mut((d) => {
          const x = d.columns.find((y) => y.id === c.id);
          if (x) x.type = 'text';
        }),
      asNum: () =>
        this.mut((d) => {
          const x = d.columns.find((y) => y.id === c.id);
          if (x) x.type = 'number';
        }),
      remove: () => {
        this.mut((d) => {
          d.columns = d.columns.filter((y) => y.id !== c.id);
        });
        this.toast('Column removed');
      },
    }));

    const sits = P.situations.map((s) => {
      const sugMap = { rz: 's-rz', twomin: 's-2m', late: 's-3m' };
      const byScore = (a, b) => this.rankScore(b, st) - this.rankScore(a, st);
      const linked = P.rows
        .filter((r) => r.bucket === s.id)
        .sort(byScore)
        .map((r) => ({
          uCls: 'u-' + r.unit,
          unitLabel: this.unitLabel(r.unit),
          call: r.call || '(no call yet)',
          cue: r.cue,
          status: this.rankScore(r, st).toFixed(1) + ' · ' + (r.include ? 'In script' : 'Not scripted'),
        }));
      const suggested = P.rows
        .filter((r) => r.bucket !== s.id && sugMap[r.split] === s.id)
        .sort(byScore)
        .map((r) => ({
          situation: r.situation || '(no situation)',
          splitLabel: this.splitLabel(r.split),
          scoreText: this.rankScore(r, st).toFixed(1),
          link: () => this.setRow(r.id, 'bucket', s.id),
        }));
      return {
        label: s.label,
        count: s.count || 0,
        custom: !!s.custom,
        linked: linked,
        suggested: suggested,
        empty: linked.length === 0 && suggested.length === 0,
        incAria: 'Add one to ' + s.label,
        decAria: 'Take one from ' + s.label,
        inc: () =>
          this.mut((d, p) => {
            const x = p.situations.find((y) => y.id === s.id);
            if (x) x.count = (x.count || 0) + 1;
          }),
        dec: () =>
          this.mut((d, p) => {
            const x = p.situations.find((y) => y.id === s.id);
            if (x) x.count = Math.max(0, (x.count || 0) - 1);
          }),
        remove: () =>
          this.mut((d, p) => {
            p.situations = p.situations.filter((y) => y.id !== s.id);
            p.rows.forEach((r) => {
              if (r.bucket === s.id) r.bucket = '';
            });
          }),
      };
    });

    const workload = P.workload.map((w) => {
      const planned = comp.assigned[w.unit] || 0;
      const flags = [];
      const repCap = this.num(w.repCap, 0),
        cnt = this.num(w.contacts, 0),
        cntCap = this.num(w.contactCap, 0),
        acwr = this.num(w.acwr, 0),
        rpe = this.num(w.rpe, 0);
      if (repCap > 0 && planned > repCap) flags.push({ label: 'Over rep cap +' + (planned - repCap), cls: 'chip bad' });
      if (cntCap > 0 && cnt > cntCap) flags.push({ label: 'Count over cap +' + (cnt - cntCap), cls: 'chip bad' });
      if (acwr > 1.5) flags.push({ label: 'ACWR spike ' + acwr.toFixed(2), cls: 'chip bad' });
      else if (acwr > 0 && acwr < 0.8) flags.push({ label: 'Underloaded ' + acwr.toFixed(2), cls: 'chip warn' });
      if (rpe >= 8) flags.push({ label: 'High RPE ' + rpe, cls: 'chip warn' });
      if (!flags.length) flags.push({ label: 'Clear', cls: 'chip good' });
      const on = {};
      ['group', 'unit', 'repCap', 'load', 'hsr', 'contacts', 'contactCap', 'acwr', 'rpe', 'note'].forEach((k) => {
        on[k] = this.listHandler('workload', w.id, k);
      });
      return Object.assign({}, w, {
        uCls: 'u-' + w.unit,
        planned: planned,
        flags: flags,
        on: on,
        remove: () =>
          this.mut((d, p) => {
            p.workload = p.workload.filter((x) => x.id !== w.id);
          }),
      });
    });

    const ledger = P.ledger.map((g) => {
      const on = {};
      ['type', 'situation', 'desc', 'count', 'snaps', 'source', 'note'].forEach((k) => {
        on[k] = this.listHandler('ledger', g.id, k);
      });
      const sn = this.num(g.snaps, 0);
      const thr = this.num(st.odSample, 10);
      return Object.assign({}, g, {
        on: on,
        rate: this.pct(g.count, g.snaps).toFixed(1) + '%',
        sampleCls: sn >= thr ? 'chip good' : 'chip warn',
        sampleText: sn >= thr ? 'Reliable' : 'Small sample',
        remove: () =>
          this.mut((d, p) => {
            p.ledger = p.ledger.filter((x) => x.id !== g.id);
          }),
      });
    });

    const included = P.rows.filter((r) => r.include);
    const activeIds = comp.active.map((a) => a.id);
    const stick = {
      clean: included.filter((r) => r.stick === 'clean').length,
      more: included.filter((r) => r.stick === 'more_rep').length,
      cut: included.filter((r) => r.stick === 'cut').length,
      pending: included.filter((r) => !r.stick || r.stick === 'pending').length,
      none: included.length === 0,
      rows: included.map((r) => ({
        uCls: 'u-' + r.unit,
        unitLabel: this.unitLabel(r.unit),
        where: activeIds.indexOf(r.id) >= 0 ? 'Live reps' : 'Parked',
        situation: r.situation || '(no situation)',
        call: r.call,
        stickOpts: this.stickOpts(r),
      })),
    };

    const levelLabel = (L[D.level] || L.custom).label;
    const isCan = P.ruleset === 'canadian';

    return {
      themeClass: dark ? '' : 'light',
      themeLabel: dark ? 'Light board' : 'Dark board',
      toggleTheme: () => this.setState({ dark: !dark }),
      rulesSubtitle: isCan
        ? '12-Man Canadian rules · 1-yd neutral zone · 20-yd end zones · Waggle & 5-yd halo active'
        : '11-Man American rules · 10-yd end zones · 4-down territory · Standard NFL/NCAA/HS spacing',
      rulesets: [
        ['canadian', '12-Man Canadian'],
        ['american', '11-Man American'],
      ].map((o) => ({
        label: o[1],
        pressed: String(P.ruleset === o[0]),
        cls: P.ruleset === o[0] ? 'on' : '',
        pick: () =>
          this.mut((d, p) => {
            p.ruleset = o[0];
          }),
      })),

      profiles: D.profiles.map((p) => ({
        name: p.name || 'Untitled',
        pressed: String(p.id === P.id),
        cls: 'pchip' + (p.id === P.id ? ' on' : ''),
        pick: () => {
          this.setState({ confirmDelete: false });
          this.mut((d) => {
            d.activeId = p.id;
          });
        },
      })),
      profileName: P.name,
      renameProfile: (e) => {
        const v = e.target.value;
        this.mut((d, p) => {
          p.name = v;
        });
      },
      newProfile: () => {
        const np = this.normProfile({
          id: this.uid(),
          name: 'New Opponent',
          ruleset: P.ruleset,
          rows: [],
          workload: [],
          ledger: [],
        });
        this.mut((d) => {
          d.profiles.push(np);
          d.activeId = np.id;
        });
        this.setState({ view: 'offense' });
        this.toast('Blank profile added');
      },
      dupProfile: () => {
        const cp = JSON.parse(JSON.stringify(P));
        cp.id = this.uid();
        cp.name = (P.name || 'Profile') + ' (copy)';
        this.mut((d) => {
          d.profiles.push(cp);
          d.activeId = cp.id;
        });
        this.toast('Profile duplicated');
      },
      cantDelete: D.profiles.length <= 1,
      deleteLabel: S.confirmDelete ? 'Tap again to delete' : 'Delete',
      deleteProfile: () => {
        if (D.profiles.length <= 1) return;
        if (!S.confirmDelete) {
          this.setState({ confirmDelete: true });
          clearTimeout(this._d);
          this._d = setTimeout(() => this.setState({ confirmDelete: false }), 4000);
          return;
        }
        const name = P.name;
        this.setState({ confirmDelete: false });
        this.mut((d) => {
          d.profiles = d.profiles.filter((x) => x.id !== d.activeId);
          d.activeId = d.profiles[0].id;
        });
        this.toast('Deleted ' + name);
      },

      setupOpen: S.setupOpen,
      setupExpanded: String(S.setupOpen),
      setupToggleLabel: S.setupOpen ? 'Hide' : 'Edit setup',
      toggleSetup: () => this.setState({ setupOpen: !S.setupOpen }),
      setupSummary:
        levelLabel +
        ' · sample ≥' +
        st.odSample +
        ' / ≥' +
        st.stSample +
        ' ST · cues ≤' +
        st.cueLimit +
        ' words · cap ' +
        st.maxCap +
        ' · ' +
        (weightOn ? confN + '% confidence weighting' : 'raw scoring') +
        ' · ' +
        cols.length +
        ' custom column' +
        (cols.length === 1 ? '' : 's') +
        ' · ' +
        modsOn +
        ' of ' +
        moduleDefs.length +
        ' modules on',
      levels: levelList,
      levelBlurb: (L[D.level] || L.custom).blurb,
      set: st,
      on: setOn,
      moduleList: moduleList,
      columns: columns,
      newColName: S.newColName,
      setNewColName: (e) => this.setState({ newColName: e.target.value }),
      addColumn: () => {
        const name = (S.newColName || '').trim() || 'Custom ' + (cols.length + 1);
        this.mut((d) => {
          d.columns.push({ id: this.uid(), name: name, type: 'text' });
        });
        this.setState({ newColName: '' });
        this.toast('Column added to every row');
      },

      tabs: tabs,
      isBlind: view === 'blind',
      blind: blind,
      isImport: view === 'import',
      imp: this.importView(S, P, st),
      formulaChip: weightOn
        ? 'Score = Opp % × Leak %, discounted by sample size n (' + confN + '% confidence)'
        : 'Priority = Opp % × Self Leak % (raw)',
      confOpts: [
        ['off', 'Raw (off)'],
        ['80', '80%'],
        ['90', '90%'],
        ['95', '95%'],
      ].map((o) => {
        const on = o[0] === 'off' ? !weightOn : weightOn && String(confN) === o[0];
        return {
          label: o[1],
          pressed: String(on),
          cls: on ? 'on' : '',
          pick: () =>
            this.mut((d) => {
              d.level = 'custom';
              if (o[0] === 'off') d.settings.weight = false;
              else {
                d.settings.weight = true;
                d.settings.conf = Number(o[0]);
              }
            }),
        };
      }),
      confBlurb: weightOn
        ? 'Each rate is pulled down to its ' +
          confN +
          '% Wilson lower bound before the two are multiplied, so a 2-of-3 look can’t outrank a 19-of-26 pattern just by being a small sample. The raw score stays visible on every row.'
        : 'Raw rates, the same math as the original compiler. Small samples are still flagged, but they can rank high.',
      noMatch: rows.length > 0 && shownRows.length === 0,
      filt: filt,
      isUnit: isUnit,
      isCompiler: view === 'compiler',
      isCallSheet: view === 'callsheet',
      isWorkload: view === 'workload',
      isLedger: view === 'ledger',
      unitCls: 'u-' + unitKey,
      unit: Object.assign({}, meta, { threshold: unitKey === 'special' ? st.stSample : st.odSample }),
      rows: shownRows,
      noRows: rows.length === 0,
      hasRows: rows.length > 0,
      addUnitRow: () => {
        this.mut((d, p) => {
          p.rows.push(this.blankRow(unitKey));
        });
        this.toast('Blank row added at the bottom');
      },
      rankUnit: () => {
        this.mut((d, p) => {
          const mine = p.rows.filter((r) => r.unit === unitKey).sort((a, b) => this.score(b) - this.score(a));
          p.rows = p.rows.filter((r) => r.unit !== unitKey).concat(mine);
        });
        this.toast('Rows ordered by priority');
      },

      comp: compOut,
      cfg: P.config,
      onCfg: cfgOn,
      printMeta:
        P.name +
        ' · ' +
        (isCan ? '12-Man Canadian' : '11-Man American') +
        ' · ' +
        levelLabel +
        ' · ' +
        comp.totalMin +
        ' min · ' +
        comp.totalReps +
        ' locked reps',
      printScript: () => {
        try {
          window.print();
        } catch (e) {
          this.toast('Printing is blocked here. Export CSV instead.');
        }
      },
      exportCSV: () => {
        const t = this.buildCSV();
        this.download('collision-football-' + this.slug(P.name) + '-script.csv', t, 'text/csv');
        this.setState({ exportText: t, exportLabel: 'CSV' });
        this.toast('CSV exported');
      },
      exportJSON: () => {
        const t = JSON.stringify(D, null, 2);
        this.download('collision-football-backup.json', t, 'application/json');
        this.setState({ exportText: t, exportLabel: 'JSON backup' });
        this.toast('Backup exported');
      },
      hasExport: !!S.exportText,
      exportText: S.exportText,
      exportLabel: S.exportLabel,
      importText: S.importText,
      setImportText: (e) => this.setState({ importText: e.target.value }),
      importPasted: () => this.importJSON(S.importText),
      importFile: (e) => {
        const f = e.target.files && e.target.files[0];
        const el = e.target;
        if (!f) return;
        f.text().then((t) => {
          this.importJSON(t);
          el.value = '';
        });
      },
      resetSample: () => {
        const d = this.seed();
        this._pending = null;
        this.setState({ data: d, exportText: '', view: 'offense' }, () => this.persist());
        this.toast('Sample data restored');
      },

      sits: sits,
      newSitLabel: S.newSitLabel,
      setNewSit: (e) => this.setState({ newSitLabel: e.target.value }),
      addSit: () => {
        const label = (S.newSitLabel || '').trim();
        if (!label) {
          this.toast('Name the situation first');
          return;
        }
        this.mut((d, p) => {
          p.situations.push({ id: this.uid(), label: label, count: 0, custom: true });
        });
        this.setState({ newSitLabel: '' });
      },
      resetCounts: () =>
        this.mut((d, p) => {
          p.situations.forEach((s) => {
            s.count = 0;
          });
        }),

      workload: workload,
      addWorkload: () =>
        this.mut((d, p) => {
          p.workload.push({
            id: this.uid(),
            group: '',
            unit: 'offense',
            repCap: '',
            load: '',
            hsr: '',
            contacts: '',
            contactCap: '',
            acwr: '',
            rpe: '',
            note: '',
          });
        }),

      ledger: ledger,
      stick: stick,
      addLedger: () =>
        this.mut((d, p) => {
          p.ledger.unshift({
            id: this.uid(),
            type: 'opp',
            situation: '',
            desc: '',
            count: '',
            snaps: '',
            source: '',
            note: '',
          });
        }),

      toast: S.toast,
      hasToast: !!S.toast,
    };
  }
}
