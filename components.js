// Reusable, subject-agnostic UI components (zero hardcoded subject data!)
const LV = ['All levels', 'Easy', 'Medium', 'Hard'];
const INFO = [
  'Databases, keys, records and cardinality',
  'Data types, DDL, DML and querying',
  'Anomalies, 1NF, 2NF and 3NF',
  'Changing and removing data safely',
  'INNER, LEFT, RIGHT, FULL & multi-table joins',
  'B-tree, composite, FULLTEXT & EXPLAIN tuning',
  'Constraints, referential actions & virtual views'
];
const THINK = ['Remember', 'Understand', 'Apply', 'Analyze'];

const isTF = q => /true or false/i.test(q.q);
const esc = s => String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));

// Universal kind filter list (works identically for single-subject or mixed All-subjects mode)
function getKindOptions(subj) {
  const codeLabel = subj ? subj.codeLabel : 'Problem / Code';
  const conceptLabel = subj ? subj.conceptLabel : 'Concept / Theory';
  const list = [
    ['all', 'All types'],
    ['code', codeLabel],
    ['concept', conceptLabel]
  ];
  if (!subj || subj.hasTrueFalseFilter) list.push(['tf', 'True / False']);
  THINK.forEach((t, i) => list.push(['t' + i, t]));
  return list;
}

const matchKind = (q, k) => {
  if (!k || k === 'all') return true;
  if (k === 'code') return q.code !== null;
  if (k === 'concept') return q.code === null;
  if (k === 'tf') return isTF(q);
  if (k.startsWith('t')) return q.think === +k.slice(1);
  return true;
};

// Optional inline math formatter used by math-heavy subjects (e.g., Linear Algebra)
// Markup: [M: r1c1 r1c2 : b1 | r2c1 r2c2 : b2] renders a crisp bracketed HTML matrix
const fmtMath = s => {
  const safe = esc(s);
  const withMatrices = safe.replace(/\[M:\s*([^\]]+)\]/g, (_, body) => {
    const rows = body.trim().split(/\s*\|\s*/).map(rowStr => {
      const cells = [];
      let divNext = false;
      rowStr.trim().split(/\s+/).forEach(tok => {
        if (tok === ':') { divNext = true; return; }
        cells.push(`<span class="mtx-c${divNext ? ' mtx-div' : ''}" role="cell">${tok.replace(/-/g, '−')}</span>`);
        divNext = false;
      });
      return `<span class="mtx-r" role="row">${cells.join('')}</span>`;
    }).join('');
    return `<span class="mtx" role="table" aria-label="matrix">${rows}</span>`;
  });
  return withMatrices.replace(/\n/g, '<br>');
};

const Bar = (done, total) => `<div class="bar"><i style="width:${total ? done / total * 100 : 0}%"></i></div>`;
const Icon = d => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;

const APP_LOGO = 'M4 19.5A2.5 2.5 0 0 1 6.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2zM9 7h6M9 11h4';

const SubjectSwitch = (activeId, list, cls = '') => `<div class="subj-switch ${cls}" role="group" aria-label="Subjects">
  ${list.map(s => `<button class="${activeId === s.id ? 'on' : ''}" aria-pressed="${activeId === s.id}" data-subj="${s.id}">${Icon(s.logo)}<span>${esc(s.short)}</span></button>`).join('')}
</div>`;

const Navbar = (view, subj, list) => {
  const navTab = view === 'exam' || view === 'results' ? 'setup' : view;
  const showSideSubj = list.length > 1;
  return `<button class="brand" data-go="hub" aria-label="Question Bank Home"><span class="logo">${Icon(APP_LOGO)}</span><span class="brand-txt">Question Bank<small>${list.length} subjects</small></span></button>
  <nav class="tabs" aria-label="Main">${[
    ['hub', 'Subjects', 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z'],
    ['home', 'Overview', 'M3 11l9-8 9 8M5 10v10h14V10'],
    ['bank', 'Questions', 'M8 6h13M8 12h13M8 18h13M3 6h0M3 12h0M3 18h0'],
    ['setup', 'Exam', 'M9 3h6v4H9zM9 5H5v16h14V5h-4M9 14l2 2 4-4']
  ].map(([k, l, d]) => `<button class="${navTab === k ? 'on' : ''}" data-go="${k}">${Icon(d)}<span>${l}</span></button>`).join('')}</nav>
  ${showSideSubj ? `<div class="subj-nav"><span class="nav-label">Active Subject</span>${SubjectSwitch(subj.id, list, 'subj-list')}</div>` : ''}
  <button class="theme" data-theme-toggle aria-label="Switch light or dark theme"><svg class="ic ic-sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg><svg class="ic ic-moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z"/></svg></button>`;
};

