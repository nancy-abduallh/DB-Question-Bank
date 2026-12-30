const app = document.getElementById('app'), nav = document.getElementById('nav');
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const mix = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]] } return a };

// Dynamically build question pools across every registered subject (zero hardcoded subject IDs!)
let nextGlobalId = 0;
const toItems = (bank, prefix, subjId) =>
  bank.flatMap((l, lec) => l.map(q => ({
    lec, lv: q[0], q: q[1], a: q[2], shown: mix(q.slice(2, 6)),
    why: q[6], code: q[7], think: q[8], src: prefix, subj: subjId
  }))).map((q, i) => ({ ...q, id: nextGlobalId++, num: i + 1 }));

const allStudy = [], allExam = [], byId = {};
const filters = {}, cfgs = {}, bankAnsMap = {};

SUBJECT_LIST.forEach(s => {
  s.study = toItems(s.studyRaw, 'study', s.id);
  s.exam = toItems(s.examRaw, 'exam', s.id);
  s.study.forEach(q => { allStudy.push(q); byId[q.id] = q; });
  s.exam.forEach(q => { allExam.push(q); byId[q.id] = q; });
  filters[s.id] = { text: '', lec: -1, lv: 0, kind: 'all' };
  cfgs[s.id] = {
    lecs: new Set(s.units.map((_, i) => i)),
    lv: 0, kind: 'all', size: 15,
    src: s.exam.length ? 'exam' : 'study'
  };
  try { bankAnsMap[s.id] = JSON.parse(localStorage.getItem(s.storageAns)) || {}; }
  catch (e) { bankAnsMap[s.id] = {}; }
});

const allFilter = { text: '', topic: 'all', lv: 0, kind: 'all' };
const mixedCfg = {
  subjs: new Set(SUBJECT_LIST.map(s => s.id)),
  lv: 0, kind: 'all', size: 20, src: 'exam'
};

let subjId = SUBJECT_LIST[0]?.id || '';
try {
  const saved = localStorage.getItem('qqSubject');
  if (saved && SUBJECTS[saved]) subjId = saved;
} catch (e) { }

let bankScope = 'all'; // 'all' or any registered subject id
let examMode = 'single'; // 'single' or 'mixed'
let view = 'hub', exam = null, clock;

const cur = () => SUBJECTS[subjId];
const saveBank = sid => {
  const s = SUBJECTS[sid];
  if (!s) return;
  try { localStorage.setItem(s.storageAns, JSON.stringify(bankAnsMap[sid])); } catch (e) { }
};
const storeBest = (key, v) => {
  try {
    if (v === undefined) return +localStorage.getItem(key) || 0;
    localStorage.setItem(key, v);
  } catch (e) { return 0; }
};
const getSubjBest = s => storeBest(s.storageBest);
const getSubjDone = s => s.study.filter(q => q.id in bankAnsMap[s.id]).length;
const getFilter = () => bankScope === 'all' ? allFilter : filters[bankScope];

function sourcePoolFor(s, src) {
  return src === 'exam' ? s.exam : src === 'study' ? s.study : [...s.exam, ...s.study];
}
function singlePool(s) {
  const c = cfgs[s.id];
  return sourcePoolFor(s, c.src).filter(q => c.lecs.has(q.lec) && (!c.lv || q.lv === c.lv) && matchKind(q, c.kind));
}
function mixedPool() {
  const c = mixedCfg;
  return SUBJECT_LIST
    .filter(s => c.subjs.has(s.id))
    .flatMap(s => sourcePoolFor(s, c.src))
    .filter(q => (!c.lv || q.lv === c.lv) && matchKind(q, c.kind));
}
const activePool = () => examMode === 'mixed' ? mixedPool() : singlePool(cur());
const activeExamSize = () => examMode === 'mixed' ? mixedCfg.size : cfgs[subjId].size;

