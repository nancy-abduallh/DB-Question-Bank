// Pluggable Subject Registry — makes Question Bank completely general for current & future subjects.
// To add a new subject later:
//   1. Create a question data file (e.g., os-bank.js) defining units, study bank, and optional exam bank.
//   2. Load it in index.html right before subjects.js.
//   3. Call registerSubject({ id, name, units, studyBank, examBank, ... }) below.
// Everything else (Hub, Sidebar, Mobile switcher, Search, Filters, Mixed Exams, Results, Storage) updates automatically!

const SUBJECT_LIST = [];
const SUBJECTS = {};

function registerSubject(raw) {
  const id = raw.id;
  if (!id || SUBJECTS[id]) throw new Error(`Duplicate or missing subject id: ${id}`);
  const unitLabel = raw.unitLabel || 'Units';
  const unitSingular = raw.unitSingular || unitLabel.toLowerCase().replace(/s$/, '') || 'unit';
  const short = raw.short || raw.name;
  const studyBank = raw.studyBank || [];
  const examBank = raw.examBank || raw.units.map(() => []);
  const subj = {
    id,
    name: raw.name,
    short,
    codeBadge: raw.codeBadge || short.slice(0, 3).toUpperCase(),
    tagline: raw.tagline || `Practice ${unitLabel.toLowerCase()} with instant explanations and exam prep`,
    heroDesc: raw.heroDesc || `Study each ${unitSingular} with instant explanations, then test yourself on a separate set of exam-style questions.`,
    unitLabel,
    unitSingular,
    allUnitsLabel: raw.allUnitsLabel || `All ${unitLabel.toLowerCase()}`,
    codeLabel: raw.codeLabel || 'Problem',
    conceptLabel: raw.conceptLabel || 'Concept',
    hasTrueFalseFilter: raw.hasTrueFalseFilter !== false,
    examLengths: raw.examLengths || [
      { value: 10, label: '10' },
      { value: 15, label: '15' },
      { value: 25, label: '25' },
      { value: 30, label: '30' },
      { value: 999, label: 'Full pool' }
    ],
    logo: raw.logo || 'M4 5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zM8 8h8M8 12h8M8 16h5',
    units: raw.units,
    unitInfo: raw.unitInfo || raw.units.map(() => ''),
    meta: raw.meta || [`${raw.units.length} ${unitLabel}`, 'Easy · Med · Hard'],
    pills: raw.pills || [unitLabel, 'Easy → Hard', 'Practice Exam', 'Explanations'],
    studyRaw: studyBank,
    examRaw: examBank,
    storageAns: raw.storageAns || `qqAns_${id}`,
    storageBest: raw.storageBest || `qqBest_${id}`,
    searchPlaceholder: raw.searchPlaceholder || `Search ${short.toLowerCase()} questions`,
    formatInline: raw.formatInline || esc,
    formatText: raw.formatText || (s => esc(s).replace(/\n/g, '<br>')),
    formatBlock: raw.formatBlock || (code => `<pre><code>${esc(code)}</code></pre>`),
    isMathOpt: raw.isMathOpt || (() => false),
    renderExtras: raw.renderExtras || (() => ''),
    lookupWhy: raw.lookupWhy || (q => q.why),
    art: null
  };
  subj.art = raw.renderArt ? raw.renderArt : () => GenericSubjectArt(subj);
  SUBJECTS[id] = subj;
  SUBJECT_LIST.push(subj);
  return subj;
}

// ---------- Registered Subjects ----------

registerSubject({
  id: 'db',
  name: 'Database Systems',
  short: 'Database',
  codeBadge: 'DB',
  tagline: 'Relational design, SQL, normalization & data manipulation',
  heroDesc: 'Study each lecture with instant explanations, then test yourself on completely different exam-style questions.',
  unitLabel: 'Lectures',
  unitSingular: 'lecture',
  codeLabel: 'Coding',
  conceptLabel: 'Concept',
  meta: ['7 Lectures', 'SQL, JOINs & Views', 'Past Finals'],
  pills: ['SELECT *', 'JOIN', 'INDEX', 'VIEWS'],
  logo: 'M4 6c0-4 16-4 16 0s-16 4-16 0v12c0 4 16 4 16 0V6M4 12c0 4 16 4 16 0',
  units: LECTURES,
  unitInfo: INFO,
  studyBank: BANK,
  examBank: PRACTICE_BANK,
  storageAns: 'qqBank2',
  storageBest: 'qqBest',
  examLengths: [
    { value: 10, label: '10' },
    { value: 15, label: '15' },
    { value: 30, label: '30' },
    { value: 999, label: 'Full pool' }
  ],
  renderArt: DbArt,
  renderExtras: q => renderTables(q),
  lookupWhy: q => DETAILED_WHY[q.q] || q.why
});

registerSubject({
  id: 'la',
  name: 'Linear Algebra',
  short: 'Linear Algebra',
  codeBadge: 'LA',
  tagline: 'Linear systems, vector spaces, transformations, eigenvalues & inner products',
  heroDesc: 'Practice all 5 chapters from Helwan University’s Linear Algebra book with Easy, Medium & Hard levels — plus a separate exam pool matched to your uploaded exam.',
  unitLabel: 'Chapters',
  unitSingular: 'chapter',
  codeLabel: 'Problem',
  conceptLabel: 'Theory & T/F',
  meta: ['5 Chapters', 'Easy · Med · Hard', 'Matrices & T/F'],
  pills: ['Ax = λx', 'RREF', 'ker(T)', 'proj_v u'],
  logo: 'M6 4H4v16h2M18 4h2v16h-2M9 9h.01M15 9h.01M9 15h.01M15 15h.01',
  units: LA_CHAPTERS,
  unitInfo: LA_INFO,
  studyBank: LA_BANK,
  examBank: LA_PRACTICE_BANK,
  storageAns: 'qqLaBank1',
  storageBest: 'qqLaBest1',
  examLengths: [
    { value: 10, label: '10' },
    { value: 15, label: '15' },
    { value: 25, label: '25 (Exam length)' },
    { value: 30, label: '30' },
    { value: 999, label: 'Full pool' }
  ],
  renderArt: LaArt,
  formatInline: fmtMath,
  formatText: fmtMath,
  formatBlock: code => `<div class="math-box">${fmtMath(code)}</div>`,
  isMathOpt: o => o.includes('[M:')
});

/*
// ---- Template for adding a future subject ----
registerSubject({
  id: 'os',
  name: 'Operating Systems',
  short: 'OS',
  codeBadge: 'OS',
  tagline: 'Processes, scheduling, memory management & file systems',
  unitLabel: 'Chapters',
  unitSingular: 'chapter',
  codeLabel: 'Problem',
  conceptLabel: 'Concept',
  units: OS_CHAPTERS,       // string[]
  unitInfo: OS_INFO,        // string[]
  studyBank: OS_BANK,       // array of chapters, each chapter = array of [lv, q, a, w1, w2, w3, why, code|null, think]
  examBank: OS_EXAM_BANK    // optional separate exam pool in same shape
});
*/
