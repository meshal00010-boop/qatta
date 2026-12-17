/* STEP coach: tabs, screens, settings, reminders, backup */
(function () {
'use strict';
const {esc, pct, fmtMin, ICON} = C;
const S = () => C.S();
const scr = () => document.getElementById('scr');
const REPO_SECRET_URL = 'https://github.com/meshal00010-boop/qatta/settings/secrets/actions/new';
const FB = window.QATTA_FIREBASE || {};

const TI = {
  home: '<svg viewBox="0 0 24 24"><path d="M4 10.5L12 4l8 6.5V20a1 1 0 01-1 1h-4.5v-6h-5v6H5a1 1 0 01-1-1z"/></svg>',
  path: '<svg viewBox="0 0 24 24"><path d="M5 4.5h9.5a4.5 4.5 0 010 9H9.5a3.5 3.5 0 000 7H19"/><circle cx="5" cy="4.5" r="1.6"/><circle cx="19" cy="20.5" r="1.6"/></svg>',
  train: '<svg viewBox="0 0 24 24"><circle cx="12" cy="13" r="7.5"/><path d="M12 9v4l2.5 2M9.5 2.5h5"/></svg>',
  mist: '<svg viewBox="0 0 24 24"><path d="M4.5 12a7.5 7.5 0 0112.9-5.2L20 9.5M20 4.5v5h-5M19.5 12a7.5 7.5 0 01-12.9 5.2L4 14.5M4 19.5v-5h5"/></svg>',
  prog: '<svg viewBox="0 0 24 24"><path d="M5 20V12M10 20V7M15 20v-5M20 20V4"/></svg>',
  gear: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z"/></svg>',
  chev: '<svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg>',
  lock: '<svg viewBox="0 0 24 24"><rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8.5 10.5V8a3.5 3.5 0 017 0v2.5"/></svg>',
  flame: '<svg viewBox="0 0 24 24"><path d="M12 21c-3.6 0-6-2.4-6-5.6 0-3.4 2.6-5 3.6-8.4 2 1.2 2.6 3 2.6 4.4 1-.6 1.6-1.8 1.6-3 2.4 1.8 4.2 4.2 4.2 7 0 3.2-2.4 5.6-6 5.6z"/></svg>',
  bell: '<svg viewBox="0 0 24 24"><path d="M6 16.5V11a6 6 0 0112 0v5.5l1.5 2h-15z"/><path d="M10 20.5a2.2 2.2 0 004 0"/></svg>',
  cal: '<svg viewBox="0 0 24 24"><rect x="4" y="5.5" width="16" height="15" rx="2.5"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/></svg>',
  cloud: '<svg viewBox="0 0 24 24"><path d="M7 18.5a4.5 4.5 0 01-.6-9 6 6 0 0111.5 1.6A3.8 3.8 0 0117.5 18.5z"/></svg>',
  share: '<svg viewBox="0 0 24 24"><path d="M12 15V3.5M8 7.5l4-4 4 4M6 12v7.5h12V12"/></svg>',
  book: '<svg viewBox="0 0 24 24"><path d="M4.5 5.5A2 2 0 016.5 3.5H19v15H6.5a2 2 0 00-2 2zM4.5 20.5V5.5"/></svg>',
  ear: '<svg viewBox="0 0 24 24"><path d="M7 9.5a5 5 0 0110 0c0 3-2.5 3.8-3 6.3a2.8 2.8 0 01-5.3.9"/><path d="M10 9.5a2 2 0 014 0"/></svg>',
  pen: '<svg viewBox="0 0 24 24"><path d="M4 20l1-4.5L15.5 5a2.1 2.1 0 013 3L8 18.5z"/></svg>',
  abc: '<svg viewBox="0 0 24 24"><path d="M3.5 17l3-9 3 9M4.5 14h4M12.5 8v9h3a2.2 2.2 0 000-4.5h-3M12.5 12.5h2.6a2.2 2.2 0 000-4.5h-2.6M21 9.5a3 3 0 100 6"/></svg>',
  layers: '<svg viewBox="0 0 24 24"><path d="M12 4l8.5 4.5L12 13 3.5 8.5z"/><path d="M3.5 12.5L12 17l8.5-4.5M3.5 16.5L12 21l8.5-4.5"/></svg>',
  info: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 8h.01"/></svg>',
  doc: '<svg viewBox="0 0 24 24"><path d="M6.5 3.5h7l4 4v13h-11z"/><path d="M13.5 3.5v4h4M9 12.5h6M9 16h6"/></svg>'
};
C.TI = TI;
const TABS = [['home', 'اليوم'], ['path', 'المنهج'], ['train', 'التدريب'], ['mist', 'الأخطاء'], ['prog', 'التقدم']];
let tab = 'home', sub = null;

/* ---------- small UI pieces ---------- */
C.toast = function (t) {
  let el = document.getElementById('toast');
  el.textContent = t; el.classList.add('on');
  clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('on'), 2600);
};
C.confirm = function (text, yes = 'نعم', no = 'إلغاء') {
  return new Promise(res => {
    const d = document.getElementById('dlg');
    d.innerHTML = `<div class="dlg-in"><p>${esc(text)}</p><div class="dlg-b"><button class="btn ghost" data-v="0">${esc(no)}</button><button class="btn primary" data-v="1">${esc(yes)}</button></div></div>`;
    d.classList.add('on');
    d.querySelectorAll('button').forEach(b => b.onclick = () => { d.classList.remove('on'); res(b.dataset.v === '1'); });
  });
};
C.sheet = function (html, onMount) {
  const d = document.getElementById('dlg');
  d.innerHTML = `<div class="dlg-in sheetlike"><button class="icon-btn dlg-x">${ICON.x}</button>${html}</div>`;
  d.classList.add('on');
  d.querySelector('.dlg-x').onclick = () => d.classList.remove('on');
  onMount && onMount(d);
  return () => d.classList.remove('on');
};
const ring = (f, size = 64, sw = 6, cls = '') => {
  const r = (size - sw) / 2, L = 2 * Math.PI * r;
  return `<svg class="ring-s ${cls}" viewBox="0 0 ${size} ${size}" style="width:${size}px;height:${size}px"><circle cx="${size / 2}" cy="${size / 2}" r="${r}" class="trk" stroke-width="${sw}"/><circle cx="${size / 2}" cy="${size / 2}" r="${r}" class="val" stroke-width="${sw}" stroke-dasharray="${L}" stroke-dashoffset="${L * (1 - Math.max(0, Math.min(1, f)))}"/></svg>`;
};
const row = (icon, title, value = '', attrs = '', chev = true) => `<button class="row tap" ${attrs}>${icon ? `<span class="r-ic">${icon}</span>` : ''}<span class="r-t">${title}</span><span class="r-v">${value}</span>${chev ? `<span class="r-ch">${TI.chev}</span>` : ''}</button>`;
const greet = () => { const h = new Date().getHours(); return h < 12 ? 'صباح الخير' : 'مساء الخير'; };
const arDate = () => new Intl.DateTimeFormat('ar-SA-u-nu-latn-ca-gregory', {weekday: 'long', day: 'numeric', month: 'long'}).format(new Date());

/* ---------- render root ---------- */
C.render = function () {
  const s = S();
  document.documentElement.dataset.theme = s.settings.theme;
  document.documentElement.style.setProperty('--fs', s.settings.size || 1);
  const tabs = document.getElementById('tabs');
  if (!s.onboarded) { tabs.hidden = true; return onboarding(); }
  tabs.hidden = !!sub;
  tabs.innerHTML = TABS.map(([id, t]) => `<button class="tab ${id === tab ? 'on' : ''}" data-t="${id}">${TI[id]}<span>${t}</span>${id === 'mist' && openMistakes() ? '<i class="dot"></i>' : ''}</button>`).join('');
  tabs.querySelectorAll('.tab').forEach(b => b.onclick = () => { if (tab === b.dataset.t && !sub) { scr().scrollTo({top: 0, behavior: 'smooth'}); return; } tab = b.dataset.t; sub = null; C.render(); scr().scrollTop = 0; });
  const v = sub ? SUB[sub] : VIEW[tab];
  scr().innerHTML = `<div class="page ${sub ? 'subpage' : ''}">${v()}</div>`;
  bind();
};
C.go = (t, s2 = null) => { tab = t; sub = s2; C.render(); scr().scrollTop = 0; };
const openMistakes = () => S().mistakes.filter(m => !m.fixed).length;
function bind() {
  scr().querySelectorAll('[data-act]').forEach(el => el.onclick = e => { e.preventDefault(); ACT[el.dataset.act](el.dataset.arg, el); });
}

/* ---------- today ---------- */
function todayBlocks() {
  const s = S(), d = s.days[C.today()] || {}, b = d.blocks || {};
  const st = (s.lessons[s.current] || {}).stage || 'intro';
  const rev = C.dueReviews().length + C.dueWords(4).length;
  return [
    {id: 'review', t: 'مراجعة', m: 5, done: b.review, note: rev ? `${Math.min(rev, 10)} عناصر` : 'خفيفة'},
    {id: 'learn', t: 'شرح', m: 10, done: b.learn, note: C.LESSON[s.current].t},
    {id: 'practice', t: 'تطبيق', m: 10, done: b.practice, note: 'حتى الإتقان'},
    {id: 'quiz', t: 'اختبار قصير', m: 5, done: b.quiz, note: 'قياس الفهم'}
  ];
}
const VIEW = {};
VIEW.home = function () {
  const s = S(), L = C.LESSON[s.current], st = s.lessons[s.current] || {stage: 'intro'};
  const d = s.days[C.today()] || {sec: 0};
  const mins = Math.round((d.sec || 0) / 60);
  const blocks = todayBlocks();
  const est = C.estimate();
  const streak = C.streak();
  const doneAll = blocks.every(b => b.done) || mins >= 30;
  const started = blocks.some(b => b.done) || mins > 0;
  const stageF = {intro: 0, learn: .15 + .4 * (st.part || 0) / L.parts.length, practice: .6, quiz: .85, remedy: .7, done: 1}[st.stage] || 0;
  const due = C.dueReviews().length, words = C.dueWords(5).length;
  const late = new Date().getHours() >= 19 && mins < 10;
  return `
  <header class="hdr"><div><div class="eyebrow">${arDate()}</div><h1>${greet()}${s.name ? '، ' + esc(s.name) : ''}</h1></div><button class="icon-btn soft" data-act="settings" aria-label="الإعدادات">${TI.gear}</button></header>
  ${!s.placement ? `<div class="card accent tap" data-act="placement"><div class="c-row"><div><div class="eyebrow">قبل الدرس الرابع</div><h3>تقييم قصير لمستواك</h3><p class="muted">13 سؤال · 5 دقائق</p></div><span class="go">${TI.chev}</span></div></div>` : ''}
  <section class="card session">
    <div class="s-top">
      <div class="s-ring">${ring(mins / 30, 76, 7, doneAll ? 'gold' : '')}<div><b>${mins}</b><small>من 30 د</small></div></div>
      <div class="s-head"><div class="eyebrow">جلسة اليوم</div><h2>${doneAll ? 'أنجزت جلسة اليوم' : started ? 'كمّل من حيث وقفت' : '30 دقيقة لمستقبلك'}</h2></div>
    </div>
    <ol class="blocks">${blocks.map(b => `<li class="${b.done ? 'done' : ''}"><i>${b.done ? ICON.check : ''}</i><span>${b.t}<small>${esc(b.note)}</small></span><em>${b.m} د</em></li>`).join('')}</ol>
    <button class="btn primary wide" data-act="session">${doneAll ? 'جلسة إضافية' : started ? 'كمّل' : 'ابدأ'}</button>
  </section>
  ${late && !doneAll ? `<div class="note">${TI.bell}<span>حان وقت درس STEP اليوم. خصص 30 دقيقة لمستقبلك.</span></div>` : ''}
  <div class="stats3">
    <div class="stat"><span class="st-ic flame ${streak ? 'on' : ''}">${TI.flame}</span><b>${streak}</b><small>${streak === 1 ? 'يوم متتالي' : 'أيام متتالية'}</small></div>
    <div class="stat tap" data-act="tab" data-arg="prog"><b>${est.ready ? est.score : '—'}</b><small>تقديرك من 90</small></div>
    <div class="stat"><b>${s.totals.q ? pct(s.totals.c, s.totals.q) + '%' : '—'}</b><small>الدقة</small></div>
  </div>
  <div class="g-h">الخطوة التالية</div>
  <section class="card tap lesson-card" data-act="lesson" data-arg="${L.id}">
    <div class="eyebrow">المرحلة ${L.ph} · ${esc(STEP.phases[L.ph - 1].t)} · درس ${L.idx + 1}</div>
    <h3>${esc(L.t)}</h3><div class="en-sub" dir="ltr">${esc(L.en)}</div>
    <div class="lbar"><i style="width:${Math.round(stageF * 100)}%"></i></div>
    <div class="muted small">${{intro: st.pendingQuiz ? 'اختبار الدرس بانتظارك' : 'لم يبدأ', learn: 'الشرح', practice: 'التطبيق', quiz: 'الاختبار القصير', remedy: 'تقوية قبل إعادة الاختبار'}[st.stage] || ''}</div>
  </section>
  <div class="group">
    ${row(TI.mist, 'مراجعة الأخطاء', due ? `<span class="pill">${due}</span>` : '', 'data-act="reviewNow"')}
    ${row(TI.layers, 'بطاقات المفردات', words ? `<span class="pill soft">${words}</span>` : '', 'data-act="cards"')}
  </div>`;
};

/* ---------- curriculum ---------- */
VIEW.path = function () {
  const s = S(), cur = C.currentPhase();
  const done = STEP.lessons.filter(L => C.lessonDone(L.id)).length;
  return `<header class="hdr"><div><h1>المنهج</h1><div class="muted">${done} من ${STEP.lessons.length} دروس</div></div></header>` + STEP.phases.map(ph => {
    const p = C.phaseProgress(ph.id), ls = C.PHASE_LESSONS(ph.id), isDone = p.done >= p.total, open = ph.id === cur || ph.id === C.LESSON[s.current].ph;
    let inner = '';
    if (ls.length) inner = ls.map(L => {
      const state = C.lessonState(L.id), st = s.lessons[L.id] || {};
      const icon = state === 'done' ? `<i class="ls done">${ICON.check}</i>` : state === 'current' ? '<i class="ls cur"></i>' : `<i class="ls lock">${TI.lock}</i>`;
      const right = state === 'done' ? (st.weak ? '<span class="pill warn">تقوية</span>' : st.best != null ? `<span class="muted">${st.best}%</span>` : '') : state === 'current' ? '<span class="pill">الحالي</span>' : '';
      return `<button class="lrow ${state}" data-act="lesson" data-arg="${L.id}">${icon}<span class="lt"><b>${esc(L.t)}</b><small dir="ltr">${esc(L.en)}</small></span>${right}</button>`;
    }).join('');
    else inner = `<div class="gate">${ph.gate.mock} محاكاة كاملة بدرجة ${ph.gate.min}+<b>${p.done}/${p.total}</b></div><button class="lrow" data-act="tab" data-arg="train"><i class="ls cur"></i><span class="lt"><b>ابدأ محاكاة</b><small>التدريب</small></span></button>`;
    return `<details class="phase ${isDone ? 'done' : ''}" ${open ? 'open' : ''}><summary><span class="ph-n">${isDone ? ICON.check : ph.id}</span><span class="ph-t"><b>${esc(ph.t)}</b><small>${esc(ph.d)}</small></span><span class="ph-p">${p.done}/${p.total}</span></summary><div class="ph-body">${inner}</div></details>`;
  }).join('');
};

/* ---------- practice ---------- */
VIEW.train = function () {
  const s = S(), run = s.mockRun;
  const secs = [['rd', TI.book], ['gr', TI.pen], ['ls', TI.ear], ['ca', TI.doc], ['vc', TI.abc]];
  const lastDrill = sec => { const x = s.drills.filter(d => d.sec === sec).slice(-1)[0]; return x ? `${x.c}/${x.n}` : ''; };
  const full = s.settings.mockSpec === 'no-ca' ? 100 : 100;
  return `<header class="hdr"><div><h1>التدريب</h1></div><button class="icon-btn soft" data-act="about" aria-label="عن الاختبار">${TI.info}</button></header>
  ${run && !run.done ? `<div class="card accent tap" data-act="mock" data-arg="${run.kind}"><div class="c-row"><div><div class="eyebrow">محاكاة غير مكتملة</div><h3>${Object.keys(run.ans).length} من ${run.ids.length} · ${Math.max(0, Math.round((run.limit - run.used) / 60))} د متبقية</h3></div><span class="go">${TI.chev}</span></div></div>` : ''}
  <section class="card mock-hero tap" data-act="mock" data-arg="full">
    <div class="eyebrow">محاكاة كاملة</div><h2>اختبار STEP</h2>
    <div class="mh-meta"><span>${full} سؤال</span><span>${s.settings.mockMin} دقيقة</span><span>${s.settings.mockSpec === 'no-ca' ? '3 أقسام' : '4 أقسام'}</span></div>
  </section>
  <div class="group">${row(TI.train, 'محاكاة مصغّرة', '25 سؤال · 35 د', 'data-act="mock" data-arg="mini"')}</div>
  <div class="g-h">تدريب حسب القسم</div>
  <div class="group">${secs.map(([k, ic]) => row(ic, STEP.sections[k].n, lastDrill(k), `data-act="drill" data-arg="${k}"`)).join('')}</div>
  <div class="group">${row(TI.layers, 'بطاقات المفردات', `${C.wordsLearned()} محفوظة`, 'data-act="cards"')}</div>
  ${s.mocks.length ? `<div class="g-h">سجل المحاكاة</div><div class="group">${s.mocks.slice().reverse().slice(0, 8).map(m => `<div class="row"><span>${m.d}<small class="muted"> · ${m.kind === 'mini' ? 'مصغّرة' : 'كاملة'}</small></span><b class="${m.score >= 90 ? 'gold-t' : ''}">${m.score}</b></div>`).join('')}</div>` : ''}`;
};

/* ---------- mistakes ---------- */
let mFilter = 'all';
VIEW.mist = function () {
  const s = S();
  const ms = s.mistakes.filter(m => mFilter === 'all' || (STEP.skills[m.k] || {}).sec === mFilter);
  const open = ms.filter(m => !m.fixed).length, fixed = ms.filter(m => m.fixed).length;
  const by = {};
  ms.forEach(m => { const x = by[m.k] = by[m.k] || {n: 0, f: 0, list: []}; x.n++; if (m.fixed) x.f++; x.list.push(m); });
  const groups = Object.entries(by).sort((a, b) => (b[1].n - b[1].f) - (a[1].n - a[1].f));
  const seg = [['all', 'الكل'], ['gr', 'تراكيب'], ['rd', 'قراءة'], ['ls', 'استماع'], ['ca', 'تحليل'], ['vc', 'مفردات']];
  return `<header class="hdr"><div><h1>الأخطاء</h1></div></header>
  <div class="seg-scroll"><div class="seg">${seg.map(([k, t]) => `<button class="${mFilter === k ? 'on' : ''}" data-act="mfilter" data-arg="${k}">${t}</button>`).join('')}</div></div>
  <div class="stats3 two"><div class="stat"><b class="bad-t">${open}</b><small>تحتاج مراجعة</small></div><div class="stat"><b class="good-t">${fixed}</b><small>عولجت</small></div></div>
  ${open ? `<button class="btn primary wide" data-act="reviewMist">راجع أخطائي الآن</button>` : ''}
  ${!ms.length ? `<div class="empty">${TI.mist}<p>لا توجد أخطاء مسجلة${mFilter !== 'all' ? ' في هذا القسم' : ''}.</p></div>` : ''}
  ${groups.map(([k, x]) => {
    const sk = STEP.skills[k] || {n: k, why: ''}, acc = C.skillAcc(k);
    const state = x.f >= x.n ? 'good' : C.skillState(k) === 'weak' ? 'bad' : 'warn';
    const label = x.f >= x.n ? 'تحسّن' : state === 'bad' ? 'ضعيف' : 'يتحسن';
    return `<details class="mgroup"><summary><span class="mg-t"><b>${esc(sk.n)}</b><small>${esc(sk.why)}</small></span><span class="mg-r"><span class="pill ${state}">${label}</span><small>${x.n - x.f}/${x.n}${acc != null ? ` · ${acc}%` : ''}</small></span></summary>
      <div class="mg-list">${x.list.slice(-6).reverse().map(m => {
        const q = m.id ? C.Q[m.id] : m.gq; if (!q) return '';
        const qt = (q.q || '').replace(/\[\[(.+?)\]\]/g, '<u>$1</u>');
        const yours = Array.isArray(m.ch) ? m.ch.join(' ') : q.o && m.ch != null ? q.o[m.ch] : '—';
        const right = q.words ? q.words.join(' ') : q.o ? q.o[q.a] : '';
        return `<div class="mi ${m.fixed ? 'fixed' : ''}"><div class="mi-q" ${/[\u0600-\u06FF]/.test(q.q) ? '' : 'dir="ltr"'}>${C.fmtInline(qt).replace(/&lt;(\/?)u&gt;/g, '<$1u>')}</div><div class="mi-a"><span class="bad-t">${esc(yours)}</span><span class="good-t">${esc(right)}</span></div><div class="mi-e">${C.fmtInline(q.e || '')}</div></div>`;
      }).join('')}<button class="btn ghost small" data-act="reviewSkill" data-arg="${k}">تمارين على هذه المهارة</button></div></details>`;
  }).join('')}`;
};

/* ---------- progress ---------- */
VIEW.prog = function () {
  const s = S(), est = C.estimate();
  const doneL = STEP.lessons.filter(L => C.lessonDone(L.id)).length;
  const ks = Object.keys(s.skills);
  const mastered = ks.filter(k => C.skillState(k) === 'mastered');
  const weak = ks.filter(k => ['weak', 'learning'].includes(C.skillState(k))).sort((a, b) => C.skillAcc(a) - C.skillAcc(b));
  const fixed = s.mistakes.filter(m => m.fixed).length, total = s.mistakes.length;
  const days = []; for (let i = 13; i >= 0; i--) { const d = C.today(new Date(Date.now() - i * 864e5)); days.push([d, Math.round(((s.days[d] || {}).sec || 0) / 60)]); }
  const maxM = Math.max(30, ...days.map(x => x[1]));
  const curF = (C.currentPhase() - 1) / 7 + (doneL / STEP.lessons.length) / 7;
  const toward = est.ready ? Math.min(1, est.score / 90) : Math.min(1, doneL / STEP.lessons.length * .85);
  return `<header class="hdr"><div><h1>التقدم</h1></div><button class="icon-btn soft" data-act="report" aria-label="تقرير">${TI.share}</button></header>
  <section class="card goal">
    <div class="goal-ring">${ring(toward, 132, 10, est.ready && est.score >= 90 ? 'gold' : '')}<div><b>${est.ready ? est.score : Math.round(toward * 100) + '%'}</b><small>${est.ready ? 'تقدير تقريبي' : 'نحو الجاهزية'}</small></div></div>
    <div class="goal-t"><div class="eyebrow">الهدف</div><h2>90+</h2><p class="muted small">${est.ready ? (est.fromMock ? 'مبني على آخر محاكاة وأدائك الأخير' : 'مبني على أدائك في الأقسام حسب مستوى الأسئلة') : 'يظهر التقدير بعد تدريب كافٍ على القراءة والتراكيب والاستماع'}</p></div>
  </section>
  <div class="statgrid">
    <div class="stat"><b>${doneL}<small>/${STEP.lessons.length}</small></b><small>دروس مكتملة</small></div>
    <div class="stat"><b>${s.totals.q}</b><small>سؤال</small></div>
    <div class="stat"><b>${s.totals.q ? pct(s.totals.c, s.totals.q) + '%' : '—'}</b><small>إجابات صحيحة</small></div>
    <div class="stat"><b>${fmtMin(s.totals.sec)}</b><small>وقت التعلم</small></div>
    <div class="stat"><b>${C.streak()}<small> · ${C.bestStreak()}</small></b><small>السلسلة · الأفضل</small></div>
    <div class="stat"><b>${C.wordsLearned()}</b><small>كلمة محفوظة</small></div>
  </div>
  <div class="g-h">الأقسام</div>
  <div class="group">${['rd', 'gr', 'ls', 'ca', 'vc'].map(sec => { const st = C.sectionStats(sec); return `<div class="bar-row"><span>${STEP.sections[sec].n}</span><div class="bar"><i style="width:${st ? st.acc : 0}%"></i></div><b>${st ? st.acc + '%' : '—'}</b></div>`; }).join('')}</div>
  <div class="g-h">آخر 14 يومًا</div>
  <div class="card days">${days.map(([d, m]) => `<div class="dcol ${m >= 30 ? 'full' : ''}"><i style="height:${Math.max(4, m / maxM * 100)}%"></i><small>${+d.slice(8)}</small></div>`).join('')}</div>
  <div class="g-h">المراحل</div>
  <div class="group">${STEP.phases.map(ph => { const p = C.phaseProgress(ph.id); return `<div class="bar-row"><span>${ph.id}. ${esc(ph.t)}</span><div class="bar ${p.done >= p.total ? 'gold' : ''}"><i style="width:${pct(p.done, p.total)}%"></i></div><b>${p.done}/${p.total}</b></div>`; }).join('')}</div>
  <div class="g-h">مهارات أتقنتها</div>
  <div class="chips">${mastered.length ? mastered.map(k => `<span class="chip good">${esc(STEP.skills[k].n)}</span>`).join('') : '<span class="muted">تظهر هنا بعد 5 إجابات أغلبها صحيحة في المهارة</span>'}</div>
  <div class="g-h">تحتاج تحسين</div>
  <div class="group">${weak.length ? weak.slice(0, 8).map(k => `<button class="row tap" data-act="reviewSkill" data-arg="${k}"><span class="r-t">${esc(STEP.skills[k].n)}</span><span class="r-v ${C.skillAcc(k) < 60 ? 'bad-t' : ''}">${C.skillAcc(k)}%</span><span class="r-ch">${TI.chev}</span></button>`).join('') : '<div class="row"><span class="muted">لا شيء الآن</span></div>'}</div>
  <div class="g-h">سجل الأخطاء</div>
  <div class="group"><div class="bar-row"><span>عولجت</span><div class="bar"><i style="width:${pct(fixed, total)}%"></i></div><b>${fixed}/${total}</b></div></div>
  <div class="g-h">الإنجازات</div>
  <div class="ach">${C.ACH.map(a => `<div class="a ${s.ach[a.id] ? 'on' : ''}"><i>${s.ach[a.id] ? ICON.check : ''}</i><b>${esc(a.t)}</b><small>${esc(a.d)}</small></div>`).join('')}</div>
  <button class="btn ghost wide" data-act="report">${TI.share}<span>أرسل تقريري لـ Claude</span></button>`;
};

/* ---------- sub pages ---------- */
const SUB = {};
const back = t => `<header class="hdr sub"><button class="back" data-act="back">${TI.chev.replace('M15 6l-6 6 6 6', 'M9 6l6 6-6 6')}<span>رجوع</span></button><h1>${t}</h1></header>`;
SUB.settings = function () {
  const s = S(), st = s.settings, push = s.push || {};
  const seg = (key, opts) => `<div class="seg">${opts.map(([v, t]) => `<button class="${String(st[key]) === String(v) ? 'on' : ''}" data-act="set" data-arg="${key}:${v}">${t}</button>`).join('')}</div>`;
  return back('الإعدادات') + `
  <div class="g-h">الاسم</div>
  <div class="group"><label class="row"><input id="nm" class="inp" placeholder="اسمك (اختياري)" value="${esc(s.name)}" maxlength="24"></label></div>
  <div class="g-h">التذكير اليومي · 7:30 م</div>
  <div class="group">
    ${row(TI.bell, 'إشعارات الآيفون', push.sub ? (push.saved ? '<span class="pill good">مفعّلة</span>' : '<span class="pill warn">خطوة أخيرة</span>') : '', 'data-act="push"')}
    ${row(TI.cal, 'تذكير في التقويم', '', 'data-act="ics"')}
  </div>
  <div class="g-h">الصوت</div>
  <div class="group"><div class="row col"><div class="r-line"><span>سرعة الاستماع</span><b id="rv">${st.rate.toFixed(2)}×</b></div><input type="range" id="rate" min="0.6" max="1.1" step="0.05" value="${st.rate}"></div>${row(TI.ear, 'تجربة الصوت', '', 'data-act="testVoice"', false)}</div>
  <div class="g-h">المظهر</div>
  <div class="group pad">${seg('theme', [['auto', 'تلقائي'], ['light', 'فاتح'], ['dark', 'داكن']])}<div class="sp"></div>${seg('size', [['0.94', 'صغير'], ['1', 'عادي'], ['1.1', 'كبير']])}</div>
  <div class="g-h">المحاكاة</div>
  <div class="group pad">${seg('mockSpec', [['classic', '4 أقسام'], ['no-ca', 'بدون التحليل الكتابي']])}<div class="sp"></div>${seg('mockMin', [['120', '120 د'], ['150', '150 د'], ['180', '180 د']])}<div class="sp"></div>${seg('plays', [['1', 'الصوت مرة'], ['2', 'مرتين']])}</div>
  <div class="g-h">حفظ التقدم</div>
  <div class="group">
    ${row(TI.cloud, 'نسخة سحابية', s.cloud && s.cloud.on ? `<span class="pill good">${s.cloud.last ? new Date(s.cloud.last).toLocaleTimeString('en-GB', {hour: '2-digit', minute: '2-digit'}) : 'مفعّلة'}</span>` : '', 'data-act="cloud"')}
    ${row(TI.share, 'تصدير نسخة احتياطية', '', 'data-act="export"')}
    ${row(TI.doc, 'استيراد نسخة', '', 'data-act="import"')}
    ${row(TI.share, 'أرسل تقريري لـ Claude', '', 'data-act="report"')}
  </div>
  <div class="group">${row(TI.info, 'عن اختبار STEP والمصادر', '', 'data-act="about"')}</div>
  <div class="group">${row('', '<span class="bad-t">مسح التقدم</span>', '', 'data-act="reset"', false)}</div>
  <p class="foot-note">البيانات محفوظة على جهازك فقط${s.cloud && s.cloud.on ? ' ونسخة سحابية خاصة بمفتاحك' : ''}.</p>`;
};
SUB.about = function () {
  return back('عن اختبار STEP') + `
  <div class="card prose-card">
    <div class="src off">رسمي</div>
    <p>STEP اختبار كفايات اللغة الإنجليزية من هيئة تقويم التعليم والتدريب (قياس). يقيس الفهم لا الكتابة أو المحادثة، وكل أسئلته اختيار من متعدد، والدرجة من 100.</p>
    <p>دليل المركز الوطني للقياس (الإصدار الأقدم) يوزّع الاختبار هكذا: فهم المقروء 40%، التراكيب 30%، فهم المسموع 20%، التحليل الكتابي 10%.</p>
    <p class="muted small">لم أستطع فتح موقع الهيئة مباشرة من بيئة البناء، فهذه المعلومات من الدليل الرسمي الأقدم. تأكد من موقع qiyas / etec.gov.sa قبل التسجيل.</p>
  </div>
  <div class="card prose-card">
    <div class="src un">غير رسمي · تجارب ومواقع تدريب</div>
    <p>مواقع تدريب تذكر أن الاختبار حاسوبي ونحو 100 سؤال، وبعضها يذكر أن التحليل الكتابي لم يعد قسمًا مستقلًا وأن التراكيب صارت 40%. لذلك تقدر تختار توزيع المحاكاة من الإعدادات.</p>
    <p>المختبرون يذكرون عادة أن المقطع الصوتي يُسمع مرة واحدة، وأن القراءة أطول قسم وتحتاج إدارة وقت.</p>
    <p>المدة غير منشورة بشكل أستطيع التحقق منه؛ المحاكاة هنا 150 دقيقة افتراضيًا وتقدر تغيّرها.</p>
  </div>
  <div class="card prose-card">
    <div class="src">عن بنك الأسئلة</div>
    <p>كل الأسئلة والنصوص هنا من إعداد التطبيق على أنماط STEP الشائعة. ليست تجميعات ولا أسئلة مسرّبة، ولا يوجد ضمان أن أي سؤال سيأتي في الاختبار. الهدف أن تفهم القاعدة فتحل أي سؤال بنفس النمط.</p>
  </div>`;
};

/* ---------- onboarding ---------- */
let ob = 0;
function onboarding() {
  const s = S();
  const steps = [
    () => `<div class="onb"><div class="logo-big"><img src="icon-512.png" alt=""></div><h1>مدرّبك لاختبار STEP</h1><p class="muted">من المستوى المبتدئ إلى 90+، بخطوات صغيرة كل يوم.</p><button class="btn primary wide" data-act="ob">ابدأ</button></div>`,
    () => `<div class="onb"><h1>وش نناديك؟</h1><input id="obn" class="inp big" placeholder="اسمك (اختياري)" maxlength="24" value="${esc(s.name)}"><button class="btn primary wide" data-act="ob">التالي</button></div>`,
    () => `<div class="onb left"><h1>هذا سجلك حتى الآن</h1><div class="group">
      ${['L01', 'L02', 'L03'].map(id => { const L = C.LESSON[id], q = s.lessons[id].quiz[0]; const w = q.score / q.total < .8; return `<div class="row"><span>${esc(L.t)}</span><span class="r-v">${q.score}/${q.total} ${w ? '<span class="pill warn">نقوّيه</span>' : '<span class="pill good">ممتاز</span>'}</span></div>`; }).join('')}
      <div class="row"><span>${esc(C.LESSON.L04.t)}</span><span class="pill">اختبار 8 أسئلة بانتظارك</span></div></div>
      <p class="muted">نبدأ بتقييم قصير، بعدها نكمل الدرس الرابع، والفجوات في الدرسين الأول والثالث تدخل مراجعتك اليومية.</p>
      <button class="btn primary wide" data-act="obdone">ابدأ التقييم</button></div>`
  ];
  scr().innerHTML = `<div class="page onbp">${steps[ob]()}<div class="dots">${steps.map((x, i) => `<i class="${i === ob ? 'on' : ''}"></i>`).join('')}</div></div>`;
  bind();
}

/* ---------- actions ---------- */
const ACT = {
  ob() { const n = document.getElementById('obn'); if (n) { S().name = n.value.trim(); C.save(); } ob++; onboarding(); },
  obdone() { const s = S(); s.onboarded = true; C.save(true); C.render(); C.runPlacement(); },
  tab: t => C.go(t),
  back: () => C.go(tab),
  settings: () => C.go(tab, 'settings'),
  about: () => C.go(tab, 'about'),
  placement: () => C.runPlacement(),
  session() { const s = S(); if (!s.placement) return C.runPlacement(); C.openLesson(s.current, {fromSession: true}); },
  lesson(id) {
    const st = C.lessonState(id);
    if (st === 'locked') return C.toast('يفتح بعد إتقان الدرس السابق');
    C.openLesson(id);
  },
  reviewNow: () => C.runReview(),
  reviewMist: () => C.reviewMistakes(),
  reviewSkill: k => (S().mistakes.some(m => m.k === k && !m.fixed) ? C.reviewMistakes(k) : C.skillDrill(k)),
  cards: () => C.runCards(),
  drill: sec => C.runDrill(sec),
  mock: k => C.startMock(k),
  mfilter: k => { mFilter = k; C.render(); },
  set(arg) {
    const [k, v] = arg.split(':'); const st = S().settings;
    st[k] = ['size', 'mockMin', 'plays'].includes(k) ? +v : v; C.save(); C.render();
  },
  testVoice: () => C.tts.play([['F', 'Hello! Are you ready for today\'s STEP lesson?'], ['M', 'Yes, let\'s start.']]),
  report: () => shareReport(),
  push: () => setupPush(),
  ics: () => { location.href = 'reminder.ics'; },
  export: () => exportBackup(),
  import: () => importBackup(),
  cloud: () => cloudSheet(),
  async reset() {
    if (!await C.confirm('يمسح كل تقدمك ويرجعك لبداية الدرس الرابع. متأكد؟', 'امسح')) return;
    if (!await C.confirm('ما يمكن التراجع. امسح فعلًا؟', 'نعم امسح')) return;
    C.reset(); ob = 0; C.go('home');
  }
};
document.addEventListener('input', e => {
  if (e.target.id === 'nm') { S().name = e.target.value.trim(); C.save(); }
  if (e.target.id === 'rate') { S().settings.rate = +e.target.value; document.getElementById('rv').textContent = (+e.target.value).toFixed(2) + '×'; C.save(); }
});

/* ---------- report for Claude ---------- */
async function shareReport() {
  const txt = C.report();
  try { await navigator.clipboard.writeText(txt); } catch (e) {}
  if (navigator.share) { try { await navigator.share({text: txt}); return; } catch (e) { if (e.name === 'AbortError') return; } }
  C.sheet(`<h3>تقريرك</h3><p class="muted">انسخه وأرسله لـ Claude.</p><textarea class="inp area" readonly>${esc(txt)}</textarea><button class="btn primary wide" id="cp">نسخ</button>`, d => {
    d.querySelector('#cp').onclick = async () => { const ta = d.querySelector('textarea'); ta.select(); try { await navigator.clipboard.writeText(txt); } catch (e) { document.execCommand('copy'); } C.toast('تم النسخ'); };
  });
}

/* ---------- reminders ---------- */
const isIOS = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const standalone = () => window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const b64u = buf => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const unb64u = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((s.length + 3) % 4)), c => c.charCodeAt(0));
async function setupPush() {
  const s = S();
  if (isIOS() && !standalone()) {
    return C.sheet(`<h3>ثبّت التطبيق أولًا</h3><p class="muted">الآيفون يسمح بالإشعارات للتطبيقات المضافة للشاشة الرئيسية فقط.</p>
      <ol class="steps"><li>افتح الرابط في Safari</li><li>اضغط زر المشاركة ${TI.share}</li><li>اختر «إضافة إلى الشاشة الرئيسية»</li><li>افتح التطبيق من الأيقونة وارجع هنا</li></ol>
      <button class="btn ghost wide" data-x="ics">${TI.cal}<span>أو استخدم تذكير التقويم الآن</span></button>`, d => { d.querySelector('[data-x=ics]').onclick = () => { location.href = 'reminder.ics'; }; });
  }
  if (!('Notification' in window) || !('serviceWorker' in navigator) || !('PushManager' in window)) return C.toast('الإشعارات غير مدعومة هنا. استخدم تذكير التقويم.');
  try {
    const perm = await Notification.requestPermission();
    if (perm !== 'granted') return C.toast('لازم تسمح بالإشعارات من إعدادات الآيفون');
    const reg = await navigator.serviceWorker.ready;
    if (!s.push.pub) {
      const kp = await crypto.subtle.generateKey({name: 'ECDSA', namedCurve: 'P-256'}, true, ['sign']);
      s.push.pub = b64u(await crypto.subtle.exportKey('raw', kp.publicKey));
      s.push.d = (await crypto.subtle.exportKey('jwk', kp.privateKey)).d;
    }
    let sub = await reg.pushManager.getSubscription();
    if (sub && s.push.sub && s.push.sub.endpoint !== sub.endpoint) { await sub.unsubscribe(); sub = null; }
    if (!sub) sub = await reg.pushManager.subscribe({userVisibleOnly: true, applicationServerKey: unb64u(s.push.pub)});
    const json = sub.toJSON();
    if (!s.push.sub || s.push.sub.endpoint !== json.endpoint) s.push.saved = false;
    s.push.sub = json; s.push.at = Date.now(); C.save(true);
    reg.showNotification('مدرّب STEP', {body: 'الإشعارات تعمل. التذكير اليومي 7:30 مساءً.', icon: 'icon-192.png', badge: 'icon-192.png', tag: 'test'});
    pushSecretSheet();
  } catch (e) { console.error(e); C.toast('تعذّر تفعيل الإشعارات: ' + (e.message || e)); }
}
function pushSecretSheet() {
  const s = S();
  const blob = btoa(JSON.stringify({pub: s.push.pub, priv: s.push.d, sub: s.push.sub, cloud: s.cloud && s.cloud.on ? s.cloud.key : null}));
  C.sheet(`<h3>خطوة أخيرة، مرة وحدة</h3><p class="muted">التذكير يرسله خادم GitHub كل يوم 7:30 مساءً. يحتاج مفتاح جهازك:</p>
    <ol class="steps"><li>انسخ المفتاح</li><li>افتح صفحة GitHub وسجّل دخولك</li><li>في Name اكتب <b class="en" dir="ltr">STEP_PUSH</b></li><li>الصق المفتاح في Secret واضغط Add secret</li></ol>
    <button class="btn primary wide" id="cpk">نسخ المفتاح</button><a class="btn ghost wide" href="${REPO_SECRET_URL}" target="_blank" rel="noopener">فتح GitHub</a>
    <button class="btn ghost wide" id="dn">سويتها</button>`, d => {
    d.querySelector('#cpk').onclick = async () => { try { await navigator.clipboard.writeText(blob); C.toast('تم نسخ المفتاح'); } catch (e) { C.sheet(`<textarea class="inp area" readonly>${blob}</textarea>`); } };
    d.querySelector('#dn').onclick = () => { s.push.saved = true; C.save(true); d.classList.remove('on'); C.render(); C.toast('تم. أول تذكير الليلة 7:30'); };
  });
}