function render(name, html, keep) {
  view = name;
  document.body.dataset.view = name;
  document.body.dataset.subj = subjId;
  const s = cur();
  document.title = name === 'hub' ? 'Question Bank' : `${s.name} — Question Bank`;
  clearInterval(clock);
  nav.innerHTML = Navbar(name, s, SUBJECT_LIST);
  const showMobileSubj = name !== 'hub' && name !== 'exam' && SUBJECT_LIST.length > 1;
  const mobileSwitch = showMobileSubj ? `<div class="subj-mobile">${SubjectSwitch(subjId, SUBJECT_LIST, 'subj-bar')}</div>` : '';
  app.innerHTML = `<div class="${keep ? '' : 'view'}">${mobileSwitch}${html}</div>`;
  if (!keep) scrollTo(0, 0);
}

const pages = {
  hub: () => {
    const totalDone = SUBJECT_LIST.reduce((sum, s) => sum + getSubjDone(s), 0);
    const mixedBest = storeBest('qqMixedBest');
    const heroNames = SUBJECT_LIST.map(s => s.short).join(' · ');
    render('hub', `<section class="hero"><div>
      <span class="hero-badge"><i></i>${SUBJECT_LIST.length} Subjects · ${allStudy.length} Study · ${allExam.length} Separate Exam Questions</span>
      <h1>University Question Bank</h1>
      <p>One unified study hub for ${esc(heroNames)} — and ready for every future subject. Browse by difficulty, practice separate exam pools, and track progress per subject.</p>
      <div class="row">
        <button class="main" data-go-mixed>Build a mixed exam</button>
        <button data-go-all-bank>Browse all questions</button>
      </div>
    </div>${HubArt(SUBJECT_LIST)}</section>
    <div class="stats">${Stat(SUBJECT_LIST.length, 'Subjects')}${Stat(allStudy.length, 'Study questions')}${Stat(allExam.length, 'Exam questions')}${Stat(mixedBest ? mixedBest + '%' : totalDone, mixedBest ? 'Best mixed score' : 'Studied overall')}</div>
    <h2>Subjects</h2>
    <div class="grid hub-grid">${SUBJECT_LIST.map((s, i) => SubjectHubCard(s, i, getSubjDone(s), getSubjBest(s))).join('')}</div>
    <div class="card grow-note"><strong>Ready for future subjects</strong><small>Adding another course (e.g., Operating Systems, Data Structures, Calculus, Probability) only needs a new question file and one <code>registerSubject({...})</code> call in <code>subjects.js</code> — all pages, filters, mixed exams, and saved progress adapt automatically.</small></div>`);
  },

  home: () => {
    const s = cur(), done = getSubjDone(s), best = getSubjBest(s);
    render('home', `<section class="hero"><div>
      <span class="hero-badge"><i></i>${s.study.length} Study · ${s.exam.length} Separate Exam Questions · Easy / Med / Hard</span>
      <h1>${esc(s.name)}</h1>
      <p>${esc(s.heroDesc)}</p>
      <div class="row">
        <button class="main" data-subj-exam>Start an exam</button>
        <button data-subj-bank>Browse questions</button>
        <button class="hero-alt" data-go="hub">← All subjects</button>
      </div>
    </div>${s.art()}</section>
    <div class="stats">${Stat(s.study.length, 'Study questions')}${Stat(s.exam.length, 'Exam questions')}${Stat(done, 'Studied')}${Stat(best ? best + '%' : '–', 'Best exam score')}</div>
    <h2>${esc(s.unitLabel)}</h2>
    <div class="grid">${s.units.map((n, i) => UnitCard(s, n, i, s.study.filter(q => q.lec === i && q.id in bankAnsMap[s.id]).length)).join('')}</div>`);
  },

  bank: () => {
    const isAll = bankScope === 'all';
    const s = isAll ? null : SUBJECTS[bankScope];
    const f = getFilter();
    const kinds = getKindOptions(s);
    const opt = (list, sel) => list.map(([v, l]) => `<option value="${esc(v)}" ${String(v) === String(sel) ? 'selected' : ''}>${esc(l)}</option>`).join('');
    const scopeOpts = [['all', 'All subjects'], ...SUBJECT_LIST.map(sub => [sub.id, sub.short])];
    const topicSelect = isAll
      ? `<select id="topic" aria-label="Topic"><option value="all" ${f.topic === 'all' ? 'selected' : ''}>All topics</option>${SUBJECT_LIST.map(sub => `<optgroup label="${esc(sub.name)}">${sub.units.map((u, i) => { const val = `${sub.id}:${i}`; return `<option value="${val}" ${f.topic === val ? 'selected' : ''}>${esc(u)}</option>`; }).join('')}</optgroup>`).join('')}</select>`
      : `<select id="lec" aria-label="${esc(s.unitSingular)}">${opt([[-1, s.allUnitsLabel], ...s.units.map((l, i) => [i, l])], f.lec)}</select>`;
    const heading = isAll ? 'All subjects question bank' : `${s.name} study bank`;
    const placeholder = isAll ? 'Search all subjects' : s.searchPlaceholder;
    const resetLabel = isAll ? 'Reset all' : `Reset ${s.short}`;
    render('bank', `<h1>${esc(heading)}</h1>
      <div class="tools tools-bank">
        <input id="text" type="search" placeholder="${esc(placeholder)}" aria-label="Search questions" value="${esc(f.text).replace(/"/g, '&quot;')}">
        <select id="scope" aria-label="Subject">${opt(scopeOpts, bankScope)}</select>
        ${topicSelect}
        <select id="lv" aria-label="Difficulty">${opt(LV.map((l, i) => [i, l]), f.lv)}</select>
        <select id="kind" aria-label="Type and thinking level">${opt(kinds, f.kind)}</select>
        <button data-reset>${esc(resetLabel)}</button>
      </div>
      <div id="list"></div>`);
    list();
  },

  setup: () => {
    const isMixed = examMode === 'mixed';
    const s = cur();
    const c = isMixed ? mixedCfg : cfgs[subjId];
    const kinds = getKindOptions(isMixed ? null : s);
    const y = scrollY, again = view === 'setup', avail = activePool().length, count = Math.min(c.size, avail);
    const modeChips = [...SUBJECT_LIST.map(sub => [sub.id, sub.short]), ['mixed', 'All subjects (mixed)']];
    const lengths = isMixed
      ? [[10, '10'], [20, '20'], [30, '30'], [40, '40'], [999, 'Full pool']]
      : s.examLengths.map(l => typeof l === 'number' ? [l, l >= 999 ? 'Full pool' : String(l)] : [l.value, l.label]);
    const topicSection = isMixed
      ? `<h2>Include subjects</h2>${Chips(SUBJECT_LIST.map(sub => [sub.id, sub.name]), 'mixsubj', id => mixedCfg.subjs.has(id))}`
      : `<h2>${esc(s.unitLabel)}</h2>${Chips(s.units.map((l, i) => [i, l]), 'lec', i => c.lecs.has(i))}`;
    render('setup', `<h1>${isMixed ? 'Build a mixed exam' : `Build your ${esc(s.short)} exam`}</h1>
      <div class="card">
        <h2>Subject</h2>${Chips(modeChips, 'exammode', v => isMixed ? v === 'mixed' : v === subjId)}
        <h2>Question source</h2>${Chips([['exam', 'Practice exam pool (separate)'], ['study', 'Study bank'], ['both', 'Both combined']], 'src', v => c.src === v)}
        ${topicSection}
        <h2>Difficulty</h2>${Chips(LV.map((l, i) => [i, l]), 'lv', i => c.lv === i)}
        <h2>Type and thinking level</h2>${Chips(kinds, 'kind', v => c.kind === v)}
        <h2>Length</h2>${Chips(lengths, 'size', v => c.size === v)}
        <div class="row"><button class="main" data-start ${count ? '' : 'disabled'}>Start ${count} questions</button></div>
      </div>`, again);
    if (again) scrollTo(0, y);
  }
};

