/* STEP coach: tabs, screens, settings, reminders, backup */
(function () {
'use strict';
const {esc, pct, fmtMin, ICON} = C;
const S = () => C.S();
const scr = () => document.getElementById('scr');
const REPO_SECRET_URL = 'https://github.com/meshal00010-boop/qatta/settings/secrets/actions/new';
const FB = window.QATTA_FIREBASE || {};

const TI = {};
['home', 'path', 'train', 'mist', 'prog', 'gear', 'chev', 'lock', 'flame', 'bell', 'cal', 'cloud', 'share', 'book', 'ear', 'pen', 'abc', 'layers', 'info', 'doc', 'trophy', 'target', 'download', 'trash', 'user'].forEach(k => { TI[k] = PHI(k); });
['home', 'path', 'train', 'mist', 'prog'].forEach(k => { TI[k + '_f'] = PHI(k + '_f'); });
C.TI = TI;
const TABS = [['home', 'اليوم'], ['path', 'المنهج'], ['train', 'التدريب'], ['mist', 'الأخطاء'], ['prog', 'التقدم']];
let tab = 'home', sub = null;

/* ---------- small UI pieces ---------- */
/* toast: a pill from the top that can be flicked away (pattern after sonner, MIT) */
C.toast = function (t, icon) {
  const el = document.getElementById('toast');
  el.innerHTML = `${icon || ''}<span>${esc(t)}</span>`;
  el.style.transform = ''; el.classList.remove('on'); void el.offsetWidth; el.classList.add('on');
  clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('on'), 2600);
};
(function toastSwipe() {
  const el = document.getElementById('toast'); let y0 = null;
  el.addEventListener('pointerdown', e => { y0 = e.clientY; el.setPointerCapture(e.pointerId); });
  el.addEventListener('pointermove', e => { if (y0 == null) return; const dy = Math.min(0, e.clientY - y0); el.style.transform = `translate(-50%, ${dy}px)`; });
  const up = e => { if (y0 == null) return; const dy = e.clientY - y0; y0 = null; el.style.transform = ''; if (dy < -45) el.classList.remove('on'); };
  el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
})();

/* bottom sheet with a drag handle: easing, close threshold and velocity follow vaul (MIT) */
const dlg = () => document.getElementById('dlg');
let sheetDone = null;
function closeSheet(v) { const d = dlg(); d.classList.remove('on'); const f = sheetDone; sheetDone = null; f && f(v); }
function openSheet(html, {cls = '', onDone} = {}) {
  const d = dlg();
  if (sheetDone) { const f = sheetDone; sheetDone = null; f(false); }
  d.innerHTML = `<div class="sh ${cls}"><div class="sh-grab" aria-hidden="true"><i></i></div><div class="sh-body">${html}</div></div>`;
  void d.offsetWidth; d.classList.add('on');
  sheetDone = onDone || null;
  d.onclick = e => { if (e.target === d) closeSheet(false); };
  const sh = d.querySelector('.sh'), grab = d.querySelector('.sh-grab');
  let y0 = null, t0 = 0, dy = 0;
  grab.onpointerdown = e => { y0 = e.clientY; t0 = Date.now(); dy = 0; sh.style.transition = 'none'; grab.setPointerCapture(e.pointerId); };
  grab.onpointermove = e => { if (y0 == null) return; dy = Math.max(0, e.clientY - y0); sh.style.transform = `translateY(${dy}px)`; };
  grab.onpointerup = grab.onpointercancel = () => {
    if (y0 == null) return; y0 = null; sh.style.transition = ''; sh.style.transform = '';
    const v = dy / Math.max(1, Date.now() - t0);
    if (dy > sh.offsetHeight * 0.25 || v > 0.4) closeSheet(false);
  };
  return d;
}
C.closeSheet = closeSheet;
C.confirm = function (text, yes = 'نعم', no = 'إلغاء', danger = false) {
  return new Promise(res => {
    const d = openSheet(`<p class="sh-q">${esc(text)}</p><div class="dlg-b"><button class="btn ${danger ? 'danger' : 'primary'}" data-v="1">${esc(yes)}</button><button class="btn ghost" data-v="0">${esc(no)}</button></div>`, {cls: 'ask', onDone: res});
    d.querySelectorAll('[data-v]').forEach(b => b.onclick = () => closeSheet(b.dataset.v === '1'));
  });
};
C.sheet = function (html, onMount) {
  const d = openSheet(`<button class="icon-btn dlg-x" aria-label="إغلاق">${ICON.x}</button>${html}`, {cls: 'sheetlike'});
  d.querySelector('.dlg-x').onclick = () => closeSheet(false);
  onMount && onMount(d);
  return () => closeSheet(false);
};
const row = (icon, title, value = '', attrs = '', chev = true) => `<button class="row tap" ${attrs}>${icon ? `<span class="r-ic">${icon}</span>` : ''}<span class="r-t">${title}</span><span class="r-v">${value}</span>${chev ? `<span class="r-ch">${TI.chev}</span>` : ''}</button>`;
const greet = () => { const h = new Date().getHours(); return h < 12 ? 'صباح الخير' : 'مساء الخير'; };
const arDate = () => new Intl.DateTimeFormat('ar-SA-u-nu-latn-ca-gregory', {weekday: 'long', day: 'numeric', month: 'long'}).format(new Date());
const SPEC = () => (S().settings.mockSpec === 'no-ca' ? {rd: 40, gr: 40, ls: 20} : {rd: 40, gr: 30, ls: 20, ca: 10});
const SEC_IC = {rd: 'book', gr: 'pen', ls: 'ear', ca: 'doc', vc: 'abc'};
/* 0–100 scale with the 90+ zone marked */
const ruler = (v, {ready = true, compact = false} = {}) => {
  const x = Math.max(0, Math.min(100, v || 0));
  return `<div class="ruler ${compact ? 'compact' : ''} ${ready ? '' : 'idle'}">
    <div class="rl-track"><i class="rl-zone"></i><i class="rl-fill" style="width:${ready ? x : 0}%"></i>${ready ? `<b class="rl-mark" style="inset-inline-start:${x}%"></b>` : ''}</div>
    ${compact ? '' : `<div class="rl-ticks">${[0, 20, 40, 60, 80, 90, 100].map(t => `<span style="inset-inline-start:${t}%" class="${t === 90 ? 'goal' : ''}">${t}</span>`).join('')}</div>`}
  </div>`;
};
C.rulerHTML = v => ruler(v);
const spark = vals => {
  if (vals.length < 2) return '';
  const w = 56, h = 20, n = vals.length;
  const pts = vals.map((v, i) => `${(w - (i / (n - 1)) * w).toFixed(1)},${(h - 2 - v / 100 * (h - 4)).toFixed(1)}`).join(' ');
  const last = pts.split(' ').pop().split(',');
  return `<svg class="spark" viewBox="0 0 ${w} ${h}" aria-hidden="true"><polyline points="${pts}"/><circle cx="${last[0]}" cy="${last[1]}" r="2.4"/></svg>`;
};
/* progress ring; idea after MKRingProgressView (MIT) and the Activity rings */
const ring = (f, size = 104, w = 10) => {
  const r = (size - w) / 2, L = 2 * Math.PI * r, x = Math.max(0, Math.min(1, f));
  return `<svg class="ring" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" aria-hidden="true"><circle class="rg-t" cx="${size / 2}" cy="${size / 2}" r="${r}" stroke-width="${w}"/><circle class="rg-f" cx="${size / 2}" cy="${size / 2}" r="${r}" stroke-width="${w}" stroke-dasharray="${L.toFixed(1)}" stroke-dashoffset="${(L * (1 - x)).toFixed(1)}" transform="rotate(-90 ${size / 2} ${size / 2})" style="--L:${L.toFixed(1)}"/></svg>`;
};
C.ringHTML = ring;
/* three-step strength meter (after Mural's fragile / growing / steady bars, MIT) */
const strength = acc => { const n = acc == null ? 0 : acc >= 85 ? 3 : acc >= 60 ? 2 : 1; return `<span class="str s${n}" aria-label="${n}/3"><i></i><i></i><i></i></span>`; };
C.strengthHTML = strength;
const heatLevel = m => (m >= 30 ? 4 : m >= 20 ? 3 : m >= 10 ? 2 : m > 0 ? 1 : 0);
/* segmented control with a sliding thumb (Framework7 "strong" segmented, MIT) */
const segPrev = {};
const segHTML = (key, opts, cur, act) => {
  const i = Math.max(0, opts.findIndex(([v]) => String(v) === String(cur)));
  const from = segPrev[key] != null ? segPrev[key] : i; segPrev[key] = i;
  return `<div class="seg" style="--n:${opts.length};--i:${from}" data-to="${i}"><i class="seg-hl"></i>${opts.map(([v, t], j) => `<button class="${j === i ? 'on' : ''}" data-act="${act}" data-arg="${act === 'set' ? key + ':' : ''}${v}">${t}</button>`).join('')}</div>`;
};
const weekDots = () => {
  const out = [];
  for (let i = 6; i >= 0; i--) { const dd = new Date(Date.now() - i * 864e5), d = C.today(dd); out.push(`<i class="${C.studied(d) ? 'on' : ''} ${i === 0 ? 'now' : ''}" title="${d}"></i>`); }
  return `<div class="week">${out.join('')}</div>`;
};

/* ---------- render root ---------- */
C.render = function () {
  const s = S();
  document.documentElement.dataset.theme = s.settings.theme;
  document.documentElement.style.setProperty('--fs', s.settings.size || 1);
  const tabs = document.getElementById('tabs');
  if (!s.onboarded) { tabs.hidden = true; return onboarding(); }
  tabs.hidden = !!sub;
  const ti = TABS.findIndex(x => x[0] === tab), tf = segPrev._tab != null ? segPrev._tab : ti; segPrev._tab = ti;
  tabs.innerHTML = `<i class="tab-hl" style="--i:${tf}" data-to="${ti}"></i>` + TABS.map(([id, t]) => `<button class="tab ${id === tab ? 'on' : ''}" data-t="${id}" aria-label="${t}">${id === tab ? TI[id + '_f'] : TI[id]}<span>${t}</span>${id === 'mist' && openMistakes() ? '<i class="dot"></i>' : ''}</button>`).join('');
  tabs.querySelectorAll('.tab').forEach(b => b.onclick = () => { if (tab === b.dataset.t && !sub) { scr().scrollTo({top: 0, behavior: 'smooth'}); return; } tab = b.dataset.t; sub = null; C.render(); scr().scrollTop = 0; });
  const v = sub ? SUB[sub] : VIEW[tab];
  scr().innerHTML = `<div class="page ${sub ? 'subpage' : 'v-' + tab}">${v()}</div>`;
  bind();
  navScroll();
  requestAnimationFrame(() => requestAnimationFrame(() => document.querySelectorAll('[data-to]').forEach(el => el.style.setProperty('--i', el.dataset.to))));
};
/* large title that hands over to a compact bar on scroll (Framework7 navbar-large, MIT) */
function navScroll() {
  const el = scr(), pg = el.firstElementChild; if (!pg) return;
  const f = () => pg.style.setProperty('--cp', Math.min(1, Math.max(0, (el.scrollTop - 8) / 40)).toFixed(3));
  el.onscroll = f; f();
}
C.go = (t, s2 = null) => { tab = t; sub = s2; C.render(); scr().scrollTop = 0; };
const openMistakes = () => S().mistakes.filter(m => !m.fixed).length;
function bind() {
  scr().querySelectorAll('[data-act]').forEach(el => el.onclick = e => { e.preventDefault(); ACT[el.dataset.act](el.dataset.arg, el); });
}
const head = (title, sub2 = '', btn = '') => `<div class="nav"><span class="nav-t">${title}</span><span class="nav-b">${btn}</span></div><header class="top">${sub2 ? `<div class="kicker">${sub2}</div>` : ''}<h1>${title}</h1></header>`;

/* ---------- today ---------- */
function todayBlocks() {
  const s = S(), d = s.days[C.today()] || {}, b = d.blocks || {};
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
  const curI = blocks.findIndex(b => !b.done);
  const stageF = {intro: 0, learn: .15 + .4 * (st.part || 0) / L.parts.length, practice: .6, quiz: .85, remedy: .7, done: 1}[st.stage] || 0;
  const due = C.dueReviews().length, words = C.dueWords(5).length;
  const late = new Date().getHours() >= 19 && mins < 10;
  const stageT = {intro: st.pendingQuiz ? 'اختبار الدرس بانتظارك' : 'لم يبدأ', learn: 'في الشرح', practice: 'في التطبيق', quiz: 'الاختبار القصير', remedy: 'تقوية قبل الإعادة'}[st.stage] || '';
  const lno = C.PHASE_LESSONS(L.ph).indexOf(L) + 1 || L.idx + 1;
  const stageBub = ['intro', 'learn', 'practice', 'quiz'].map((k, i) => { const order = {intro: 0, learn: 1, practice: 2, quiz: 3, remedy: 2, done: 4}[st.stage] || 0; return `<i class="${i < order ? 'on' : i === order ? 'cur' : ''}"></i>`; }).join('');
  return `
  ${head(`${greet()}${s.name ? '، ' + esc(s.name) : ''}`, arDate(), `<button class="icon-btn" data-act="settings" aria-label="الإعدادات">${TI.gear}</button>`)}
  ${!s.placement ? `<button class="banner tap" data-act="placement"><span><small>قبل الدرس الرابع</small><b>تقييم قصير لمستواك</b></span><em>13 سؤال · 5 د</em>${TI.chev}</button>` : ''}
  ${late && !doneAll ? `<div class="banner hl">${TI.bell}<span><b>حان وقت درس اليوم</b><small>30 دقيقة لمستقبلك</small></span></div>` : ''}
  <section class="today ${doneAll ? 'is-done' : ''}">
    <div class="td-top">
      <div class="td-ring">${ring(mins / 30)}<div class="td-c"><b class="fig">${mins}</b><small>من 30 د</small></div></div>
      <div class="td-s">
        <span class="t-st ${doneAll ? 'done' : ''}">${doneAll ? `${ICON.check}<span>أنجزت جلسة اليوم</span>` : started ? 'كمّل من حيث وقفت' : 'جلسة اليوم'}</span>
        <b class="td-l">${esc(L.t)}</b>
        <span class="td-en" dir="ltr">${esc(L.en)}</span>
      </div>
    </div>
    <ol class="plan4">${blocks.map((b, i) => `<li class="${b.done ? 'done' : i === curI ? 'cur' : ''}"><span class="p-n">${b.done ? ICON.check : i + 1}</span><b>${b.t}</b><small class="num">${b.m} د</small></li>`).join('')}</ol>
    <button class="btn primary wide" data-act="session">${doneAll ? 'جلسة إضافية' : started ? 'كمّل' : 'ابدأ جلسة اليوم'}</button>
  </section>
  <section class="metrics">
    <div class="m"><small>السلسلة</small><b class="fig">${streak}<sub>${streak === 1 ? 'يوم' : 'أيام'}</sub></b>${weekDots()}</div>
    <button class="m tap" data-act="tab" data-arg="prog"><small>التقدير</small><b class="fig">${est.ready ? est.score : '—'}<sub>/100</sub></b>${ruler(est.score, {ready: est.ready, compact: true})}</button>
    <div class="m"><small>الدقة</small><b class="fig">${s.totals.q ? pct(s.totals.c, s.totals.q) : '—'}<sub>${s.totals.q ? '%' : ''}</sub></b><div class="mbar"><i style="width:${s.totals.q ? pct(s.totals.c, s.totals.q) : 0}%"></i></div></div>
  </section>
  <h2 class="sec-h">الدرس الحالي</h2>
  <button class="lesson-now tap" data-act="lesson" data-arg="${L.id}">
    <span class="ln-code" dir="ltr">${L.id}</span>
    <span class="ln-k">المرحلة ${L.ph} · الدرس ${lno}</span>
    <b class="ln-t">${esc(L.t)}</b>
    <span class="ln-en" dir="ltr">${esc(L.en)}</span>
    <span class="ln-f"><span class="ln-bub">${stageBub}</span><span>${stageT}</span></span>
  </button>
  <div class="list">
    ${row(TI.mist, 'مراجعة الأخطاء', due ? `<span class="count">${due}</span>` : '', 'data-act="reviewNow"')}
    ${row(TI.layers, 'بطاقات المفردات', words ? `<span class="count soft">${words}</span>` : '', 'data-act="cards"')}
  </div>`;
};

/* ---------- curriculum ---------- */
VIEW.path = function () {
  const s = S(), cur = C.currentPhase();
  const done = STEP.lessons.filter(L => C.lessonDone(L.id)).length;
  return head('المنهج', `${done} من ${STEP.lessons.length} درسًا`) + `<div class="track">` + STEP.phases.map(ph => {
    const p = C.phaseProgress(ph.id), ls = C.PHASE_LESSONS(ph.id), isDone = p.done >= p.total, isCur = ph.id === C.LESSON[s.current].ph, open = ph.id === cur || isCur;
    let inner = '';
    if (ls.length) inner = ls.map((L, i) => {
      const state = C.lessonState(L.id), st = s.lessons[L.id] || {};
      const icon = state === 'done' ? `<i class="ls done">${ICON.check}</i>` : state === 'current' ? `<i class="ls cur">${i + 1}</i>` : `<i class="ls lock">${i + 1}</i>`;
      const right = state === 'done' ? (st.weak ? '<span class="tagm warn">تقوية</span>' : strength(st.best)) : state === 'current' ? `<span class="tagm cur">الآن</span>` : `<span class="lk">${TI.lock}</span>`;
      return `<button class="lrow ${state}" data-act="lesson" data-arg="${L.id}">${icon}<span class="lt"><b>${esc(L.t)}</b><small dir="ltr"><em>${L.id}</em>${esc(L.en)}</small></span>${right}</button>`;
    }).join('');
    else inner = `<div class="gate"><span>${ph.gate.mock} محاكاة كاملة بدرجة ${ph.gate.min}+</span><b class="num">${p.done}/${p.total}</b></div><button class="lrow current" data-act="tab" data-arg="train"><i class="ls cur">${ICON.fwd}</i><span class="lt"><b>ابدأ محاكاة</b><small>التدريب</small></span></button>`;
    return `<details class="phase ${isDone ? 'done' : ''} ${isCur ? 'cur' : ''}" ${open ? 'open' : ''}><summary><span class="ph-n">${isDone ? ICON.check : ph.id}</span><span class="ph-t"><b>${esc(ph.t)}</b><small>${esc(ph.d)}</small></span><span class="ph-p"><span class="num">${p.done}/${p.total}</span><span class="ph-bar"><i style="width:${pct(p.done, p.total)}%"></i></span></span></summary><div class="ph-body">${inner}</div></details>`;
  }).join('') + '</div>';
};

/* ---------- practice ---------- */
VIEW.train = function () {
  const s = S(), run = s.mockRun, spec = SPEC();
  const total = Object.values(spec).reduce((a, b) => a + b, 0);
  const drills = sec => s.drills.filter(d => d.sec === sec);
  const secs = ['rd', 'gr', 'ls', 'ca', 'vc'];
  return head('التدريب', '', `<button class="icon-btn" data-act="about" aria-label="عن الاختبار">${TI.info}</button>`) + `
  ${run && !run.done ? `<button class="banner tap" data-act="mock" data-arg="${run.kind}"><span><small>محاكاة لم تكتمل</small><b>${Object.keys(run.ans).length} من ${run.ids.length} · باقي ${Math.max(0, Math.round((run.limit - run.used) / 60))} د</b></span>${TI.chev}</button>` : ''}
  <button class="paper tap" data-act="mock" data-arg="full">
    <span class="pp-top"><span>محاكاة كاملة</span><span class="pp-code" dir="ltr">STEP · ${total}Q</span></span>
    <b class="pp-t">اختبار STEP</b>
    <span class="comp">${Object.entries(spec).map(([k, n]) => `<i class="c-${k}" style="flex:${n}"></i>`).join('')}</span>
    <span class="comp-l">${Object.entries(spec).map(([k, n]) => `<span><i class="c-${k}"></i>${STEP.sections[k].n} <b class="num">${n}</b></span>`).join('')}</span>
    <span class="pp-meta"><span><b class="num">${total}</b> سؤال</span><span><b class="num">${s.settings.mockMin}</b> دقيقة</span><span class="pp-go">ابدأ ${TI.chev}</span></span>
  </button>
  <div class="list">${row(TI.train, 'محاكاة مصغّرة', '<span class="num">25 سؤال · 35 د</span>', 'data-act="mock" data-arg="mini"')}</div>
  <h2 class="sec-h">حسب القسم</h2>
  <div class="list">${secs.map(k => { const ds = drills(k), last = ds.slice(-1)[0]; return row(TI[SEC_IC[k]], STEP.sections[k].n, `${spark(ds.slice(-6).map(x => pct(x.c, x.n)))}${last ? `<span class="num">${last.c}/${last.n}</span>` : ''}`, `data-act="drill" data-arg="${k}"`); }).join('')}</div>
  <div class="list">${row(TI.layers, 'بطاقات المفردات', `<span class="num">${C.wordsLearned()}</span>`, 'data-act="cards"')}</div>
  ${s.mocks.length ? `<h2 class="sec-h">سجل المحاكاة</h2><div class="list">${s.mocks.slice().reverse().slice(0, 8).map((m, i) => `<button class="row tap" data-act="mockres" data-arg="${s.mocks.length - 1 - i}"><span class="r-t">${m.kind === 'mini' ? 'مصغّرة' : 'كاملة'}<small class="r-sub num">${m.d}</small></span><span class="r-v"><span class="hbar"><i style="width:${m.score}%"></i><em></em></span><b class="num ${m.score >= 90 ? 'gold-t' : ''}">${m.score}</b></span><span class="r-ch">${TI.chev}</span></button>`).join('')}</div>` : ''}`;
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
  return head('الأخطاء') + `
  <section class="duo">
    <div><b class="num ${open ? 'bad-t' : ''}">${open}</b><small>تحتاج مراجعة</small></div>
    <div><b class="num good-t">${fixed}</b><small>عولجت</small></div>
    <div class="duo-bar"><i style="width:${pct(fixed, open + fixed)}%"></i></div>
  </section>
  ${segHTML('mfilter', seg, mFilter, 'mfilter')}
  ${open ? `<button class="btn primary wide" data-act="reviewMist">راجع أخطائي الآن</button>` : ''}
  ${!ms.length ? `<div class="empty">${TI.mist}<p>لا توجد أخطاء${mFilter !== 'all' ? ' في هذا القسم' : ''}</p></div>` : ''}
  ${groups.length ? `<div class="list">${groups.map(([k, x]) => {
    const sk = STEP.skills[k] || {n: k, why: ''}, acc = C.skillAcc(k);
    const state = x.f >= x.n ? 'good' : C.skillState(k) === 'weak' ? 'bad' : 'warn';
        return `<details class="mgroup"><summary><span class="mg-dot ${state}"></span><span class="mg-t"><b>${esc(sk.n)}</b><small>${esc(sk.why)}</small></span><span class="mg-r">${strength(acc)}<small class="num">${x.n - x.f} مفتوح${acc != null ? ` · ${acc}%` : ''}</small></span></summary>
      <div class="mg-list">${x.list.slice(-6).reverse().map(m => {
        const q = m.id ? C.Q[m.id] : m.gq; if (!q) return '';
        const qt = (q.q || '').replace(/\[\[(.+?)\]\]/g, '<u>$1</u>');
        const yours = Array.isArray(m.ch) ? m.ch.join(' ') : q.o && m.ch != null ? q.o[m.ch] : '—';
        const right = q.words ? q.words.join(' ') : q.o ? q.o[q.a] : '';
        return `<div class="mi ${m.fixed ? 'fixed' : ''}"><div class="mi-q" ${/[\u0600-\u06FF]/.test(q.q) ? '' : 'dir="ltr"'}>${C.fmtInline(qt).replace(/&lt;(\/?)u&gt;/g, '<$1u>')}</div><div class="mi-a"><span class="no"><i>${ICON.x}</i><bdi>${esc(yours)}</bdi></span><span class="yes"><i>${ICON.check}</i><bdi>${esc(right)}</bdi></span></div><div class="mi-e">${C.fmtInline(q.e || '')}</div></div>`;
      }).join('')}<button class="btn ghost small" data-act="reviewSkill" data-arg="${k}">تمارين على هذه المهارة</button></div></details>`;
  }).join('')}</div>` : ''}`;
};

/* ---------- progress ---------- */
VIEW.prog = function () {
  const s = S(), est = C.estimate();
  const doneL = STEP.lessons.filter(L => C.lessonDone(L.id)).length;
  const ks = Object.keys(s.skills);
  const mastered = ks.filter(k => C.skillState(k) === 'mastered');
  const weak = ks.filter(k => ['weak', 'learning'].includes(C.skillState(k))).sort((a, b) => C.skillAcc(a) - C.skillAcc(b));
  const fixed = s.mistakes.filter(m => m.fixed).length, total = s.mistakes.length;
  // 16-week calendar heatmap, weeks start on Sunday (idea after cal-heatmap, MIT)
  const WEEKS = 16, now = new Date(), start = new Date(now.getFullYear(), now.getMonth(), now.getDate() - now.getDay() - (WEEKS - 1) * 7);
  const cols = []; for (let w = 0; w < WEEKS; w++) { const c = []; for (let k = 0; k < 7; k++) { const dd = new Date(start.getFullYear(), start.getMonth(), start.getDate() + w * 7 + k); const d = C.today(dd); c.push(dd > now ? '<i class="fut"></i>' : `<i class="h${heatLevel(Math.round(((s.days[d] || {}).sec || 0) / 60))} ${d === C.today() ? 'now' : ''}" title="${d}"></i>`); } cols.push(`<span>${c.join('')}</span>`); }
  const studiedDays = Object.keys(s.days).filter(C.studied).length;
  const toward = Math.round(Math.min(1, doneL / STEP.lessons.length) * 100);
  const wk = ['ح', 'ن', 'ث', 'ر', 'خ', 'ج', 'س'];
  return head('التقدم', '', `<button class="icon-btn" data-act="report" aria-label="تقرير">${TI.share}</button>`) + `
  <section class="score">
    <div class="sc-row">
      <div><small>${est.ready ? (est.fromMock ? 'تقديرك من المحاكاة' : 'تقديرك الحالي') : 'التقدير'}</small><div class="sc-big"><b class="fig">${est.ready ? est.score : '—'}</b><span>/100</span></div></div>
      <div class="sc-goal"><small>الهدف</small><b class="fig" dir="ltr">90+</b></div>
    </div>
    ${ruler(est.score, {ready: est.ready})}
    <p class="sc-note">${est.ready ? (est.score >= 90 ? 'أنت في منطقة الهدف' : `باقي <b class="num">${90 - est.score}</b> درجة للهدف`) : 'يظهر بعد 12 إجابة على الأقل في كل قسم'}</p>
  </section>
  <section class="kpis">
    <div><b class="num">${doneL}<sub>/${STEP.lessons.length}</sub></b><small>دروس</small></div>
    <div><b class="num">${s.totals.q}</b><small>سؤال</small></div>
    <div><b class="num">${s.totals.q ? pct(s.totals.c, s.totals.q) + '%' : '—'}</b><small>دقة</small></div>
    <div><b class="num">${fmtMin(s.totals.sec)}</b><small>وقت التعلم</small></div>
    <div><b class="num">${C.streak()}<sub> · ${C.bestStreak()}</sub></b><small>السلسلة · الأفضل</small></div>
    <div><b class="num">${C.wordsLearned()}</b><small>كلمة محفوظة</small></div>
  </section>
  <h2 class="sec-h">الأقسام<span>الخط = 90%</span></h2>
  <div class="list bars">${['rd', 'gr', 'ls', 'ca', 'vc'].map(sec => { const st = C.sectionStats(sec); return `<div class="bar-row"><span class="br-ic">${TI[SEC_IC[sec]]}</span><span>${STEP.sections[sec].n}</span><div class="bar goal ${st && st.acc >= 90 ? 'hit' : ''}"><i style="width:${st ? st.acc : 0}%"></i></div><b class="num">${st ? st.acc + '%' : '—'}</b></div>`; }).join('')}</div>
  <h2 class="sec-h">أيام الدراسة<span class="num">${studiedDays} يوم</span></h2>
  <div class="heat"><div class="hm-days">${wk.map((x, k) => `<small>${k % 2 ? '' : x}</small>`).join('')}</div><div class="hm">${cols.join('')}</div></div>
  <div class="hm-key"><small>0</small><i class="h1"></i><i class="h2"></i><i class="h3"></i><i class="h4"></i><small>30+ د</small></div>
  <h2 class="sec-h">المراحل<span class="num">${toward}% من المنهج</span></h2>
  <div class="list bars">${STEP.phases.map(ph => { const p = C.phaseProgress(ph.id); return `<div class="bar-row"><span class="br-n num">${ph.id}</span><span>${esc(ph.t)}</span><div class="bar ${p.done >= p.total ? 'hit' : ''}"><i style="width:${pct(p.done, p.total)}%"></i></div><b class="num">${p.done}/${p.total}</b></div>`; }).join('')}</div>
  <h2 class="sec-h">أتقنتها<span class="num">${mastered.length}</span></h2>
  <div class="chips">${mastered.length ? mastered.map(k => `<span class="chip good">${ICON.check}${esc(STEP.skills[k].n)}</span>`).join('') : '<span class="muted small">تظهر بعد 5 إجابات أغلبها صحيحة في المهارة</span>'}</div>
  <h2 class="sec-h">تحتاج تحسين<span class="num">${weak.length}</span></h2>
  <div class="list">${weak.length ? weak.slice(0, 8).map(k => { const a = C.skillAcc(k); return `<button class="row tap" data-act="reviewSkill" data-arg="${k}"><span class="r-t">${esc(STEP.skills[k].n)}</span><span class="r-v">${strength(a)}<b class="num ${a < 60 ? 'bad-t' : ''}">${a}%</b></span><span class="r-ch">${TI.chev}</span></button>`; }).join('') : '<div class="row"><span class="muted">لا شيء الآن</span></div>'}</div>
  <h2 class="sec-h">سجل الأخطاء</h2>
  <div class="list bars"><div class="bar-row"><span class="br-ic">${TI.mist}</span><span>عولجت</span><div class="bar"><i style="width:${pct(fixed, total)}%"></i></div><b class="num">${fixed}/${total}</b></div></div>
  <h2 class="sec-h">الإنجازات<span class="num">${C.ACH.filter(a => s.ach[a.id]).length}/${C.ACH.length}</span></h2>
  <div class="ach">${C.ACH.map(a => `<div class="a ${s.ach[a.id] ? 'on' : ''}"><i>${s.ach[a.id] ? ICON.seal : TI.lock}</i><b>${esc(a.t)}</b><small>${esc(a.d)}</small></div>`).join('')}</div>
  <button class="btn ghost wide" data-act="report">${TI.share}<span>أرسل تقريري لـ Claude</span></button>`;
};

/* ---------- sub pages ---------- */
const SUB = {};
const back = t => `<div class="nav sub"><button class="back" data-act="back">${ICON.back}<span>رجوع</span></button><span class="nav-t">${t}</span><span class="nav-b"></span></div><header class="top"><h1>${t}</h1></header>`;
SUB.settings = function () {
  const s = S(), st = s.settings, push = s.push || {};
  const seg = (key, opts) => segHTML(key, opts, st[key], 'set');
  return back('الإعدادات') + `
  <h2 class="sec-h">الاسم</h2>
  <div class="list"><label class="row">${TI.user}<input id="nm" class="inp" placeholder="اسمك" value="${esc(s.name)}" maxlength="24"></label></div>
  <h2 class="sec-h">التذكير اليومي<span class="num">7:30 م</span></h2>
  <div class="list">
    ${row(TI.bell, 'إشعارات الآيفون', push.sub ? (push.saved ? '<span class="tagm good">مفعّلة</span>' : '<span class="tagm warn">خطوة أخيرة</span>') : '', 'data-act="push"')}
    ${row(TI.cal, 'تذكير في التقويم', '', 'data-act="ics"')}
  </div>
  <h2 class="sec-h">الصوت</h2>
  <div class="list"><div class="row col"><div class="r-line"><span>سرعة الاستماع</span><b id="rv" class="num">${st.rate.toFixed(2)}×</b></div><input type="range" id="rate" min="0.6" max="1.1" step="0.05" value="${st.rate}"></div>${row(TI.ear, 'تجربة الصوت', '', 'data-act="testVoice"', false)}</div>
  <h2 class="sec-h">المظهر</h2>
  <div class="list pad">${seg('theme', [['auto', 'تلقائي'], ['light', 'فاتح'], ['dark', 'داكن']])}${seg('size', [['0.94', 'خط صغير'], ['1', 'عادي'], ['1.1', 'كبير']])}</div>
  <h2 class="sec-h">المحاكاة</h2>
  <div class="list pad">${seg('mockSpec', [['classic', '4 أقسام'], ['no-ca', 'بدون التحليل']])}${seg('mockMin', [['120', '120 د'], ['150', '150 د'], ['180', '180 د']])}${seg('plays', [['1', 'الصوت مرة'], ['2', 'مرتين']])}</div>
  <h2 class="sec-h">حفظ التقدم</h2>
  <div class="list">
    ${row(TI.cloud, 'نسخة سحابية', s.cloud && s.cloud.on ? `<span class="tagm good num">${s.cloud.last ? new Date(s.cloud.last).toLocaleTimeString('en-GB', {hour: '2-digit', minute: '2-digit'}) : 'مفعّلة'}</span>` : '', 'data-act="cloud"')}
    ${row(TI.share, 'تصدير نسخة احتياطية', '', 'data-act="export"')}
    ${row(TI.download, 'استيراد نسخة', '', 'data-act="import"')}
    ${row(TI.doc, 'أرسل تقريري لـ Claude', '', 'data-act="report"')}
  </div>
  <div class="list">${row(TI.info, 'عن اختبار STEP والمصادر', '', 'data-act="about"')}</div>
  <div class="list">${row(TI.trash, '<span class="bad-t">مسح التقدم</span>', '', 'data-act="reset"', false)}</div>
  <p class="foot-note">بياناتك على جهازك${s.cloud && s.cloud.on ? ' ونسخة سحابية بمفتاحك' : ''}</p>`;
};
SUB.about = function () {
  return back('عن اختبار STEP') + `
  <article class="doc">
    <section><span class="src off">رسمي</span>
    <p>STEP اختبار كفايات اللغة الإنجليزية من هيئة تقويم التعليم والتدريب (قياس). يقيس الفهم لا الكتابة أو المحادثة، وكل أسئلته اختيار من متعدد، والدرجة من 100.</p>
    <p>دليل المركز الوطني للقياس (الإصدار الأقدم) يوزّع الاختبار هكذا: فهم المقروء 40%، التراكيب 30%، فهم المسموع 20%، التحليل الكتابي 10%.</p>
    <p class="muted small">لم أستطع فتح موقع الهيئة مباشرة من بيئة البناء، فهذه المعلومات من الدليل الرسمي الأقدم. تأكد من موقع qiyas / etec.gov.sa قبل التسجيل.</p></section>
    <section><span class="src un">غير رسمي · تجارب ومواقع تدريب</span>
    <p>مواقع تدريب تذكر أن الاختبار حاسوبي ونحو 100 سؤال، وبعضها يذكر أن التحليل الكتابي لم يعد قسمًا مستقلًا وأن التراكيب صارت 40%. لذلك تقدر تختار توزيع المحاكاة من الإعدادات.</p>
    <p>المختبرون يذكرون عادة أن المقطع الصوتي يُسمع مرة واحدة، وأن القراءة أطول قسم وتحتاج إدارة وقت.</p>
    <p>المدة غير منشورة بشكل أستطيع التحقق منه؛ المحاكاة هنا 150 دقيقة افتراضيًا وتقدر تغيّرها.</p></section>
    <section><span class="src">عن بنك الأسئلة</span>
    <p>كل الأسئلة والنصوص هنا من إعداد التطبيق على أنماط STEP الشائعة. ليست تجميعات ولا أسئلة مسرّبة، ولا يوجد ضمان أن أي سؤال سيأتي في الاختبار. الهدف أن تفهم القاعدة فتحل أي سؤال بنفس النمط.</p></section>
    <section><span class="src">التصميم</span>
    <p class="muted small" dir="ltr">Type: Readex Pro, Fraunces (SIL OFL 1.1). Icons: Phosphor Icons (MIT). Patterns adapted from open-source projects: answer choices and pressed controls from Khan Academy Perseus and Wonder Blocks (MIT); sheets from vaul (MIT); toasts from sonner (MIT); large titles, segmented controls and lists from Framework7 (MIT); lesson checkpoints from Oppia (Apache-2.0); calendar heatmap after cal-heatmap (MIT); strength bars and floating tab bar after Mural (MIT); rings after MKRingProgressView (MIT); swipe cards after MDCSwipeToChoose (MIT); easing from Open Props (MIT); answer streak after WordPecker (MIT).</p></section>
  </article>`;
};

/* ---------- onboarding ---------- */
let ob = 0;
function onboarding() {
  const s = S();
  const steps = [
    () => `<div class="onb"><div class="mark"><img src="icon-512.png" alt=""></div><h1>من مبتدئ<br>إلى <mark dir="ltr">90+</mark></h1><p class="muted">مدرّبك الشخصي لاختبار STEP. خطوة صغيرة كل يوم.</p><button class="btn primary wide" data-act="ob">ابدأ</button></div>`,
    () => `<div class="onb"><h1>وش نناديك؟</h1><input id="obn" class="inp big" placeholder="اسمك" maxlength="24" value="${esc(s.name)}"><button class="btn primary wide" data-act="ob">التالي</button></div>`,
    () => `<div class="onb left"><h1>سجلك حتى الآن</h1><div class="list">
      ${['L01', 'L02', 'L03'].map(id => { const L = C.LESSON[id], q = s.lessons[id].quiz[0]; const w = q.score / q.total < .8; return `<div class="row"><span class="r-t">${esc(L.t)}</span><span class="r-v"><b class="num">${q.score}/${q.total}</b>${w ? '<span class="tagm warn">نقوّيه</span>' : '<span class="tagm good">ممتاز</span>'}</span></div>`; }).join('')}
      <div class="row"><span class="r-t">${esc(C.LESSON.L04.t)}</span><span class="tagm cur">اختبار 8 أسئلة</span></div></div>
      <p class="muted">نبدأ بتقييم قصير، بعدها الدرس الرابع. فجوات الدرسين الأول والثالث تدخل مراجعتك اليومية.</p>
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
  mockres: i => C.showMockResult(S().mocks[+i]),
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
    if (!await C.confirm('يمسح كل تقدمك ويرجعك لبداية الدرس الرابع. متأكد؟', 'امسح', 'إلغاء', true)) return;
    if (!await C.confirm('ما يمكن التراجع. امسح فعلًا؟', 'نعم امسح', 'إلغاء', true)) return;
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
