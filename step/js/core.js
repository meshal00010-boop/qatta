/* STEP coach: state, persistence, question index, generators, scoring, spaced review */
(function () {
'use strict';
const KEY = 'step-coach-v1';
const DAY = 864e5;
const C = window.C = {};

/* ---------- utils ---------- */
const $ = C.$ = (s, r = document) => r.querySelector(s);
C.esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
/* text markup: {english} → LTR span, *x* → highlight, \n → paragraph */
C.fmt = function (s) {
  if (!s) return '';
  return String(s).split('\n').map(line => {
    let h = C.esc(line)
      .replace(/\{([^}]+)\}/g, '<span class="en" dir="ltr">$1</span>')
      .replace(/\*([^*]+)\*/g, '<b>$1</b>');
    return '<p>' + h + '</p>';
  }).join('');
};
C.fmtInline = s => C.esc(s).replace(/\{([^}]+)\}/g, '<span class="en" dir="ltr">$1</span>').replace(/\*([^*]+)\*/g, '<b>$1</b>');
C.today = (d = new Date()) => {
  const z = new Date(d.getTime() - d.getTimezoneOffset() * 6e4);
  return z.toISOString().slice(0, 10);
};
C.shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
C.pick = a => a[Math.floor(Math.random() * a.length)];
C.pct = (c, n) => n ? Math.round(c / n * 100) : 0;
C.uid = (n = 24) => { const b = new Uint8Array(n); crypto.getRandomValues(b); return Array.from(b, x => 'abcdefghijkmnpqrstuvwxyz23456789'[x % 32]).join(''); };
C.fmtMin = sec => { const m = Math.round(sec / 60); if (m < 60) return m + ' د'; return Math.floor(m / 60) + ' س ' + (m % 60 ? (m % 60) + ' د' : ''); };

/* ---------- curriculum index ---------- */
const Q = C.Q = {};          // id -> question
const BYSKILL = C.BYSKILL = {}; // skill -> [ids] (authored, non-passage-heavy)
const LESSON = C.LESSON = {};
const lvlOfPhase = ph => ph <= 1 ? 1 : ph <= 3 ? 2 : 3;
function addQ(id, q, meta) {
  q.id = id; Object.assign(q, meta);
  const fix = STEP.FIX && STEP.FIX[id];
  if (fix) { Object.assign(q, fix); if (fix.o) { delete q.t; delete q.words; } }
  const d4 = STEP.D4 && STEP.D4[id];
  if (d4 && q.o && q.o.length < 4 && q.t !== 'err') {
    q.w = q.o.map((o, i) => (q.w && q.w[i]) || (d4[2] && d4[2][o]) || '');
    q.o = q.o.concat([d4[0]]); q.w.push(d4[1]);
  }
  const why = STEP.WHY && STEP.WHY[id];
  if (why && q.o) q.w = q.o.map((o, i) => (q.w && q.w[i]) || why[o] || '');
  if (!q.sec) q.sec = (STEP.skills[q.k] || {}).sec || 'gr';
  if (q.t === 'err') q.o = (q.q.match(/\[\[(.+?)\]\]/g) || []).map(x => x.slice(2, -2));
  if (q.t === 'listen' || (q.p && STEP.passages[q.p] && STEP.passages[q.p].au)) q.t = 'listen';
  Q[id] = q;
  (BYSKILL[q.k] = BYSKILL[q.k] || []).push(id);
}
STEP.lessons.forEach((L, li) => {
  L.idx = li; LESSON[L.id] = L;
  const lvl = lvlOfPhase(L.ph);
  L.parts.forEach((p, pi) => (p.ch || []).forEach((q, i) => addQ(`${L.id}-c${pi}-${i}`, q, {lesson: L.id, lvl, part: pi})));
  L.pool.forEach((q, i) => addQ(`${L.id}-p${i}`, q, {lesson: L.id, lvl}));
});
STEP.bank.rd.forEach(P => { STEP.passages[P.id] = P; P.qs.forEach((q, i) => addQ(`${P.id}-${i}`, q, {p: P.id, lvl: 3, bank: 'rd'})); });
STEP.bank.ls.forEach(P => { STEP.passages[P.id] = P; P.qs.forEach((q, i) => addQ(`${P.id}-${i}`, Object.assign(q, {t: 'listen'}), {p: P.id, lvl: 3, bank: 'ls'})); });
STEP.bank.gr.forEach((q, i) => addQ(`G-${i}`, q, {lvl: 3, bank: 'gr'}));
STEP.bank.ca.forEach((q, i) => addQ(`CA-${i}`, q, {lvl: 3, bank: 'ca'}));
STEP.placement.forEach((q, i) => addQ(`PL-${i}`, q, {lvl: 1, placement: true}));
/* difficulty 1–3 for the tutor: checks and generated are 1; pool questions ranked in thirds per lesson; banks 2–3 */
const dScore = q => (q.q || '').replace(/\[\[|\]\]/g, '').split(/\s+/).length + (q.o || []).join(' ').length / 12 + (q.p ? 6 : 0) + (q.t === 'err' ? 4 : 0);
const rankD = (qs, lo) => { const r = qs.slice().sort((a, b) => dScore(a) - dScore(b)); r.forEach((q, i) => { q.d = Math.min(3, lo + Math.floor(i * (4 - lo) / r.length)); }); };
STEP.lessons.forEach(L => {
  Object.values(Q).filter(q => q.lesson === L.id && q.part != null).forEach(q => { q.d = 1; });
  rankD(Object.values(Q).filter(q => q.lesson === L.id && q.part == null), 1);
});
['gr', 'ca'].forEach(b => rankD(Object.values(Q).filter(q => q.bank === b), 2));
Object.values(Q).forEach(q => { if (!q.d) q.d = q.placement ? 1 : q.bank ? 3 : 2; });
C.PHASE_LESSONS = ph => STEP.lessons.filter(L => L.ph === ph);