// Generic 3D multi-subject hub hero illustration (pills adapt dynamically to registered subjects!)
const HubArt = list => {
  const pills = [];
  list.slice(0, 3).forEach(s => pills.push(s.pills[0] || s.codeBadge));
  pills.push('Easy → Hard');
  const pos = ['top:6%;left:2%', 'top:22%;right:0', 'bottom:8%;left:6%', 'bottom:16%;right:2%'];
  return `<div class="art hub-art" aria-hidden="true"><div class="halo"></div><div class="orbit"></div>
  <svg viewBox="0 0 220 220">
    <defs>
      <linearGradient id="hg1" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#ff8a8a"/><stop offset=".45" stop-color="#F11010"/><stop offset="1" stop-color="#600606"/></linearGradient>
      <linearGradient id="hg2" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#C10D0D"/><stop offset=".6" stop-color="#600606"/><stop offset="1" stop-color="#140202"/></linearGradient>
      <linearGradient id="hg3" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#ffd2d2"/><stop offset=".55" stop-color="#F11010"/><stop offset="1" stop-color="#910A0A"/></linearGradient>
    </defs>
    <g class="layer"><polygon points="110,126 184,158 110,190 36,158" fill="url(#hg2)" stroke="rgba(255,150,150,.3)" stroke-width="1.2"/></g>
    <g class="layer"><polygon points="110,88 184,120 110,152 36,120" fill="url(#hg2)" stroke="rgba(255,160,160,.45)" stroke-width="1.4"/><polygon points="110,88 184,120 110,152 36,120" fill="url(#hg1)" opacity=".52"/></g>
    <g class="layer"><polygon points="110,48 184,80 110,112 36,80" fill="url(#hg3)" stroke="rgba(255,220,220,.65)" stroke-width="1.4"/><circle cx="110" cy="80" r="14" fill="rgba(48,3,3,.75)" stroke="#fff" stroke-width="2"/><text x="110" y="86" fill="#fff" font-size="16" font-weight="800" text-anchor="middle" font-family="Sora,sans-serif">Q</text></g>
  </svg>
  ${pills.slice(0, 4).map((p, i) => `<span class="pill" style="${pos[i]}">${esc(p)}</span>`).join('')}
  </div>`;
};

const DbArt = () => `<div class="art" aria-hidden="true"><div class="halo"></div><div class="orbit"></div><svg viewBox="0 0 220 220"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#F11010"/><stop offset=".35" stop-color="#C10D0D"/><stop offset=".7" stop-color="#600606"/><stop offset="1" stop-color="#000000"/></linearGradient><linearGradient id="cap" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#ff8585"/><stop offset=".6" stop-color="#F11010"/><stop offset="1" stop-color="#910A0A"/></linearGradient></defs>${[150, 96, 42].map(y => `<g class="layer"><path d="M20 ${y}v30c0 13 40 23 90 23s90-10 90-23v-30" fill="url(#g)"/><ellipse cx="110" cy="${y}" rx="90" ry="23" fill="url(#cap)"/><circle cx="48" cy="${y + 31}" r="4.5" fill="#fff"/></g>`).join('')}</svg><span class="pill" style="top:6%;left:2%">SELECT *</span><span class="pill" style="top:24%;right:0">PK · FK</span><span class="pill" style="bottom:8%;left:6%">3NF</span><span class="pill" style="bottom:16%;right:4%">DDL · DML</span></div>`;

const LaArt = () => `<div class="art la-art" aria-hidden="true"><div class="halo"></div><div class="orbit"></div><svg viewBox="0 0 220 220"><defs><linearGradient id="lg1" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#ff8585"/><stop offset=".45" stop-color="#F11010"/><stop offset="1" stop-color="#600606"/></linearGradient><linearGradient id="lg2" x1="0" y1="0" x2="0" y2="1"><stop stop-color="rgba(241,16,16,.38)"/><stop offset="1" stop-color="rgba(48,3,3,.18)"/></linearGradient></defs><g class="layer"><rect x="44" y="42" width="132" height="136" rx="18" fill="url(#lg2)" stroke="rgba(255,140,140,.38)" stroke-width="1.5"/><path d="M62 56H48a4 4 0 0 0-4 4v100a4 4 0 0 0 4 4h14M158 56h14a4 4 0 0 1 4 4v100a4 4 0 0 1-4 4h-14" fill="none" stroke="url(#lg1)" stroke-width="5.5" stroke-linecap="round"/><line x1="110" y1="158" x2="110" y2="68" stroke="rgba(255,190,190,.28)" stroke-width="1.5" stroke-dasharray="4 4"/><line x1="64" y1="118" x2="158" y2="118" stroke="rgba(255,190,190,.28)" stroke-width="1.5" stroke-dasharray="4 4"/></g><g class="layer"><line x1="110" y1="118" x2="150" y2="78" stroke="#fff" stroke-width="4" stroke-linecap="round"/><polygon points="154,74 140,78 148,86" fill="#fff"/><line x1="110" y1="118" x2="78" y2="86" stroke="#ff7a7a" stroke-width="3.5" stroke-linecap="round"/><polygon points="74,82 87,85 80,93" fill="#ff7a7a"/><circle cx="110" cy="118" r="5" fill="#fff"/></g><g class="layer" fill="#ffe4e4" font-family="JetBrains Mono,monospace" font-size="18" font-weight="700" text-anchor="middle"><text x="82" y="150">λ₁</text><text x="110" y="150" opacity=".45">0</text><text x="138" y="150">λ₂</text></g></svg><span class="pill" style="top:6%;left:2%">Ax = λx</span><span class="pill" style="top:22%;right:0">RREF</span><span class="pill" style="bottom:8%;left:4%">ker(T)</span><span class="pill" style="bottom:16%;right:2%">proj_v u</span></div>`;