function list() {
  const isAll = bankScope === 'all';
  const f = getFilter();
  const base = isAll ? allStudy : SUBJECTS[bankScope].study;
  const qLower = f.text.toLowerCase();
  const found = base.filter(q => {
    if (isAll) {
      if (f.topic !== 'all') {
        const [sid, lecStr] = f.topic.split(':');
        if (q.subj !== sid || q.lec !== +lecStr) return false;
      }
    } else if (f.lec >= 0 && q.lec !== f.lec) return false;
    if (f.lv && q.lv !== f.lv) return false;
    if (!matchKind(q, f.kind)) return false;
    if (qLower && !(q.q + ' ' + (q.code || '') + ' ' + q.shown.join(' ')).toLowerCase().includes(qLower)) return false;
    return true;
  });
  document.getElementById('list').innerHTML = `<p>${found.length} question${found.length === 1 ? '' : 's'}</p><br>` +
    found.map((q, i) => QuestionCard(q, bankAnsMap[q.subj][q.id], isAll ? i + 1 : q.num, SUBJECTS[q.subj], isAll)).join('');
}

function start(qs) {
  exam = { set: mix(qs).sort((a, b) => a.lv - b.lv), n: 0, ans: [], t: Date.now() };
  exam.set.forEach(q => q.shown = mix(q.shown));
  paper();
}