/* ---------- generators: fresh questions so practice can't be memorised ---------- */
const V = [ // base, 3rd, past, pp, ing, arabic
  ['play', 'plays', 'played', 'played', 'playing', 'يلعب'], ['work', 'works', 'worked', 'worked', 'working', 'يعمل'],
  ['watch', 'watches', 'watched', 'watched', 'watching', 'يشاهد'], ['study', 'studies', 'studied', 'studied', 'studying', 'يدرس'],
  ['go', 'goes', 'went', 'gone', 'going', 'يذهب'], ['eat', 'eats', 'ate', 'eaten', 'eating', 'يأكل'],
  ['drink', 'drinks', 'drank', 'drunk', 'drinking', 'يشرب'], ['write', 'writes', 'wrote', 'written', 'writing', 'يكتب'],
  ['read', 'reads', 'read', 'read', 'reading', 'يقرأ'], ['buy', 'buys', 'bought', 'bought', 'buying', 'يشتري'],
  ['wash', 'washes', 'washed', 'washed', 'washing', 'يغسل'], ['fix', 'fixes', 'fixed', 'fixed', 'fixing', 'يصلح'],
  ['carry', 'carries', 'carried', 'carried', 'carrying', 'يحمل'], ['visit', 'visits', 'visited', 'visited', 'visiting', 'يزور'],
  ['take', 'takes', 'took', 'taken', 'taking', 'يأخذ'], ['make', 'makes', 'made', 'made', 'making', 'يصنع'],
  ['see', 'sees', 'saw', 'seen', 'seeing', 'يرى'], ['speak', 'speaks', 'spoke', 'spoken', 'speaking', 'يتكلم'],
  ['drive', 'drives', 'drove', 'driven', 'driving', 'يقود'], ['teach', 'teaches', 'taught', 'taught', 'teaching', 'يُدرّس'],
  ['catch', 'catches', 'caught', 'caught', 'catching', 'يمسك'], ['cook', 'cooks', 'cooked', 'cooked', 'cooking', 'يطبخ'],
  ['clean', 'cleans', 'cleaned', 'cleaned', 'cleaning', 'ينظف'], ['send', 'sends', 'sent', 'sent', 'sending', 'يرسل'],
  ['come', 'comes', 'came', 'come', 'coming', 'يأتي'], ['sleep', 'sleeps', 'slept', 'slept', 'sleeping', 'ينام'],
  ['swim', 'swims', 'swam', 'swum', 'swimming', 'يسبح'], ['run', 'runs', 'ran', 'run', 'running', 'يركض']
];
const OBJ = {play: 'football', work: 'in an office', watch: 'the news', study: 'English', go: 'to the gym', eat: 'breakfast', drink: 'tea', write: 'emails', read: 'the newspaper', buy: 'bread', wash: 'the dishes', fix: 'computers', carry: 'a heavy bag', visit: 'the museum', take: 'the bus', make: 'coffee', see: 'friends', speak: 'English', drive: 'to work', teach: 'math', catch: 'the train', cook: 'dinner', clean: 'the kitchen', send: 'messages', come: 'home late', sleep: 'eight hours', swim: 'in the sea', run: 'in the park'};
const SING = [['He', 'هو'], ['She', 'هي'], ['My brother', 'أخي'], ['Sara', 'سارة'], ['The teacher', 'المعلم'], ['Ali', 'علي'], ['My mother', 'أمي']];
const PLUR = [['I', 'أنا'], ['You', 'أنت'], ['We', 'نحن'], ['They', 'هم'], ['My parents', 'والداي'], ['The students', 'الطلاب']];
const HAB = ['every day', 'usually', 'often', 'on Fridays', 'twice a week'];
const ADV = ['usually', 'often'];
const NOW_OK = v => !['work', 'sleep', 'come', 'see'].includes(v[0]);
/* pronouns are lowercased inside a sentence; names stay capitalised */
const lowS = x => /^(He|She|We|They|You|It)$/.test(x) ? x.toLowerCase() : x.replace(/^My /, 'my ').replace(/^The /, 'the ');
const PASTT = ['yesterday', 'last night', 'last week', 'two days ago', 'in 2020'];
function mk(k, q, opts, correct, e, wmap, gen) {
  const o = C.shuffle(Array.from(new Set(opts)));
  const a = o.indexOf(correct);
  return {id: 'gen:' + gen + ':' + q, k, q, o, a, e, w: o.map(x => x === correct ? '' : (wmap[x] || '')), sec: 'gr', lvl: 1, d: 1, gen};
}
const habitPlace = (h, s) => ADV.includes(h) ? s.replace('%V', h + ' %V') : s + ' ' + h;
const GEN = C.GEN = {
  ps3() {
    const v = C.pick(V), sing = Math.random() < .6, s = C.pick(sing ? SING : PLUR), h = C.pick(HAB);
    const ok = sing ? v[1] : v[0];
    const q = habitPlace(h, `${s[0]} %V ${OBJ[v[0]]}`).replace('%V', '___') + '.';
    const e = sing ? `{${s[0]}} مفرد غائب (${s[1]})، والجملة عادة متكررة، فنضيف s: {${v[1]}}.` : `{${s[0]}} (${s[1]}) ليس مفردًا غائبًا، فالفعل يبقى بدون s: {${v[0]}}.`;
    return mk('ps-s', q, [v[0], v[1], v[4], v[2] === v[0] ? 'to ' + v[0] : v[2]], ok, e, {[v[0]]: 'ينقصها s مع المفرد الغائب.', [v[1]]: 's للمفرد الغائب فقط.', [v[4]]: 'صيغة ing تحتاج am/is/are قبلها.', [v[2]]: 'الجملة عن عادة وليست ماضيًا.', ['to ' + v[0]]: 'to + الفعل ما تجي بعد الفاعل مباشرة.'}, 'ps3');
  },
  psneg() {
    const v = C.pick(V), sing = Math.random() < .55, s = C.pick(sing ? SING : PLUR);
    const ok = sing ? `doesn't ${v[0]}` : `don't ${v[0]}`;
    const q = `${s[0]} ___ ${OBJ[v[0]]}.`;
    const opts = [`doesn't ${v[0]}`, `don't ${v[0]}`, `doesn't ${v[1]}`, `don't ${v[1]}`];
    const e = sing ? `{${s[0]}} مفرد غائب ← {doesn't}، والفعل بعدها بأصله {${v[0]}}.` : `{${s[0]}} ← {don't} والفعل بأصله.`;
    return mk('neg', q, opts, ok, e, {[`doesn't ${v[1]}`]: 'بعد doesn\'t يرجع الفعل بدون s.', [`don't ${v[1]}`]: 'بعد don\'t لا s أبدًا.', [`doesn't ${v[0]}`]: 'doesn\'t للمفرد الغائب فقط.', [`don't ${v[0]}`]: 'don\'t لا تأتي مع المفرد الغائب.'}, 'psneg');
  },
  past() {
    const v = C.pick(V), s = C.pick(SING.concat(PLUR)), t = C.pick(PASTT);
    const q = `${s[0]} ___ ${OBJ[v[0]]} ${t}.`;
    const irr = v[2] !== v[0] + 'ed' && v[2] !== v[0] + 'd' && !/ied$/.test(v[2]);
    const e = `{${t}} تدل على الماضي ← {${v[2]}}` + (irr ? `، وهو تصريف شاذ لـ {${v[0]}} يُحفظ.` : '.');
    const wrong = {[v[0]]: 'هذا مضارع.', [v[1]]: 'هذا مضارع مع المفرد.', [v[3]]: 'التصريف الثالث يحتاج have/has قبله.', [v[0] + 'ed']: 'هذا فعل شاذ، لا نضيف له ed.'};
    const opts = [v[2], v[0], v[1]]; if (v[3] !== v[2]) opts.push(v[3]); else if (irr) opts.push(v[0] + 'ed'); if (new Set(opts).size < 4) { opts.push(v[4]); wrong[v[4]] = 'ينقصها فعل مساعد قبلها.'; }
    return mk(irr ? 'past-irr' : 'past', q, opts, v[2], e, wrong, 'past');
  },
  qdo() {
    const v = C.pick(V), r = Math.random();
    const s = C.pick(r < .4 ? SING : PLUR.filter(x => x[0] !== 'I')), past = r > .75, sing = SING.includes(s);
    const aux = past ? 'Did' : sing ? 'Does' : 'Do';
    const tail = past ? C.pick(PASTT) : C.pick(HAB.filter(x => !ADV.includes(x)));
    const q = `___ ${lowS(s[0]).replace(/^my /, 'your ')} ${v[0]} ${OBJ[v[0]]} ${tail}?`;
    const e = past ? `{${tail}} ماضٍ ← {Did} مع أي فاعل.` : sing ? `{${s[0]}} مفرد غائب + مضارع ← {Does}.` : `{${s[0]}} ليس مفردًا غائبًا ← {Do}.`;
    return mk('q-do', q, ['Do', 'Does', 'Did', 'Are'], aux, e, {Do: 'Do للمضارع مع I/you/we/they.', Does: 'Does للمضارع مع he/she/it.', Did: 'Did للماضي فقط.', Are: `Are مع صفة أو ing، و{${v[0]}} فعل عادي.`}, 'qdo');
  },
  be() {
    const r = Math.random(), past = r < .4;
    const subs = [['I', 'am', 'was'], ['He', 'is', 'was'], ['She', 'is', 'was'], ['It', 'is', 'was'], ['We', 'are', 'were'], ['They', 'are', 'were'], ['You', 'are', 'were'], ['My friends', 'are', 'were'], ['The room', 'is', 'was']];
    const s = C.pick(subs), thing = ['It', 'The room'].includes(s[0]);
    const adj = C.pick(thing ? ['clean', 'quiet', 'cold', 'ready'] : ['tired', 'happy', 'busy', 'at home', 'late', 'ready', 'hungry']);
    const t = past ? C.pick(['yesterday', 'last night', 'this morning']) : C.pick(['now', 'today', 'right now']);
    const ok = past ? s[2] : s[1];
    const opts = past ? ['was', 'were', s[1], 'been'] : ['am', 'is', 'are', 'be'];
    const e = past ? `{${t}} ماضٍ و{${s[0]}} ← {${ok}}.` : `{${s[0]}} ← {${ok}}.`;
    return mk('be', `${s[0]} ___ ${adj} ${t}.`, opts, ok, e, {am: past ? 'هذا مضارع، والجملة في الماضي.' : 'am مع I فقط.', is: past ? 'هذا مضارع، والجملة في الماضي.' : 'is للمفرد (he/she/it).', are: past ? 'هذا مضارع، والجملة في الماضي.' : 'are للجمع و you.', was: 'was للمفرد في الماضي.', were: 'were للجمع و you في الماضي.', been: 'been تحتاج have قبلها.', be: 'be بأصلها ما تجي بعد الفاعل.'}, 'be');
  },
  pcont() {
    const v = C.pick(V.filter(NOW_OK)), sing = Math.random() < .6, s = C.pick(sing ? SING : PLUR);
    const be = s[0] === 'I' ? 'am' : sing ? 'is' : 'are';
    const cue = C.pick(['Look!', 'Listen!', 'Right now,', 'At the moment,']);
    const ok = `${be} ${v[4]}`;
    const q = `${cue} ${cue.endsWith(',') && s[0] !== 'I' ? lowS(s[0]) : s[0]} ___ ${OBJ[v[0]]}.`;
    return mk('pcont', q, [ok, sing ? v[1] : v[0], v[4], `${be} ${v[0]}`], ok, `{${cue.replace(',', '')}} تعني الآن ← {${be}} + {${v[4]}}.`, {[v[1]]: 'هذا للعادة لا الآن.', [v[0]]: 'هذا للعادة لا الآن.', [v[4]]: 'ينقصها am/is/are.', [`${be} ${v[0]}`]: 'ينقصها ing.'}, 'pcont');
  },
  aan() {
    const W = [['apple', 'an'], ['egg', 'an'], ['hour', 'an'], ['umbrella', 'an'], ['honest answer', 'an'], ['orange', 'an'], ['idea', 'an'], ['engineer', 'an'], ['car', 'a'], ['university degree', 'a'], ['house', 'a'], ['useful book', 'a'], ['uniform', 'a'], ['book', 'a'], ['one-way ticket', 'a'], ['doctor', 'a']];
    const w = C.pick(W);
    const why = w[1] === 'an' ? `{${w[0]}} تبدأ بصوت حرف علة ← {an}.` : `{${w[0]}} تبدأ بصوت ساكن ← {a}` + (/^(u|E|o)/.test(w[0]) ? ' (الحكم على الصوت لا الحرف).' : '.');
    return mk('art', `I need ___ ${w[0]}.`, ['a', 'an', 'any', 'much'], w[1], why, {a: 'قبل صوت حرف علة نستخدم an.', an: 'قبل صوت ساكن نستخدم a.', any: 'any مع الجمع أو غير المعدود في النفي والسؤال.', much: 'much لغير المعدود، وهنا الاسم مفرد معدود.'}, 'aan');
  },
  pron() {
    const P = [['I', 'me', 'my', 'mine', 'myself', 'I\'m'], ['he', 'him', 'his', 'his', 'himself', 'he\'s'], ['she', 'her', 'her', 'hers', 'herself', 'she\'s'], ['we', 'us', 'our', 'ours', 'ourselves', 'we\'re'], ['they', 'them', 'their', 'theirs', 'themselves', 'they\'re']];
    const p = C.pick(P), type = C.pick(['obj', 'subj', 'poss']), cap = x => x === 'I' ? x : x[0].toUpperCase() + x.slice(1);
    const four = (ok, list) => [ok].concat(list.filter((x, i, a) => x !== ok && a.indexOf(x) === i)).slice(0, 4);
    const refl = 'ضمير انعكاسي معناه «نفسه»، يرجع للفاعل نفسه.';
    if (type === 'obj') return mk('pron-subj', `Please call ___ tonight.`, four(p[1], [p[0], p[2], p[4], p[3]]), p[1], `بعد الفعل {call} نحتاج ضمير مفعول ← {${p[1]}}.`, {[p[0]]: 'ضمير فاعل يأتي قبل الفعل.', [p[2]]: 'صفة ملكية تحتاج اسمًا بعدها.', [p[4]]: refl, [p[3]]: 'ضمير ملكية، وبعد الفعل نحتاج ضمير مفعول.'}, 'pron');
    if (type === 'subj') return mk('pron-subj', `___ live in Riyadh.`.replace('live', ['he', 'she'].includes(p[0]) ? 'lives' : 'live'), four(cap(p[0]), [cap(p[1]), cap(p[2]), cap(p[4]), cap(p[5])]), cap(p[0]), 'في بداية الجملة قبل الفعل ← ضمير فاعل.', {[cap(p[1])]: 'ضمير مفعول يأتي بعد الفعل لا قبله.', [cap(p[2])]: 'صفة ملكية تحتاج اسمًا بعدها.', [cap(p[4])]: refl, [cap(p[5])]: `{${cap(p[5])}} معناها ${cap(p[0])} + am/is/are، وما تجي قبل فعل عادي.`}, 'pron');
    return mk('pron-poss', `This car is ___.`, four(p[3], [p[2], p[1], p[4], p[0]]), p[3], `لا يوجد اسم بعد الفراغ ← ضمير ملكية {${p[3]}}.`, {[p[2]]: 'صفة الملكية تحتاج اسمًا بعدها.', [p[1]]: 'ضمير مفعول لا يدل على ملكية.', [p[4]]: refl, [p[0]]: 'ضمير فاعل يأتي قبل الفعل.'}, 'pron');
  },
  prept() {
    const T = [['Monday', 'on'], ['the weekend', 'at'], ['July', 'in'], ['2027', 'in'], ['7 o\'clock', 'at'], ['my birthday', 'on'], ['the morning', 'in'], ['night', 'at'], ['summer', 'in'], ['noon', 'at'], ['15 March', 'on'], ['the evening', 'in']];
    const t = C.pick(T);
    const why = {at: 'وقت دقيق أو تعبير ثابت ← at.', on: 'يوم أو تاريخ ← on.', in: 'شهر أو سنة أو فصل أو جزء من اليوم ← in.'};
    return mk('prep-time', `The meeting is ___ ${t[0]}.`, ['in', 'on', 'at', 'since'], t[1], why[t[1]], {in: 'in للشهر والسنة والفصل.', on: 'on لليوم والتاريخ.', at: 'at للساعة والوقت الدقيق.', since: 'since لنقطة بداية مع have والتصريف الثالث.'}, 'prept');
  },
  comp() {
    const A = [ // adj, comparative, superlative, wrong form, comparative frame, superlative frame
      ['tall', 'taller', 'the tallest', 'more tall', 'This tower is ___ than that one.', 'This is ___ tower in the city.'],
      ['cheap', 'cheaper', 'the cheapest', 'more cheap', 'This phone is ___ than that one.', 'This is ___ phone in the shop.'],
      ['big', 'bigger', 'the biggest', 'biger', 'Our house is ___ than theirs.', 'This is ___ house in the street.'],
      ['happy', 'happier', 'the happiest', 'happyer', 'Sara looks ___ today than yesterday.', 'Today is ___ day of my life.'],
      ['expensive', 'more expensive', 'the most expensive', 'expensiver', 'This car is ___ than that one.', 'This is ___ car in the showroom.'],
      ['beautiful', 'more beautiful', 'the most beautiful', 'beautifuller', 'This beach is ___ than that one.', 'This is ___ beach in the city.'],
      ['good', 'better', 'the best', 'gooder', 'This hotel is ___ than the old one.', 'This is ___ hotel in the city.'],
      ['bad', 'worse', 'the worst', 'badder', 'The traffic is ___ today than yesterday.', 'This is ___ film I have ever seen.']
    ];
    const a = C.pick(A), sup = Math.random() < .45;
    if (sup) return mk('comp', a[5], [a[2], a[1], a[0], 'the ' + a[1]], a[2], `مقارنة مع الكل + {the} ← تفضيل {${a[2]}}.`, {[a[1]]: 'هذه مقارنة بين شيئين فقط.', [a[0]]: 'الصفة بأصلها لا تعطي معنى الأفضل.', ['the ' + a[1]]: 'صيغة المقارنة للمقارنة بين شيئين، والجملة عن الكل.'}, 'comp');
    const long = /^more /.test(a[1]), irr = ['good', 'bad'].includes(a[0]);
    const why = long ? 'الصفة الطويلة تأخذ more لا er.' : irr ? `{${a[0]}} شاذة: {${a[1]}}.` : a[0] === 'big' ? 'big تُضاعف g: bigger.' : a[0] === 'happy' ? 'y بعد ساكن تصير i: happier.' : 'الصفة القصيرة تأخذ er لا more.';
    return mk('comp', a[4], [a[1], a[0], a[3], a[2]], a[1], `{than} مقارنة بين شيئين ← {${a[1]}}.`, {[a[0]]: 'نحتاج صيغة المقارنة قبل than.', [a[3]]: why, [a[2]]: 'التفضيل مع the للمقارنة مع الكل، و than لشيئين.'}, 'comp');
  }
};
C.genFor = function (skill) {
  const map = {'ps-s': 'ps3', 'neg': 'psneg', 'past': 'past', 'past-irr': 'past', 'q-do': 'qdo', 'be': 'be', 'pcont': 'pcont', 'art': 'aan', 'pron-subj': 'pron', 'pron-poss': 'pron', 'prep-time': 'prept', 'comp': 'comp'};
  const g = map[skill]; if (!g) return null;
  for (let i = 0; i < 8; i++) { const q = GEN[g](); if (q.k === skill || i === 7) return q; }
};
/* any question by id, including generated ones */
C.getQ = id => Q[id] || null;