// Automatic hero illustration fallback for any future registered subject!
const GenericSubjectArt = subj => {
  const pos = ['top:6%;left:2%', 'top:24%;right:0', 'bottom:8%;left:6%', 'bottom:16%;right:4%'];
  return `<div class="art" aria-hidden="true"><div class="halo"></div><div class="orbit"></div><svg viewBox="0 0 220 220"><defs><linearGradient id="gg1" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#ff8585"/><stop offset=".45" stop-color="#F11010"/><stop offset="1" stop-color="#600606"/></linearGradient></defs><g class="layer"><rect x="48" y="48" width="124" height="124" rx="28" fill="rgba(48,3,3,.72)" stroke="url(#gg1)" stroke-width="4"/><text x="110" y="122" fill="#fff" font-size="40" font-weight="800" text-anchor="middle" font-family="Sora,sans-serif">${esc(subj.codeBadge)}</text></g></svg>${(subj.pills || []).slice(0, 4).map((p, i) => `<span class="pill" style="${pos[i]}">${esc(p)}</span>`).join('')}</div>`;
};

const Stat = (value, label) => `<div class="card tilt stat"><b>${value}</b>${label}</div>`;

const SubjectHubCard = (subj, idx, done, best) => `<article class="card tilt lec subj-card" data-lec="${idx % 6}">
  <div class="head"><span class="num">${Icon(subj.logo)}</span><div><h3>${esc(subj.name)}</h3><small>${esc(subj.tagline)}</small></div></div>
  <div class="subj-meta">${subj.meta.map(m => `<span>${esc(m)}</span>`).join('')}<span>Best: ${best ? best + '%' : '–'}</span></div>
  <small>Study ${subj.study.length} · Practice exam ${subj.exam.length} (separate set)</small>
  ${Bar(done, subj.study.length)}
  <small>${done} of ${subj.study.length} study questions completed</small>
  <div class="row"><button class="main" data-open-subj="${subj.id}">Open subject</button><button data-quick-exam="${subj.id}" ${subj.exam.length || subj.study.length ? '' : 'disabled'}>Quick exam</button></div>
</article>`;

const UnitCard = (subj, name, i, done) => `<article class="card tilt lec" data-lec="${i % 7}"><div class="head"><span class="num">${i + 1}</span><div><h3>${esc(name)}</h3><small>${esc(subj.unitInfo[i] || '')}</small></div></div><small>Study ${subj.studyRaw[i].length} · Practice exam ${subj.examRaw[i].length} (separate set)</small>${Bar(done, subj.studyRaw[i].length)}<small>${done} of ${subj.studyRaw[i].length} study questions completed</small><div class="row"><button class="main" data-practice="${i}" ${subj.examRaw[i].length ? '' : 'disabled'}>Practice exam</button><button data-browse="${i}">Study</button></div></article>`;

const QuestionCard = (q, picked, no, subj, showSubj = false) => {
  const s = subj || SUBJECTS[q.subj];
  const tfBadge = isTF(q) ? ' · True/False' : '';
  const subjPrefix = showSubj ? `${esc(s.short)} · ` : '';
  const hasMtxOpt = q.shown.some(o => s.isMathOpt(o));
  const typeLabel = q.code === null ? s.conceptLabel : s.codeLabel;
  const blockHtml = q.code !== null && q.code !== '' ? s.formatBlock(q.code) : '';
  return `<article class="card q ${q.code === null ? '' : 'code'}${hasMtxOpt ? ' has-mtx-opt' : ''}" data-id="${q.id}">
    <span class="tag">Question ${no} · ${subjPrefix}${esc(s.units[q.lec])} · ${LV[q.lv]} · ${typeLabel} · ${THINK[q.think]}${tfBadge}</span>
    <h3>${s.formatInline(q.q)}</h3>
    ${s.renderExtras(q)}
    ${blockHtml}
    ${q.shown.map((o, i) => `<button class="opt${s.isMathOpt(o) ? ' math-opt' : ''} ${picked === undefined ? '' : o === q.a ? 'ok' : o === picked ? 'no' : ''}" data-o="${i}" ${picked === undefined ? '' : 'disabled'}><b>${'ABCD'[i]}</b><span>${s.formatInline(o)}</span></button>`).join('')}
    ${picked === undefined ? '' : renderWhy(q, picked, s)}
  </article>`;
};

const Chips = (labels, attr, isOn) => `<div class="row chips">${labels.map(([v, l]) => `<button class="${isOn(v) ? 'on' : ''}" aria-pressed="${isOn(v)}" data-${attr}="${v}">${esc(l)}</button>`).join('')}</div>`;
