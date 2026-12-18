/* STEP coach: full and mini simulations */
(function () {
'use strict';
const {esc, shuffle, pct, ICON} = C;
const SEC_ORDER = ['rd', 'gr', 'ls', 'ca'];

function lessonPoolQs(filter) { return Object.values(C.Q).filter(q => q.lesson && !q.placement && q.t !== 'order' && filter(q)); }
function pickPassages(list, nQs) {
  const out = []; for (const P of shuffle(list)) { if (out.length >= nQs) break; out.push(...P); } return out.slice(0, nQs);
}
function build(kind, spec) {
  const Q = C.Q;
  const rdSets = STEP.bank.rd.map(P => P.qs.map((q, i) => `${P.id}-${i}`));
  const lsClips = STEP.bank.ls.map(P => P.qs.map((q, i) => `${P.id}-${i}`))
    .concat(['A26', 'A26b', 'A26c', 'A26d', 'A26e'].map(pid => Object.values(Q).filter(q => q.p === pid).map(q => q.id)));
  const grBank = STEP.bank.gr.map((q, i) => 'G-' + i);
  const grLesson = lessonPoolQs(q => q.sec === 'gr' && q.lvl >= 2 && !q.p).map(q => q.id);
  const caAll = STEP.bank.ca.map((q, i) => 'CA-' + i).concat(lessonPoolQs(q => q.sec === 'ca').map(q => q.id));
  // prefer questions not seen in earlier simulations
  const seen = new Set((C.S().mocks || []).flatMap(m => m.ids || []));
  const fresh = ids => shuffle(ids).sort((a, b) => seen.has(a) - seen.has(b));
  const freshSets = sets => shuffle(sets).sort((a, b) => a.filter(x => seen.has(x)).length / a.length - b.filter(x => seen.has(x)).length / b.length);
  const N = kind === 'mini' ? {rd: 10, gr: 8, ls: 5, ca: 2} : spec === 'no-ca' ? {rd: 40, gr: 40, ls: 20, ca: 0} : {rd: 40, gr: 30, ls: 20, ca: 10};
  const rd = pickPassages(freshSets(rdSets), N.rd);
  const ls = pickPassages(freshSets(lsClips), N.ls);
  const grPool = fresh(grBank).concat(fresh(grLesson));
  const gr = (kind === 'mini' ? fresh(grBank.concat(grLesson)) : grPool).slice(0, N.gr);
  const ca = fresh(caAll).slice(0, N.ca);
  return rd.concat(gr, ls, ca);
}

let tmr = null;
C.startMock = async function (kind) {
  const s = C.S();
  if (s.mockRun && !s.mockRun.done) {
    const same = s.mockRun.kind === kind;
    const r = await C.confirm(same ? 'عندك محاكاة لم تكتمل. تكمل منها؟' : 'عندك محاكاة أخرى لم تكتمل. تكملها أو تبدأ جديدة؟', 'أكمل', 'ابدأ جديدة');
    if (r) return openRun();
  }
  const ids = build(kind, s.settings.mockSpec);
  const min = kind === 'mini' ? 35 : s.settings.mockMin || 150;
  s.mockRun = {kind, ids, ans: {}, flags: {}, i: 0, used: 0, limit: min * 60, plays: {}, started: Date.now(), live: true, spec: s.settings.mockSpec};
  C.save(true);
  await intro(kind, ids, min);
};
async function intro(kind, ids, min) {
  C.P.open();
  try {
    const cnt = {}; ids.forEach(id => { const sec = C.Q[id].sec; cnt[sec] = (cnt[sec] || 0) + 1; });
    const rows = SEC_ORDER.filter(s => cnt[s]).map(s => `<div class="row"><span>${STEP.sections[s].n}</span><b>${cnt[s]}</b></div>`).join('');
    const r = await C.P.card({title: kind === 'mini' ? 'محاكاة مصغّرة' : 'محاكاة STEP كاملة', html: `<div class="group">${rows}<div class="row"><span>الوقت</span><b>${min} دقيقة</b></div><div class="row"><span>تشغيل المقطع الصوتي</span><b>${C.S().settings.plays === 1 ? 'مرة واحدة' : 'مرتين'}</b></div></div><p class="muted">الإجابات تظهر بعد التسليم. تقدر تطلع وترجع، والمؤقت يتوقف وأنت برا.</p>`, primary: 'ابدأ', secondary: 'لاحقًا'});
    if (r === 'b') return C.P.close();
    openRun(true);
  } catch (e) { if (e !== 'closed') console.error(e); }
}

function openRun(already) {
  const P = C.P;
  if (!already) P.open();
  const ov = document.getElementById('ov');
  const run = C.S().mockRun; run.live = true;
  ov.innerHTML = `<div class="ov-top mock"><button class="icon-btn" id="mX" aria-label="خروج">${ICON.x}</button><div class="m-mid"><b class="m-time" id="mT"></b><span class="m-sec" id="mS"></span></div><button class="icon-btn" id="mG" aria-label="الأسئلة">${ICON.grid}</button></div><div class="ov-prog thin"><i id="mP"></i></div><div class="ov-body" id="mB"></div><div class="ov-foot row3" id="mF"></div><div class="sheet" id="mGrid"></div>`;
  const body = ov.querySelector('#mB'), foot = ov.querySelector('#mF');
  ov.querySelector('#mX').onclick = () => { run.live = false; C.save(true); clearInterval(tmr); C.tts.stop(); P.close(); };
  ov.querySelector('#mG').onclick = () => grid(true);
  const total = run.ids.length;
  const show = () => {
    const id = run.ids[run.i], q = C.Q[id];
    ov.querySelector('#mS').textContent = `${STEP.sections[q.sec].n} · ${run.i + 1}/${total}`;
    ov.querySelector('#mP').style.width = pct(Object.keys(run.ans).length, total) + '%';
    const wrap = document.createElement('div'); wrap.className = 'q';
    body.innerHTML = ''; body.appendChild(wrap); body.scrollTop = 0;
    C.renderQ(wrap, q, {mode: 'test', selected: run.ans[run.i], onPick: ch => { run.ans[run.i] = ch; C.save(); ov.querySelector('#mP').style.width = pct(Object.keys(run.ans).length, total) + '%'; },
      audio: {limit: C.S().settings.plays || 1, used: run.plays[q.p] || 0, onPlay: n => { run.plays[q.p] = n; C.save(); }}});
    foot.innerHTML = `<button class="btn ghost" id="pv" ${run.i === 0 ? 'disabled' : ''}>${ICON.back}<span>السابق</span></button><button class="btn ghost flagb ${run.flags[run.i] ? 'on' : ''}" id="fl">${ICON.flag}</button><button class="btn primary" id="nx">${run.i === total - 1 ? 'مراجعة وتسليم' : '<span>التالي</span>' + ICON.fwd}</button>`;
    foot.querySelector('#pv').onclick = () => { if (run.i > 0) { C.tts.stop(); run.i--; C.save(); show(); } };
    foot.querySelector('#fl').onclick = e => { run.flags[run.i] = !run.flags[run.i]; e.currentTarget.classList.toggle('on'); C.save(); };
    foot.querySelector('#nx').onclick = () => { C.tts.stop(); if (run.i < total - 1) { run.i++; C.save(); show(); } else grid(true); };
  };
  const grid = open => {
    const g = ov.querySelector('#mGrid');
    if (!open) { g.classList.remove('on'); return; }
    let last = '';
    const cells = run.ids.map((id, i) => {
      const sec = C.Q[id].sec; let h = '';
      if (sec !== last) { h += `<div class="gsec">${STEP.sections[sec].n}</div>`; last = sec; }
      return h + `<button class="gc ${run.ans[i] != null ? 'a' : ''} ${run.flags[i] ? 'f' : ''} ${i === run.i ? 'cur' : ''}" data-i="${i}">${i + 1}</button>`;
    }).join('');
    const un = total - Object.keys(run.ans).length;
    g.innerHTML = `<div class="sheet-in"><div class="sh-grab"><i></i></div><div class="sheet-h"><b>ورقة الإجابة</b><button class="icon-btn" id="gX">${ICON.x}</button></div><div class="gcells">${cells}</div><div class="legend"><span><i class="a"></i>مُجاب</span><span><i class="f"></i>معلّم</span><span><i></i>لم يُجب</span></div>${un ? `<p class="muted">${un} بدون إجابة</p>` : ''}<button class="btn primary" id="sub">تسليم المحاكاة</button></div>`;
    g.classList.add('on');
    g.querySelector('#gX').onclick = () => grid(false);
    g.onclick = e => { if (e.target === g) grid(false); };
    g.querySelectorAll('.gc').forEach(b => b.onclick = () => { C.tts.stop(); run.i = +b.dataset.i; C.save(); grid(false); show(); });
    g.querySelector('#sub').onclick = async () => {
      const ok = un ? await C.confirm(`${un} سؤال بدون إجابة. تسلّم؟`, 'تسليم', 'رجوع') : true;
      if (ok) { grid(false); submit(); }
    };
  };
  const timeEl = ov.querySelector('#mT');
  let base = Date.now(), baseUsed = run.used;
  clearInterval(tmr);
  tmr = setInterval(() => {
    if (!C.P.isOpen() || !run.live) return clearInterval(tmr);
    if (run.used !== baseUsed) { base = Date.now(); baseUsed = run.used; }
    const left = Math.max(0, run.limit - run.used - Math.floor((Date.now() - base) / 1000));
    timeEl.textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
    timeEl.classList.toggle('low', left < 300);
    if (left <= 0) { clearInterval(tmr); C.toast('انتهى الوقت'); submit(); }
  }, 500);
  show();
}

async function submit() {
  clearInterval(tmr); C.tts.stop();
  const s = C.S(), run = s.mockRun; run.live = false; run.done = true;
  const qs = run.ids.map(id => C.Q[id]);
  const ans = qs.map((q, i) => ({chosen: run.ans[i] == null ? null : run.ans[i], ok: run.ans[i] === q.a}));
  qs.forEach((q, i) => C.record(q, ans[i].ok, ans[i].chosen, 'mock'));
  const sec = {};
  qs.forEach((q, i) => { const x = sec[q.sec] = sec[q.sec] || {c: 0, n: 0}; x.n++; if (ans[i].ok) x.c++; });
  const c = ans.filter(a => a.ok).length, score = pct(c, qs.length);
  const kind = run.kind === 'mini' ? 'mini' : 'full';
  s.mocks.push({d: C.today(), kind, score, c, n: qs.length, sec, used: run.used, ids: run.ids, ans: ans.map(a => a.chosen)});
  s.mockRun = null; C.save(true);
  const got = C.checkAch();
  showResult(qs, ans, {score, sec, used: run.used, kind, got});
}

function showResult(qs, ans, {score, sec, used, kind, got}) {
  const P = C.P;
  if (!P.isOpen()) P.open();
  const ov = document.getElementById('ov');
  ov.innerHTML = `<div class="ov-top"><button class="icon-btn" id="rX">${ICON.x}</button><div class="ov-lbl">نتيجة المحاكاة</div></div><div class="ov-body in" id="rB"></div><div class="ov-foot" id="rF"></div>`;
  ov.querySelector('#rX').onclick = () => P.close();
  const bySk = {};
  qs.forEach((q, i) => { const x = bySk[q.k] = bySk[q.k] || {c: 0, n: 0}; x.n++; if (ans[i].ok) x.c++; });
  const weak = Object.entries(bySk).filter(([, x]) => x.c / x.n < .75).sort((a, b) => a[1].c / a[1].n - b[1].c / b[1].n);
  const gap = Math.max(0, 90 - score);
  let h = `<div class="res"><div class="score-big ${score >= 90 ? 'gold' : ''}"><b>${score}</b><small>/ 100</small></div><h2>${score >= 90 ? 'وصلت للهدف' : score >= 75 ? `باقي ${gap} للهدف` : 'بداية نبني عليها'}</h2><p class="muted">${kind === 'mini' ? 'محاكاة مصغّرة' : 'محاكاة كاملة'} · ${C.fmtMin(used)}</p>${C.rulerHTML ? C.rulerHTML(score) : ''}</div>`;
  h += '<h3 class="sec-h">الأقسام</h3><div class="list bars">' + SEC_ORDER.filter(s => sec[s]).map(s => { const p = pct(sec[s].c, sec[s].n); return `<div class="bar-row"><span class="br-ic">${PHI({rd: 'book', gr: 'pen', ls: 'ear', ca: 'doc'}[s])}</span><span>${STEP.sections[s].n}</span><div class="bar goal ${p >= 90 ? 'hit' : ''}"><i style="width:${p}%"></i></div><b class="num">${sec[s].c}/${sec[s].n}</b></div>`; }).join('') + '</div>';
  if (weak.length) h += '<h3 class="sec-h">أين خسرت الدرجات ولماذا</h3><div class="list">' + weak.map(([k, x]) => `<div class="why"><div><b>${esc(STEP.skills[k].n)}</b><span class="bad-t num">${x.c}/${x.n}</span></div><p>${esc(STEP.skills[k].why)}</p></div>`).join('') + '</div>';
  h += '<h3 class="sec-h">مراجعة كل الأسئلة</h3>';
  SEC_ORDER.filter(s => sec[s]).forEach(s => {
    const items = qs.map((q, i) => [q, i]).filter(([q]) => q.sec === s);
    h += `<details class="secrev"><summary><span>${STEP.sections[s].n}</span><span class="strip sm">${items.map(([q, i]) => `<i class="${ans[i].ok ? 'ok' : 'no'}"></i>`).join('')}</span><b class="num">${sec[s].c}/${sec[s].n}</b></summary><div class="review">` + items.map(([q, i]) => {
      const a = ans[i]; const qt = q.q.replace(/\[\[(.+?)\]\]/g, '$1');
      return `<details class="rv ${a.ok ? 'ok' : 'no'}"><summary><i>${a.ok ? ICON.check : ICON.x}</i><span dir="ltr">${i + 1}. ${esc(qt)}</span></summary>${a.chosen == null ? '<div class="fb no"><div class="fb-h"><b>بدون إجابة</b></div><div class="fb-row good"><span>الصحيح</span><bdi class="en">' + esc(q.o[q.a]) + '</bdi></div><div class="fb-e">' + C.fmtInline(q.e) + '</div></div>' : C.feedbackHTML(q, a.chosen, a.ok)}</details>`;
    }).join('') + '</div></details>';
  });
  ov.querySelector('#rB').innerHTML = h;
  ov.querySelector('#rF').innerHTML = `<button class="btn primary" id="rd">تم</button>`;
  ov.querySelector('#rd').onclick = () => P.close();
  if (got && got.length) setTimeout(() => C.toast(got.map(a => a.t).join(' · ')), 600);
}
C.showMockResult = function (m) {
  const qs = (m.ids || []).map(id => C.Q[id]);
  if (!qs.length || qs.some(q => !q)) return C.toast(`${m.d} · ${m.score}`);
  const ch = m.ans || [];
  const ans = qs.map((q, i) => ({chosen: ch[i] == null ? null : ch[i], ok: ch.length ? ch[i] === q.a : false}));
  if (!m.ans) return C.toast(`${m.d} · ${m.score}`);
  showResult(qs, ans, {score: m.score, sec: m.sec, used: m.used || 0, kind: m.kind});
};
})();