function paper(keep) {
  const { set, n, ans } = exam, done = ans.filter(x => x !== undefined).length;
  const showSubj = new Set(set.map(q => q.subj)).size > 1;
  const q = set[n];
  render('exam', `<div class="exam"><section><div class="top"><span id="time"></span><span>${done} of ${set.length} answered</span></div>${Bar(done, set.length)}<div class="${keep ? '' : 'flip'}">${QuestionCard(q, ans[n], n + 1, SUBJECTS[q.subj], showSubj)}</div><div class="actions"><button data-jump="${n - 1}" ${n ? '' : 'disabled'}>Previous</button><button class="only-m" data-sheet>${n + 1}/${set.length}</button>${n < set.length - 1 ? `<button class="main" data-jump="${n + 1}">Next</button>` : '<button class="main" data-finish>Finish</button>'}</div></section>
  <aside class="card"><h3>All questions</h3><div class="map">${set.map((item, i) => `<button class="${ans[i] === undefined ? '' : ans[i] === item.a ? 'ok' : 'no'} ${i === n ? 'cur' : ''}" data-jump="${i}" aria-label="Question ${i + 1}">${i + 1}</button>`).join('')}</div><div class="row"><button class="only-m start" data-sheet>Close</button><button class="main start" data-finish>Finish exam</button></div></aside></div>`, keep);
  const tick = () => { const sec = (Date.now() - exam.t) / 1000 | 0; document.getElementById('time').textContent = `Time ${sec / 60 | 0}:${String(sec % 60).padStart(2, '0')}`; };
  tick();
  clock = setInterval(tick, 1000);
}

function results() {
  const { set, ans } = exam, right = q => ans[set.indexOf(q)] === q.a;
  const score = set.filter(right).length, p = Math.round(score / set.length * 100);
  const subjIds = [...new Set(set.map(q => q.subj))];
  const isMixed = subjIds.length > 1;
  if (isMixed) {
    if (p > storeBest('qqMixedBest')) storeBest('qqMixedBest', p);
  } else {
    const s = SUBJECTS[subjIds[0]];
    if (p > getSubjBest(s)) storeBest(s.storageBest, p);
  }
  const barRow = (label, g) => g.length ? `<p>${esc(label)}: ${g.filter(right).length}/${g.length}</p>${Bar(g.filter(right).length, g.length)}` : '';
  const diffRows = LV.slice(1).map((name, i) => barRow(name, set.filter(q => q.lv === i + 1))).join('');
  const primaryCard = isMixed
    ? `<div class="card"><h3>By subject</h3>${subjIds.map(id => barRow(SUBJECTS[id].name, set.filter(q => q.subj === id))).join('')}</div>`
    : `<div class="card"><h3>By ${esc(SUBJECTS[subjIds[0]].unitSingular)}</h3>${SUBJECTS[subjIds[0]].units.map((u, i) => barRow(u, set.filter(q => q.lec === i))).join('')}</div>`;
  const topicCard = isMixed
    ? `<div class="card" style="margin-top:18px"><h3>By topic</h3>${subjIds.map(id => { const s = SUBJECTS[id]; return s.units.map((u, i) => barRow(`${s.short} · ${u}`, set.filter(q => q.subj === id && q.lec === i))).join(''); }).join('')}</div>`
    : '';
  const miss = set.filter(q => !right(q));
  render('results', `<div class="ring" style="--p:${p}">${p}%</div><h2 style="text-align:center">${score} of ${set.length} correct</h2>
  <div class="grid">${primaryCard}<div class="card"><h3>By difficulty</h3>${diffRows}</div></div>
  ${topicCard}
  <div class="row">${miss.length ? '<button class="main" data-retry>Retry missed questions</button>' : ''}<button data-go="setup">New exam</button><button data-go="hub">All subjects</button></div>
  ${miss.length ? '<h2>Review</h2>' : ''}${miss.map(q => QuestionCard(q, ans[set.indexOf(q)] || '', set.indexOf(q) + 1, SUBJECTS[q.subj], isMixed)).join('')}`);
  exam.miss = miss;
  if (p >= 60) burst();
}