/* ---------- state ---------- */
const fresh = () => ({
  v: 1, created: Date.now(), name: '', onboarded: false, placement: null,
  settings: {theme: 'auto', rate: 0.9, size: 1, mockSpec: 'classic', mockMin: 150, plays: 1, remind: '19:30'},
  lessons: {}, current: 'L04',
  skills: {}, log: [], mistakes: [], srs: {}, vocab: {},
  days: {}, totals: {q: 0, c: 0, sec: 0},
  mocks: [], mockRun: null, drills: [], ach: {},
  push: {}, cloud: {}
});
let S = null;
C.S = () => S;
function seedHistory(s) {
  // the learner's real starting point
  const d = C.today(new Date(Date.now() - 3 * DAY));
  s.lessons.L01 = {stage: 'done', quiz: [{d, score: 2, total: 5, imported: true}], best: 40, doneAt: d, weak: true};
  s.lessons.L02 = {stage: 'done', quiz: [{d, score: 5, total: 5, imported: true}], best: 100, doneAt: d};
  s.lessons.L03 = {stage: 'done', quiz: [{d, score: 4, total: 6, imported: true}], best: 67, doneAt: d, weak: true};
  s.lessons.L04 = {stage: 'intro', part: 0, pendingQuiz: true};
  const seed = (k, r) => { s.skills[k] = {n: r.length, c: r.filter(Boolean).length, r: r.slice()}; };
  seed('ps-s', [1, 0, 0, 1, 0]); seed('ps-use', [1, 0]);
  seed('neg', [1, 1, 1]); seed('past', [1, 1]); seed('past-irr', [1]);
  seed('q-do', [1, 1, 0, 1, 0, 1]);
  // gaps go into review right away
  ['L01-p0', 'L01-p6', 'L01-p7', 'L03-p3', 'L03-p4', 'L03-p6'].forEach(id => { s.srs[id] = {box: 0, due: Date.now(), k: Q[id].k, src: 'seed'}; });
}
C.load = function () {
  try { S = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { S = null; }
  if (!S) { S = fresh(); seedHistory(S); }
  S.settings = Object.assign(fresh().settings, S.settings || {});
  return S;
};
let saveT = null;
C.save = function (now) {
  clearTimeout(saveT);
  const run = () => {
    const txt = JSON.stringify(S);
    try { localStorage.setItem(KEY, txt); } catch (e) { console.warn(e); }
    idbPut(txt);
    C.cloudSoon && C.cloudSoon();
  };
  now ? run() : (saveT = setTimeout(run, 250));
};
C.replace = function (obj) { S = obj; S.settings = Object.assign(fresh().settings, S.settings || {}); C.save(true); };
C.reset = function () { S = fresh(); seedHistory(S); C.save(true); };
/* IndexedDB mirror: survives a cleared localStorage */
function idb() {
  return new Promise((res, rej) => { const r = indexedDB.open('step-coach', 1); r.onupgradeneeded = () => r.result.createObjectStore('kv'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
}
function idbPut(txt) { idb().then(db => { const t = db.transaction('kv', 'readwrite'); t.objectStore('kv').put(txt, 'state'); }).catch(() => {}); }
C.idbGet = () => idb().then(db => new Promise(res => { const r = db.transaction('kv').objectStore('kv').get('state'); r.onsuccess = () => res(r.result || null); r.onerror = () => res(null); })).catch(() => null);
C.persist = () => navigator.storage && navigator.storage.persist && navigator.storage.persist().catch(() => {});

/* ---------- recording answers ---------- */
C.day = (d = C.today()) => (S.days[d] = S.days[d] || {sec: 0, q: 0, c: 0});
C.record = function (q, ok, chosen, src) {
  const k = q.k, sk = S.skills[k] = S.skills[k] || {n: 0, c: 0, r: []};
  sk.n++; if (ok) sk.c++; sk.r.push(ok ? 1 : 0); if (sk.r.length > 12) sk.r.shift();
  S.totals.q++; if (ok) S.totals.c++;
  const d = C.day(); d.q++; if (ok) d.c++;
  S.log.push({k, sec: q.sec, lvl: q.lvl || 1, c: ok ? 1 : 0, t: Date.now(), src}); if (S.log.length > 800) S.log.splice(0, S.log.length - 800);
  const sid = q.gen ? 'gen:' + k : q.id;
  if (!ok) {
    S.mistakes.push({id: q.gen ? null : q.id, gq: q.gen ? {q: q.q, o: q.o, a: q.a, e: q.e, k} : null, k, ch: chosen, src, t: Date.now(), fixed: 0});
    if (S.mistakes.length > 400) S.mistakes.splice(0, S.mistakes.length - 400);
    S.srs[sid] = {box: 0, due: Date.now() + (src === 'review' ? 10 * 6e4 : 6 * 36e5), k, src};
  } else if (S.srs[sid] && src !== 'review') {
    // a correct answer outside review doesn't clear it, review does
  }
  C.save();
};
/* review outcome moves the item through spaced boxes */
const BOX = [0, 1, 3, 7, 16, 35];
C.reviewResult = function (sid, ok) {
  const it = S.srs[sid]; if (!it) return;
  if (ok) {
    it.box = Math.min(it.box + 1, BOX.length - 1);
    it.due = Date.now() + BOX[it.box] * DAY;
    if (it.box >= 2) S.mistakes.forEach(m => { if (m.k === it.k && (m.id === sid || sid.startsWith('gen:')) && !m.fixed) m.fixed = Date.now(); });
    if (it.box >= BOX.length - 1) delete S.srs[sid];
  } else { it.box = 0; it.due = Date.now() + 6 * 36e5; }
  C.save();
};
C.dueReviews = () => Object.entries(S.srs).filter(([, v]) => v.due <= Date.now()).sort((a, b) => a[1].due - b[1].due).map(([id, v]) => Object.assign({sid: id}, v));
/* a review item: half the time a sibling question with the same skill, so it tests understanding, not memory */
C.reviewQuestion = function (item) {
  if (item.sid.startsWith('gen:')) return C.genFor(item.k) || C.siblingQ(item.k, null);
  const orig = Q[item.sid];
  if (!orig) return C.genFor(item.k) || C.siblingQ(item.k, null);
  if (item.box >= 1 && Math.random() < .6) { const s = C.siblingQ(item.k, item.sid); if (s) return s; }
  return orig;
};
C.siblingQ = function (k, exclude) {
  const g = Math.random() < .5 ? C.genFor(k) : null; if (g) return g;
  const ids = (BYSKILL[k] || []).filter(id => id !== exclude && !Q[id].placement);
  return ids.length ? Q[C.pick(ids)] : C.genFor(k);
};
/* after a wrong answer: another question on the same skill, no harder than the missed one.
   passage questions stay on the same passage; a listening clip is never swapped for a new one */
C.followQ = function (q, used = new Set()) {
  const ok = x => x && x.id !== q.id && !used.has(x.id) && !x.placement && x.k === q.k;
  if (q.p) {
    const same = Object.values(Q).find(x => ok(x) && x.p === q.p);
    if (same || q.t === 'listen') return same || null;
    const other = Object.values(Q).filter(x => ok(x) && x.p && x.t !== 'listen');
    return C.pick(other.filter(x => x.lesson).length ? other.filter(x => x.lesson) : other) || null;
  }
  const g = C.genFor(q.k); if (g && g.k === q.k && !used.has(g.id) && Math.random() < .5) return g;
  const ids = (BYSKILL[q.k] || []).map(id => Q[id]).filter(x => ok(x) && !x.p && x.t !== 'listen');
  const easy = ids.filter(x => (x.d || 2) <= (q.d || 2));
  return C.pick(easy.length ? easy : ids) || (g && g.k === q.k ? g : null);
};

/* ---------- vocabulary ---------- */
C.allWords = function () {
  if (C._words) return C._words;
  const seen = {}, out = [];
  STEP.lessons.forEach(L => (L.words || []).forEach(([w, m]) => { if (!seen[w]) { seen[w] = 1; out.push({w, m, L: L.id, ph: L.ph}); } }));
  STEP.vocabExtra.forEach(([w, m, ex]) => { if (!seen[w]) { seen[w] = 1; out.push({w, m, ex, ph: 3}); } });
  return (C._words = out);
};
C.unlockedWords = function () {
  const cur = LESSON[S.current] ? LESSON[S.current].idx : 99;
  return C.allWords().filter(x => x.L ? LESSON[x.L].idx <= cur : C.phaseReached(3));
};
C.dueWords = function (limitNew = 5) {
  const now = Date.now(), due = [], fresh = [];
  C.unlockedWords().forEach(x => { const v = S.vocab[x.w]; if (!v) fresh.push(x); else if (v.due <= now) due.push(x); });
  return due.concat(fresh.slice(0, Math.max(0, limitNew - C.newWordsToday())));
};
C.newWordsToday = () => Object.values(S.vocab).filter(v => v.first === C.today()).length;
C.wordResult = function (w, ok) {
  const v = S.vocab[w] = S.vocab[w] || {box: 0, due: 0, first: C.today(), n: 0, c: 0};
  v.n++; if (ok) v.c++;
  if (ok) { v.box = Math.min(v.box + 1, BOX.length - 1); v.due = Date.now() + BOX[v.box] * DAY; } else { v.box = 0; v.due = Date.now() + 5 * 6e4; }
  C.save();
};
C.wordsLearned = () => Object.values(S.vocab).filter(v => v.box >= 2).length;

/* ---------- mastery ---------- */
C.skillAcc = k => { const s = S.skills[k]; if (!s || !s.r.length) return null; return Math.round(s.r.reduce((a, b) => a + b, 0) / s.r.length * 100); };
C.skillState = function (k) {
  const s = S.skills[k]; if (!s || s.r.length < 3) return 'new';
  const acc = C.skillAcc(k), last = s.r.slice(-5);
  if (s.r.length >= 5 && acc >= 80 && last.filter(Boolean).length >= 4) return 'mastered';
  if (acc < 60) return 'weak';
  return 'learning';
};
C.lessonDone = id => (S.lessons[id] || {}).stage === 'done';
C.lessonState = id => {
  if (C.lessonDone(id)) return 'done';
  if (id === S.current) return 'current';
  const L = LESSON[id], cur = LESSON[S.current];
  return L.idx < cur.idx ? 'done' : 'locked';
};
C.phaseProgress = ph => {
  const ls = C.PHASE_LESSONS(ph);
  if (ls.length) return {done: ls.filter(L => C.lessonDone(L.id)).length, total: ls.length};
  const g = STEP.phases[ph - 1].gate; const ok = S.mocks.filter(m => m.kind === 'full' && m.score >= g.min).length;
  return {done: Math.min(ok, g.mock), total: g.mock};
};
C.phaseDone = ph => { const p = C.phaseProgress(ph); return p.done >= p.total; };
C.phaseReached = ph => { for (let i = 1; i < ph; i++) if (!C.phaseDone(i) && C.PHASE_LESSONS(i).length) return false; return true; };
C.currentPhase = () => { for (const p of STEP.phases) if (!C.phaseDone(p.id)) return p.id; return 7; };
C.advance = function () {
  const L = LESSON[S.current];
  const next = STEP.lessons.find(x => x.idx > L.idx && !C.lessonDone(x.id));
  if (next) { S.current = next.id; S.lessons[next.id] = S.lessons[next.id] || {stage: 'intro', part: 0}; }
  C.save();
  return next;
};

/* ---------- estimated STEP score (rough, honest) ---------- */
const F = {1: .65, 2: .82, 3: 1};
C.sectionStats = function (sec, n = 60) {
  const L = S.log.filter(x => x.sec === sec).slice(-n);
  if (!L.length) return null;
  const acc = L.reduce((a, x) => a + x.c, 0) / L.length;
  const f = L.reduce((a, x) => a + F[x.lvl || 1], 0) / L.length;
  return {n: L.length, acc: Math.round(acc * 100), eff: acc * f};
};
C.estimate = function () {
  const W = S.settings.mockSpec === 'no-ca' ? {rd: 40, gr: 40, ls: 20} : {rd: 40, gr: 30, ls: 20, ca: 10};
  let tot = 0, ready = true;
  for (const s in W) { const st = C.sectionStats(s); if (!st || st.n < 12) { ready = false; tot += 0; } else tot += W[s] * st.eff; }
  const full = S.mocks.filter(m => m.kind === 'full').slice(-2);
  if (full.length) { const m = full.reduce((a, x) => a + x.score, 0) / full.length; return {score: Math.round(ready ? .65 * m + .35 * tot : m), ready: true, fromMock: true}; }
  return {score: Math.round(tot), ready};
};

/* ---------- streak & time ---------- */
C.studied = d => { const x = S.days[d]; return x && (x.sec >= 600 || x.q >= 10); };
C.streak = function () {
  let n = 0, d = new Date();
  if (!C.studied(C.today(d))) d = new Date(d.getTime() - DAY);
  while (C.studied(C.today(d))) { n++; d = new Date(d.getTime() - DAY); }
  return n;
};
C.bestStreak = function () {
  const ds = Object.keys(S.days).filter(C.studied).sort(); let best = 0, run = 0, prev = null;
  ds.forEach(d => { run = prev && (new Date(d) - new Date(prev)) === DAY ? run + 1 : 1; best = Math.max(best, run); prev = d; });
  return best;
};
let tick = null, lastTick = 0;
C.timerOn = function () {
  if (tick) return; lastTick = Date.now();
  tick = setInterval(() => {
    if (document.hidden) { lastTick = Date.now(); return; }
    const now = Date.now(), dt = Math.min(30, Math.round((now - lastTick) / 1000)); lastTick = now;
    C.day().sec += dt; S.totals.sec += dt;
    if (S.mockRun && S.mockRun.live) S.mockRun.used += dt;
    C.save();
  }, 5000);
};
C.timerOff = function () { clearInterval(tick); tick = null; };

/* ---------- achievements ---------- */
const ACH = C.ACH = [
  {id: 'first', t: 'البداية', d: 'أول جلسة', ok: () => S.totals.q >= 1},
  {id: 's3', t: '3 أيام', d: 'سلسلة 3 أيام', ok: () => C.bestStreak() >= 3},
  {id: 's7', t: 'أسبوع كامل', d: 'سلسلة 7 أيام', ok: () => C.bestStreak() >= 7},
  {id: 's30', t: 'شهر التزام', d: 'سلسلة 30 يومًا', ok: () => C.bestStreak() >= 30},
  {id: 'q100', t: '100 سؤال', d: 'أجبت 100 سؤال', ok: () => S.totals.q >= 100},
  {id: 'q500', t: '500 سؤال', d: 'أجبت 500 سؤال', ok: () => S.totals.q >= 500},
  {id: 'q1000', t: 'ألف سؤال', d: 'أجبت 1000 سؤال', ok: () => S.totals.q >= 1000},
  {id: 'm5', t: '5 مهارات', d: 'أتقنت 5 مهارات', ok: () => Object.keys(S.skills).filter(k => C.skillState(k) === 'mastered').length >= 5},
  {id: 'm15', t: '15 مهارة', d: 'أتقنت 15 مهارة', ok: () => Object.keys(S.skills).filter(k => C.skillState(k) === 'mastered').length >= 15},
  {id: 'fix10', t: 'تصحيح', d: 'عالجت 10 أخطاء', ok: () => S.mistakes.filter(m => m.fixed).length >= 10},
  {id: 'w50', t: '50 كلمة', d: 'تعلمت 50 كلمة', ok: () => C.wordsLearned() >= 50},
  {id: 'w150', t: '150 كلمة', d: 'تعلمت 150 كلمة', ok: () => C.wordsLearned() >= 150},
  {id: 'h10', t: '10 ساعات', d: '10 ساعات تعلم', ok: () => S.totals.sec >= 36000},
  {id: 'ph1', t: 'التأسيس', d: 'أنهيت المرحلة الأولى', ok: () => C.phaseDone(1)},
  {id: 'ph2', t: 'القواعد', d: 'أنهيت المرحلة الثانية', ok: () => C.phaseDone(2)},
  {id: 'ph3', t: 'الفهم', d: 'أنهيت المرحلة الثالثة', ok: () => C.phaseDone(3)},
  {id: 'ph4', t: 'أقسام STEP', d: 'أنهيت المرحلة الرابعة', ok: () => C.phaseDone(4)},
  {id: 'mock1', t: 'أول محاكاة', d: 'أكملت محاكاة كاملة', ok: () => S.mocks.some(m => m.kind === 'full')},
  {id: 'mock80', t: '80+', d: 'محاكاة كاملة 80 فأكثر', ok: () => S.mocks.some(m => m.kind === 'full' && m.score >= 80)},
  {id: 'mock90', t: '90+', d: 'محاكاة كاملة 90 فأكثر', ok: () => S.mocks.some(m => m.kind === 'full' && m.score >= 90)}
];
C.checkAch = function () {
  const got = [];
  ACH.forEach(a => { if (!S.ach[a.id] && a.ok()) { S.ach[a.id] = C.today(); got.push(a); } });
  if (got.length) C.save();
  return got;
};

/* ---------- report for Claude ---------- */
C.report = function () {
  const est = C.estimate(), L = LESSON[S.current];
  const done = STEP.lessons.filter(x => C.lessonDone(x.id)).length;
  const lines = [];
  lines.push(`تقرير مدرّب STEP — ${C.today()}`);
  lines.push(`الدروس المكتملة: ${done}/${STEP.lessons.length} · الحالي: ${L.id} ${L.t} (مرحلة ${L.ph}) · مرحلة الدرس: ${(S.lessons[L.id] || {}).stage || 'intro'}`);
  lines.push(`الأسئلة: ${S.totals.q} · الدقة: ${C.pct(S.totals.c, S.totals.q)}% · وقت التعلم: ${C.fmtMin(S.totals.sec)} · السلسلة: ${C.streak()} (الأفضل ${C.bestStreak()})`);
  lines.push(`التقدير الحالي: ${est.ready ? est.score : 'بيانات غير كافية'} / الهدف 90`);
  const secs = ['rd', 'gr', 'ls', 'ca', 'vc'].map(s => { const st = C.sectionStats(s); return `${STEP.sections[s].n} ${st ? st.acc + '% (' + st.n + ')' : '—'}`; });
  lines.push('الأقسام: ' + secs.join(' · '));
  const ks = Object.keys(S.skills);
  lines.push('متقنة: ' + (ks.filter(k => C.skillState(k) === 'mastered').map(k => STEP.skills[k].n).join('، ') || '—'));
  const weak = ks.filter(k => ['weak', 'learning'].includes(C.skillState(k))).sort((a, b) => C.skillAcc(a) - C.skillAcc(b));
  lines.push('تحتاج تحسين:');
  weak.slice(0, 10).forEach(k => { const open = S.mistakes.filter(m => m.k === k && !m.fixed).length; lines.push(`- ${STEP.skills[k].n}: ${C.skillAcc(k)}% · أخطاء مفتوحة ${open}`); });
  lines.push('آخر الأخطاء:');
  S.mistakes.slice(-12).reverse().forEach(m => {
    const q = m.id ? Q[m.id] : m.gq; if (!q) return;
    const opts = q.o || [];
    lines.push(`- [${m.k}] ${q.q.replace(/\[\[|\]\]/g, '')} · اختار: ${opts[m.ch] != null ? opts[m.ch] : '?'} · الصحيح: ${opts[q.a] != null ? opts[q.a] : (q.words || []).join(' ')}${m.fixed ? ' (عولج)' : ''}`);
  });
  const qz = STEP.lessons.map(x => { const l = S.lessons[x.id]; return l && l.quiz && l.quiz.length ? `${x.id}: ${l.quiz.map(z => z.score + '/' + z.total).join(', ')}` : null; }).filter(Boolean);
  lines.push('اختبارات الدروس: ' + qz.join(' · '));
  if (S.placement) lines.push(`التقييم المبدئي: ${S.placement.score}/${S.placement.total}`);
  if (S.mocks.length) lines.push('المحاكاة: ' + S.mocks.slice(-5).map(m => `${m.d} ${m.kind} ${m.score}`).join(' · '));
  return lines.join('\n');
};
})();