/* ---------- backup ---------- */
function exportBackup() {
  const txt = JSON.stringify(S());
  const name = `step-backup-${C.today()}.json`;
  const file = new File([txt], name, {type: 'application/json'});
  if (navigator.canShare && navigator.canShare({files: [file]})) return navigator.share({files: [file], title: name}).catch(() => {});
  const a = document.createElement('a'); a.href = URL.createObjectURL(file); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
function importBackup() {
  const i = document.createElement('input'); i.type = 'file'; i.accept = 'application/json,.json';
  i.onchange = async () => {
    try {
      const obj = JSON.parse(await i.files[0].text());
      if (!obj || obj.v !== 1 || !obj.lessons) throw 0;
      if (!await C.confirm('تستبدل تقدمك الحالي بهذه النسخة؟', 'استبدال')) return;
      C.replace(obj); C.toast('تم استيراد النسخة'); C.render();
    } catch (e) { C.toast('الملف غير صالح'); }
  };
  i.click();
}
/* cloud copy in Firestore, addressed by a private random key */
const docUrl = key => `https://firestore.googleapis.com/v1/projects/${FB.projectId}/databases/(default)/documents/stepBackup/${key}?key=${FB.apiKey}`;
async function cloudPut() {
  const s = S(); if (!s.cloud || !s.cloud.on || !FB.apiKey) return;
  const lastDay = Object.keys(s.days).filter(C.studied).sort().pop() || '';
  const body = {fields: {d: {stringValue: JSON.stringify(Object.assign({}, s, {cloud: {on: true, key: s.cloud.key}}))}, t: {integerValue: String(Date.now())}, day: {stringValue: lastDay}}};
  const r = await fetch(docUrl(s.cloud.key), {method: 'PATCH', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(body)});
  if (!r.ok) throw new Error(r.status);
  s.cloud.last = Date.now(); s.cloud.err = null;
  try { localStorage.setItem('step-coach-v1', JSON.stringify(s)); } catch (e) {}
}
let cloudT = null;
C.cloudSoon = function () {
  const s = S(); if (!s.cloud || !s.cloud.on) return;
  clearTimeout(cloudT); cloudT = setTimeout(() => cloudPut().catch(e => { s.cloud.err = String(e.message || e); }), 15000);
};
document.addEventListener('visibilitychange', () => { if (document.hidden && S() && S().cloud && S().cloud.on) { clearTimeout(cloudT); cloudPut().catch(() => {}); } });
function cloudSheet() {
  const s = S(); s.cloud = s.cloud || {};
  C.sheet(`<h3>نسخة سحابية</h3><p class="muted">تُحفظ نسخة من تقدمك تلقائيًا، وتسترجعها على أي جهاز بالمفتاح. لا أحد يقدر يوصلها بدون المفتاح.</p>
    ${s.cloud.on ? `<div class="keybox" dir="ltr">${esc(s.cloud.key)}</div><button class="btn ghost wide" id="ck">نسخ المفتاح</button>${s.cloud.err ? `<p class="bad-t small">آخر محاولة فشلت (${esc(s.cloud.err)})</p>` : ''}<button class="btn ghost wide" id="off">إيقاف</button>` : `<button class="btn primary wide" id="on">تفعيل</button>`}
    <div class="sp"></div><input id="rk" class="inp" dir="ltr" placeholder="مفتاح للاسترجاع"><button class="btn ghost wide" id="rs">استرجاع</button>`, d => {
    const on = d.querySelector('#on');
    if (on) on.onclick = async () => {
      s.cloud = {on: true, key: s.cloud.key || C.uid(28)};
      try { await cloudPut(); C.save(true); d.classList.remove('on'); C.toast('تم حفظ أول نسخة'); C.render(); }
      catch (e) { s.cloud.on = false; C.save(true); C.toast(String(e.message) === '403' ? 'الخادم يحتاج تفعيل القواعد أولًا' : 'تعذّر الاتصال'); }
    };
    const ck = d.querySelector('#ck'); if (ck) ck.onclick = async () => { await navigator.clipboard.writeText(s.cloud.key).catch(() => {}); C.toast('تم النسخ'); };
    const off = d.querySelector('#off'); if (off) off.onclick = () => { s.cloud.on = false; C.save(true); d.classList.remove('on'); C.render(); };
    d.querySelector('#rs').onclick = async () => {
      const key = d.querySelector('#rk').value.trim(); if (key.length < 24) return C.toast('المفتاح غير صحيح');
      try {
        const r = await fetch(docUrl(key)); if (!r.ok) throw new Error(r.status);
        const j = await r.json(); const obj = JSON.parse(j.fields.d.stringValue);
        if (!await C.confirm('تستبدل تقدمك الحالي بالنسخة السحابية؟', 'استبدال')) return;
        obj.cloud = {on: true, key}; C.replace(obj); d.classList.remove('on'); C.toast('تم الاسترجاع'); C.render();
      } catch (e) { C.toast('ما لقيت نسخة بهذا المفتاح'); }
    };
  });
}
})();