function setActiveSubject(id) {
  if (!SUBJECTS[id]) return;
  subjId = id;
  try { localStorage.setItem('qqSubject', id); } catch (e) { }
}

function switchSubject(id) {
  if (!SUBJECTS[id]) return;
  setActiveSubject(id);
  bankScope = id;
  examMode = 'single';
  const target = view === 'bank' || view === 'setup' ? view : 'home';
  pages[target]();
}

document.onclick = e => {
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
  if (d.themeToggle !== undefined) {
    const r = document.documentElement, now = r.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    r.dataset.theme = now === 'dark' ? 'light' : 'dark';
  }
  else if (d.sheet !== undefined) app.querySelector('aside').classList.toggle('open');
  else if (d.openSubj) { setActiveSubject(d.openSubj); bankScope = d.openSubj; examMode = 'single'; pages.home(); }
  else if (d.quickExam) {
    const s = SUBJECTS[d.quickExam];
    setActiveSubject(s.id); examMode = 'single';
    const c = cfgs[s.id]; c.src = s.exam.length ? 'exam' : 'study'; c.lecs = new Set(s.units.map((_, i) => i)); c.lv = 0; c.kind = 'all';
    start(mix(singlePool(s)).slice(0, c.size));
  }
  else if (d.subj) switchSubject(d.subj);
  else if (d.goMixed !== undefined) { examMode = 'mixed'; pages.setup(); }
  else if (d.goAllBank !== undefined) { bankScope = 'all'; pages.bank(); }
  else if (d.subjExam !== undefined) { examMode = 'single'; pages.setup(); }
  else if (d.subjBank !== undefined) { bankScope = subjId; pages.bank(); }
  else if (d.go) {
    if (d.go === 'bank' && view === 'hub') bankScope = 'all';
    pages[d.go]();
  }
  else if (d.o !== undefined) {
    const card = b.closest('.q'), q = byId[+card.dataset.id], pick = q.shown[+d.o];
    if (pick === q.a) burst();
    if (view === 'exam') { exam.ans[exam.n] = pick; paper(true); }
    else {
      bankAnsMap[q.subj][q.id] = pick;
      saveBank(q.subj);
      const isAll = view === 'bank' && bankScope === 'all';
      const no = isAll ? (card.querySelector('.tag')?.textContent.match(/^Question (\d+)/)?.[1] || q.num) : q.num;
      card.outerHTML = QuestionCard(q, pick, no, SUBJECTS[q.subj], isAll);
    }
  }
  else if (d.practice !== undefined) {
    examMode = 'single';
    const c = cfgs[subjId]; c.src = 'exam'; c.lecs = new Set([+d.practice]); c.lv = 0; c.kind = 'all';
    start(singlePool(cur()));
  }
  else if (d.browse !== undefined) {
    bankScope = subjId;
    const f = filters[subjId]; f.lec = +d.browse; f.lv = 0; f.kind = 'all'; f.text = '';
    pages.bank();
  }
  else if (d.exammode) {
    if (d.exammode === 'mixed') examMode = 'mixed';
    else { setActiveSubject(d.exammode); examMode = 'single'; }
    pages.setup();
  }
  else if (d.mixsubj) {
    mixedCfg.subjs.has(d.mixsubj) ? mixedCfg.subjs.delete(d.mixsubj) : mixedCfg.subjs.add(d.mixsubj);
    pages.setup();
  }
  else if (d.src) { (examMode === 'mixed' ? mixedCfg : cfgs[subjId]).src = d.src; pages.setup(); }
  else if (d.lec !== undefined) {
    const c = cfgs[subjId], i = +d.lec;
    c.lecs.has(i) ? c.lecs.delete(i) : c.lecs.add(i);
    pages.setup();
  }
  else if (d.lv !== undefined) { (examMode === 'mixed' ? mixedCfg : cfgs[subjId]).lv = +d.lv; pages.setup(); }
  else if (d.kind) { (examMode === 'mixed' ? mixedCfg : cfgs[subjId]).kind = d.kind; pages.setup(); }
  else if (d.size !== undefined) { (examMode === 'mixed' ? mixedCfg : cfgs[subjId]).size = +d.size; pages.setup(); }
  else if (d.start !== undefined) start(mix(activePool()).slice(0, activeExamSize()));
  else if (d.jump !== undefined) { exam.n = +d.jump; paper(); }
  else if (d.finish !== undefined) results();
  else if (d.retry !== undefined) start(exam.miss);
  else if (d.reset !== undefined) {
    if (bankScope === 'all') SUBJECT_LIST.forEach(s => { bankAnsMap[s.id] = {}; saveBank(s.id); });
    else { bankAnsMap[bankScope] = {}; saveBank(bankScope); }
    list();
  }
};

document.oninput = e => {
  const { id, value } = e.target;
  if (id === 'scope') {
    bankScope = value;
    if (value !== 'all') setActiveSubject(value);
    pages.bank();
    return;
  }
  const f = getFilter();
  if (id === 'text') { f.text = value; list(); }
  else if (id === 'topic') { f.topic = value; list(); }
  else if (id === 'lec') { f.lec = +value; list(); }
  else if (id === 'lv') { f.lv = +value; list(); }
  else if (id === 'kind') { f.kind = value; list(); }
};

addEventListener('keydown', e => {
  if (view === 'exam' && /^[1-4]$/.test(e.key)) {
    const btn = app.querySelector(`[data-o="${e.key - 1}"]`);
    if (btn && !btn.disabled) btn.click();
  }
});

addEventListener('pointermove', e => {
  if (still || e.pointerType !== 'mouse') return;
  document.querySelectorAll('.tilt').forEach(c => {
    const r = c.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height, x = px - .5, y = py - .5, on = Math.abs(x) < .5 && Math.abs(y) < .5;
    c.style.setProperty('--rx', on ? -y * 8 + 'deg' : '0deg');
    c.style.setProperty('--ry', on ? x * 8 + 'deg' : '0deg');
    c.style.setProperty('--mx', px * 100 + '%');
    c.style.setProperty('--my', py * 100 + '%');
    c.style.setProperty('--spot', on ? '1' : '0');
  });
});

// Celebration particles
const fx = document.getElementById('fx'), F = fx.getContext('2d');
let sparks = [];
function burst() {
  if (still) return;
  fx.width = innerWidth; fx.height = innerHeight;
  const idle = !sparks.length;
  for (let i = 0; i < 70; i++) sparks.push({ x: fx.width / 2, y: fx.height / 2, dx: Math.random() * 14 - 7, dy: Math.random() * 14 - 10, t: 60, c: ['#F11010', '#C10D0D', '#ff7a7a'][i % 3] });
  if (idle) draw();
}
function draw() {
  F.clearRect(0, 0, fx.width, fx.height);
  sparks = sparks.filter(s => s.t-- > 0);
  sparks.forEach(s => { s.x += s.dx; s.y += s.dy; s.dy += .25; F.globalAlpha = s.t / 60; F.fillStyle = s.c; F.fillRect(s.x, s.y, 6, 6); });
  if (sparks.length) requestAnimationFrame(draw);
}

pages.hub();
