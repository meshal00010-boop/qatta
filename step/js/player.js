/* STEP coach: speech, question views, and the full-screen flows (lesson, review, quiz, mock, drills, cards) */
(function () {
'use strict';
const {esc, fmt, fmtInline, shuffle, pick, pct} = C;
const S = () => C.S();
const AR = /[\u0600-\u06FF]/;
const ICON = {
  x: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  play: '<svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" fill="currentColor" stroke="none"/></svg>',
  stop: '<svg viewBox="0 0 24 24"><rect x="7" y="7" width="10" height="10" rx="1.5" fill="currentColor" stroke="none"/></svg>',
  spk: '<svg viewBox="0 0 24 24"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 010 6M18 6.5a7.5 7.5 0 010 11"/></svg>',
  flag: '<svg viewBox="0 0 24 24"><path d="M6 21V4M6 4h11l-2 4 2 4H6"/></svg>',
  check: '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  grid: '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="6" height="6" rx="1.5"/><rect x="14" y="4" width="6" height="6" rx="1.5"/><rect x="4" y="14" width="6" height="6" rx="1.5"/><rect x="14" y="14" width="6" height="6" rx="1.5"/></svg>',
  back: '<svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>',
  fwd: '<svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg>',
  text: '<svg viewBox="0 0 24 24"><path d="M5 7h14M5 12h14M5 17h9"/></svg>'
};
C.ICON = ICON;

/* ---------- speech (Web Speech API; works offline on iPhone) ---------- */
const tts = C.tts = {
  voices: [],
  load() { if (!('speechSynthesis' in window)) return; const f = () => { tts.voices = speechSynthesis.getVoices().filter(v => /^en[-_]/i.test(v.lang)); }; f(); speechSynthesis.onvoiceschanged = f; },
  pickVoice(g) {
    const vs = tts.voices; if (!vs.length) return null;
    const F = ['Samantha', 'Karen', 'Moira', 'Tessa', 'Serena', 'Allison', 'Ava', 'Susan', 'Victoria', 'Google US English', 'Microsoft Aria', 'Microsoft Jenny', 'Zira'];
    const M = ['Daniel', 'Aaron', 'Arthur', 'Fred', 'Alex', 'Rishi', 'Tom', 'Oliver', 'Gordon', 'Google UK English Male', 'Microsoft Guy', 'David', 'Mark'];
    const L = g === 'M' ? M : F;
    for (const n of L) { const v = vs.find(x => x.name.includes(n)); if (v) return v; }
    const us = vs.filter(v => /en[-_]US/i.test(v.lang));
    return (g === 'M' ? (us[1] || us[0]) : us[0]) || vs[0];
  },
  ok: () => 'speechSynthesis' in window,
  stop() { if (tts.ok()) speechSynthesis.cancel(); tts.playing = false; },
  play(lines, onEnd) {
    if (!tts.ok()) { onEnd && onEnd(false); return; }
    tts.stop(); tts.playing = true;
    const rate = S().settings.rate || .9;
    if (typeof lines === 'string') lines = [['F', lines]];
    lines.forEach(([g, t], i) => {
      const u = new SpeechSynthesisUtterance(t);
      u.lang = 'en-US'; u.rate = rate;
      const v = tts.pickVoice(g); if (v) { u.voice = v; u.lang = v.lang; }
      const same = tts.pickVoice('M') === tts.pickVoice('F');
      u.pitch = same ? (g === 'M' ? .8 : 1.15) : 1;
      if (i === lines.length - 1) u.onend = () => { tts.playing = false; onEnd && onEnd(true); };
      u.onerror = () => { if (i === lines.length - 1) { tts.playing = false; onEnd && onEnd(false); } };
      speechSynthesis.speak(u);
    });
  }
};
tts.load();
C.say = t => tts.play([['F', t]]);

/* ---------- overlay player ---------- */
const P = C.P = {};
let ov, body, foot, bar, lbl, closer = null;
P.open = function (opts = {}) {
  ov = document.getElementById('ov');
  ov.innerHTML = `<div class="ov-top"><button class="icon-btn" id="ovX" aria-label="إغلاق">${ICON.x}</button><div class="ov-prog"><i></i></div><span class="ov-lbl"></span></div><div class="ov-body" id="ovB"></div><div class="ov-foot" id="ovF"></div>`;
  body = ov.querySelector('#ovB'); foot = ov.querySelector('#ovF'); bar = ov.querySelector('.ov-prog i'); lbl = ov.querySelector('.ov-lbl');
  ov.classList.add('on'); document.body.classList.add('ov-open');
  ov.querySelector('#ovX').onclick = () => (opts.confirmClose ? C.confirm(opts.confirmClose, 'خروج').then(y => y && P.close()) : P.close());
  closer = opts.onClose || null;
  C.timerOn();
};
P.close = function () {
  tts.stop();
  if (!ov) return;
  ov.classList.remove('on'); document.body.classList.remove('ov-open'); C.timerOff();
  const c = closer; closer = null; P.rejecter && P.rejecter('closed');
  setTimeout(() => { if (!ov.classList.contains('on')) ov.innerHTML = ''; }, 300);
  c && c(); C.render();
};
P.isOpen = () => ov && ov.classList.contains('on');
P.progress = (f, label) => { if (bar) bar.style.width = Math.round(Math.max(0, Math.min(1, f)) * 100) + '%'; if (lbl && label != null) lbl.textContent = label; };
P.wait = function (render) {
  return new Promise((res, rej) => {
    P.rejecter = rej;
    body.scrollTop = 0; body.classList.remove('in'); void body.offsetWidth; body.classList.add('in');
    render(res);
  });
};
const btn = (t, cls = '', id = '') => `<button class="btn ${cls}" ${id ? `id="${id}"` : ''}>${t}</button>`;
P.foot = function (html) { foot.innerHTML = html; return foot; };

/* explanation card */
P.explain = function (part, {simple = false, title} = {}) {
  return P.wait(done => {
    const ex = (part.ex || []).map(([en, ar]) => `<div class="ex"><button class="say" data-say="${esc(en)}" aria-label="استمع">${ICON.spk}</button><div><div class="ex-en" dir="ltr">${esc(en)}</div><div class="ex-ar">${esc(ar)}</div></div></div>`).join('');
    body.innerHTML = `<article class="lesson">
      ${simple ? '<div class="tag soft">بطريقة أبسط</div>' : ''}
      <h2>${esc(title || part.h)}</h2>
      <div class="prose">${fmt(simple ? part.simple : part.b)}</div>
      ${!simple && ex ? `<div class="exs">${ex}</div>` : ''}
    </article>`;
    body.querySelectorAll('[data-say]').forEach(b => b.onclick = () => C.say(b.dataset.say));
    P.foot(btn(simple ? 'وضحت، كمّل' : 'فهمت، كمّل', 'primary', 'go')).querySelector('#go').onclick = () => done(true);
  });
};
/* a simple message card */
P.card = function ({title, html, primary = 'متابعة', secondary, icon}) {
  return P.wait(done => {
    body.innerHTML = `<div class="msg">${icon ? `<div class="msg-ic">${icon}</div>` : ''}<h2>${title}</h2>${html ? `<div class="prose">${html}</div>` : ''}</div>`;
    P.foot(btn(primary, 'primary', 'a') + (secondary ? btn(secondary, 'ghost', 'b') : ''));
    foot.querySelector('#a').onclick = () => done('a');
    if (secondary) foot.querySelector('#b').onclick = () => done('b');
  });
};

/* ---------- question rendering ---------- */
function passageHTML(pid, glossary) {
  const P2 = STEP.passages[pid]; if (!P2) return '';
  if (P2.au) return '';
  let txt = esc(P2.txt);
  if (glossary && P2.g) Object.keys(P2.g).forEach(w => {
    const re = new RegExp('\\b(' + w.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&') + ')\\b', 'i');
    txt = txt.replace(re, `<span class="gl" data-g="${esc(P2.g[w])}">$1</span>`);
  });
  return `<details class="passage" open><summary>${esc(P2.t || 'Passage')}</summary><div class="ptxt" dir="ltr">${txt.split('\n').map(x => `<p>${x}</p>`).join('')}</div></details>`;
}
function audioHTML(pid) {
  return `<div class="audio" data-p="${pid}"><button class="play" aria-label="تشغيل">${ICON.play}</button><div class="a-meta"><b>استمع</b><span class="a-left"></span></div><div class="wave"><i></i><i></i><i></i><i></i><i></i></div></div>`;
}
function bindAudio(root, pid, {limit = 0, used = 0, onPlay} = {}) {
  const box = root.querySelector('.audio'); if (!box) return;
  const P2 = STEP.passages[pid]; let n = used;
  const left = box.querySelector('.a-left'), b = box.querySelector('.play');
  const upd = () => { left.textContent = limit ? (limit - n > 0 ? `متبقي ${limit - n} ${limit - n === 1 ? 'تشغيل' : 'تشغيلات'}` : 'انتهى التشغيل') : 'تقدر تعيد بلا حد'; b.disabled = limit && n >= limit && !tts.playing; };
  upd();
  if (!tts.ok()) { left.textContent = 'الصوت غير مدعوم في هذا المتصفح'; b.disabled = true; return; }
  b.onclick = () => {
    if (tts.playing) { tts.stop(); box.classList.remove('on'); b.innerHTML = ICON.play; upd(); return; }
    if (limit && n >= limit) return;
    n++; onPlay && onPlay(n); box.classList.add('on'); b.innerHTML = ICON.stop; upd();
    tts.play(P2.au, () => { box.classList.remove('on'); b.innerHTML = ICON.play; upd(); });
  };
}
function transcriptHTML(pid) {
  const P2 = STEP.passages[pid]; if (!P2 || !P2.au) return '';
  return `<details class="script"><summary>${ICON.text}<span>النص المسموع</span></summary><div dir="ltr">${P2.au.map(([g, t]) => `<p><b>${g === 'M' ? 'Man' : 'Woman'}:</b> ${esc(t)}</p>`).join('')}</div></details>`;
}
function feedbackHTML(q, chosen, ok) {
  let h = `<div class="fb ${ok ? 'ok' : 'no'}"><div class="fb-h">${ok ? ICON.check + '<b>صحيح</b>' : '<b>ليست الإجابة الصحيحة</b>'}</div>`;
  if (!ok) {
    const why = q.w && q.w[chosen];
    const yours = q.t === 'order' ? (chosen || []).join(' ') : q.o ? q.o[chosen] : '';
    const right = q.t === 'order' ? q.words.join(' ') : q.o[q.a];
    h += `<div class="fb-row"><span>إجابتك</span><bdi class="en">${esc(yours)}</bdi></div>`;
    if (why) h += `<div class="fb-why">${fmtInline(why)}</div>`;
    h += `<div class="fb-row good"><span>الصحيح</span><bdi class="en">${esc(right)}</bdi></div>`;
  }
  h += `<div class="fb-e">${fmtInline(q.e || '')}</div>`;
  const sk = STEP.skills[q.k];
  if (!ok && sk) h += `<div class="fb-skill">${esc(sk.n)}</div>`;
  return h + '</div>';
}
C.feedbackHTML = feedbackHTML;

/* renders one question into el. mode: learn (instant feedback) or test (selection only) */
C.renderQ = function (el, q, {mode = 'learn', selected = null, onPick, audio = {}, header} = {}) {
  C._cur = q;
  const isOrder = q.t === 'order', isErr = q.t === 'err', isListen = q.t === 'listen';
  const qAr = AR.test(q.q);
  let h = '';
  if (header) h += `<div class="q-head">${header}</div>`;
  if (q.p && !isListen) h += passageHTML(q.p, mode === 'learn');
  if (isListen) h += audioHTML(q.p);
  const hint = isOrder ? 'رتّب الكلمات' : isErr ? 'اختر الجزء الخاطئ' : isListen ? 'استمع ثم أجب' : q.p ? 'اختر الإجابة حسب النص' : '';
  if (hint) h += `<div class="q-hint">${hint}</div>`;
  if (isErr) {
    let i = 0;
    const sent = esc(q.q).replace(/\[\[(.+?)\]\]/g, (m, t) => { const n = i++; return `<button class="seg" data-i="${n}"><span>${t}</span><small>${'ABCDE'[n]}</small></button>`; });
    h += `<div class="q-text err" dir="ltr">${sent}</div>`;
  } else if (isOrder) {
    h += `<div class="q-text ar">${esc(q.q)}</div><div class="order-ans" dir="ltr"></div><div class="order-bank" dir="ltr"></div>`;
  } else {
    h += `<div class="q-text ${qAr ? 'ar' : ''}" ${qAr ? '' : 'dir="ltr"'}>${fmtInline(q.q)}</div>`;
    h += `<div class="opts">${q.o.map((o, i) => `<button class="opt" data-i="${i}" ${AR.test(o) ? '' : 'dir="ltr"'}><span class="opt-l">${'ABCDE'[i]}</span><span class="opt-t">${esc(o)}</span></button>`).join('')}</div>`;
  }
  h += '<div class="q-fb"></div>';
  el.innerHTML = h;
  el.querySelectorAll('.gl').forEach(g => g.onclick = e => { e.stopPropagation(); C.toast(`${g.textContent}: ${g.dataset.g}`); });
  if (isListen) bindAudio(el, q.p, audio);
  const fb = el.querySelector('.q-fb');
  const finish = (chosen, ok) => {
    if (mode === 'learn') {
      el.classList.add('done');
      fb.innerHTML = feedbackHTML(q, chosen, ok) + (isListen ? transcriptHTML(q.p) : '');
      setTimeout(() => fb.scrollIntoView({behavior: 'smooth', block: 'nearest'}), 60);
    }
    onPick && onPick(chosen, ok);
  };
  if (isOrder) {
    const ans = el.querySelector('.order-ans'), bank = el.querySelector('.order-bank');
    let words = shuffle(q.words.map((w, i) => ({w, i})));
    if (words.every((x, i) => x.i === i) && words.length > 1) words.reverse();
    const picked = [];
    const draw = () => {
      ans.innerHTML = picked.length ? picked.map((x, j) => `<button class="chip on" data-j="${j}">${esc(x.w)}</button>`).join('') : '<span class="ph">اضغط الكلمات بالترتيب</span>';
      bank.innerHTML = words.map((x, j) => `<button class="chip" data-j="${j}" ${x.used ? 'disabled' : ''}>${esc(x.w)}</button>`).join('');
      ans.querySelectorAll('.chip').forEach(c => c.onclick = () => { if (el.classList.contains('done')) return; const x = picked.splice(+c.dataset.j, 1)[0]; x.used = false; draw(); });
      bank.querySelectorAll('.chip').forEach(c => c.onclick = () => { const x = words[+c.dataset.j]; x.used = true; picked.push(x); draw(); });
      P.orderReady && P.orderReady(picked.length === words.length);
    };
    draw();
    el.checkOrder = () => { const got = picked.map(x => x.w); const ok = got.join(' ') === q.words.join(' '); finish(got, ok); return ok; };
    return el;
  }
  const items = el.querySelectorAll(isErr ? '.seg' : '.opt');
  if (selected != null && items[selected]) items[selected].classList.add('sel');
  items.forEach(b => b.onclick = () => {
    if (el.classList.contains('done')) return;
    const i = +b.dataset.i;
    if (mode === 'learn') {
      const ok = i === q.a;
      items.forEach(x => x.disabled = true);
      b.classList.add(ok ? 'right' : 'wrong'); if (!ok) items[q.a].classList.add('right');
      finish(i, ok);
    } else { items.forEach(x => x.classList.remove('sel')); b.classList.add('sel'); onPick && onPick(i); }
  });
  return el;
};

/* ask in learn mode: shows feedback, waits for "next" */
P.ask = function (q, {src = 'lesson', header, record = true, nextLabel = 'التالي'} = {}) {
  return P.wait(done => {
    const wrap = document.createElement('div'); wrap.className = 'q';
    body.innerHTML = ''; body.appendChild(wrap);
    P.foot('');
    let res = null;
    const showNext = () => { P.foot(btn(nextLabel, 'primary', 'nx')).querySelector('#nx').onclick = () => done(res); };
    C.renderQ(wrap, q, {mode: 'learn', header, onPick: (chosen, ok) => {
      res = {ok, chosen, q};
      if (record) C.record(q, ok, chosen, src);
      showNext();
    }});
    if (q.t === 'order') {
      P.foot(btn('تحقق', 'primary', 'ck'));
      const ck = foot.querySelector('#ck'); ck.disabled = true;
      P.orderReady = r => { ck.disabled = !r; };
      ck.onclick = () => { P.orderReady = null; wrap.checkOrder(); };
    }
  });
};

/* test mode for a set of questions: returns answers array */
P.test = async function (qs, {label = 'اختبار', src = 'quiz'} = {}) {
  const ans = [];
  for (let i = 0; i < qs.length; i++) {
    P.progress(i / qs.length, `${label} · ${i + 1}/${qs.length}`);
    const q = qs[i];
    const r = await P.wait(done => {
      const wrap = document.createElement('div'); wrap.className = 'q';
      body.innerHTML = ''; body.appendChild(wrap);
      let chosen = null;
      if (q.t === 'order') {
        P.foot(btn('التالي', 'primary', 'nx')); const nx = foot.querySelector('#nx'); nx.disabled = true;
        P.orderReady = rdy => { nx.disabled = !rdy; };
        C.renderQ(wrap, q, {mode: 'test'});
        nx.onclick = () => { P.orderReady = null; const ok = wrap.checkOrder(); done({chosen: null, ok, order: true}); };
        return;
      }
      P.foot(btn('التالي', 'primary', 'nx')); const nx = foot.querySelector('#nx'); nx.disabled = true;
      C.renderQ(wrap, q, {mode: 'test', onPick: i2 => { chosen = i2; nx.disabled = false; }});
      nx.onclick = () => done({chosen, ok: chosen === q.a});
    });
    if (r.order) { r.chosen = wrapOrderChoice(); }
    C.record(q, r.ok, r.chosen, src);
    ans.push(r);
  }
  P.progress(1);
  return ans;
};
function wrapOrderChoice() { const a = body.querySelectorAll('.order-ans .chip'); return Array.from(a, x => x.textContent); }

/* result summary with per-question review */
function resultHTML(qs, ans, {title, pass, need, sub} = {}) {
  const c = ans.filter(a => a.ok).length, n = qs.length, p = pct(c, n);
  const r = 34, L = 2 * Math.PI * r;
  const bySk = {};
  qs.forEach((q, i) => { const s = bySk[q.k] = bySk[q.k] || {c: 0, n: 0}; s.n++; if (ans[i].ok) s.c++; });
  let h = `<div class="res"><div class="ring big ${pass === false ? 'bad' : ''}"><svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="${r}" class="trk"/><circle cx="40" cy="40" r="${r}" class="val" stroke-dasharray="${L}" stroke-dashoffset="${L * (1 - c / n)}"/></svg><div><b>${c}/${n}</b><small>${p}%</small></div></div>
    <h2>${title || ''}</h2>${sub ? `<p class="muted">${sub}</p>` : ''}</div>`;
  h += '<div class="group"><div class="g-h">حسب المهارة</div>' + Object.entries(bySk).map(([k, s]) => `<div class="row"><span>${esc((STEP.skills[k] || {}).n || k)}</span><b class="${s.c === s.n ? 'good' : s.c / s.n < .6 ? 'bad' : ''}">${s.c}/${s.n}</b></div>`).join('') + '</div>';
  h += '<div class="g-h">مراجعة الإجابات</div><div class="review">' + qs.map((q, i) => {
    const a = ans[i];
    const qt = q.t === 'order' ? q.q : q.q.replace(/\[\[(.+?)\]\]/g, '<u>$1</u>');
    return `<details class="rv ${a.ok ? 'ok' : 'no'}"><summary><i>${a.ok ? ICON.check : ICON.x}</i><span ${AR.test(q.q) ? '' : 'dir="ltr"'}>${q.t === 'order' ? esc(qt) : fmtInline(qt).replace(/&lt;u&gt;|&lt;\/u&gt;/g, m => m.includes('/') ? '</u>' : '<u>')}</span></summary>${feedbackHTML(q, a.chosen, a.ok)}${q.t === 'listen' ? transcriptHTML(q.p) : ''}</details>`;
  }).join('') + '</div>';
  return h;
}
C.resultHTML = resultHTML;

/* ---------- lesson flow ---------- */
const PASS = .8;
function lessonQs(L) { return L.pool.map((q, i) => C.Q[`${L.id}-p${i}`]); }
function partFor(L, k) { return L.parts.find(p => (p.ch || []).some(q => q.k === k)) || L.parts[0]; }
function buildQuiz(L, used = new Set(), forceN) {
  const N = forceN || L.quizN || 6;
  const pool = lessonQs(L);
  const by = {}; pool.forEach(q => (by[q.k] = by[q.k] || []).push(q));
  const skills = L.skills.filter(k => by[k] || C.genFor(k));
  const out = [], seen = new Set();
  let round = 0;
  while (out.length < N && round < 10) {
    for (const k of skills) {
      if (out.length >= N) break;
      const cand = shuffle((by[k] || []).filter(q => !seen.has(q.id)));
      let q = cand.find(x => !used.has(x.id)) || cand[0];
      if (!q || (round > 0 && Math.random() < .5)) { const g = C.genFor(k); if (g && !seen.has(g.id)) q = g; }
      if (q && !seen.has(q.id)) { seen.add(q.id); out.push(q); }
    }
    round++;
  }
  return shuffle(out);
}
C.buildQuiz = buildQuiz;
function nextPracticeQ(L, skill, used) {
  const pool = lessonQs(L).filter(q => q.k === skill);
  const fresh = shuffle(pool.filter(q => !used.has(q.id)));
  if (fresh.length && (Math.random() < .65 || !C.genFor(skill))) return fresh[0];
  return C.genFor(skill) || shuffle(pool)[0] || null;
}
const markDay = b => { const d = C.day(); d.blocks = d.blocks || {}; d.blocks[b] = 1; C.save(); };
C.markDay = markDay;

C.openLesson = async function (id, {fromSession} = {}) {
  const L = C.LESSON[id];
  const s = C.S();
  const st = s.lessons[id] = s.lessons[id] || {stage: 'intro', part: 0};
  if (st.stage === 'done') { return C.revisitLesson(id); }
  P.open({confirmClose: null});
  try {
    if (fromSession) await C.runReview({inline: true, max: 5});
    await lessonStages(L, st);
  } catch (e) { if (e !== 'closed') console.error(e); }
};

async function lessonStages(L, st) {
  const total = () => ({intro: 0, learn: .1 + .45 * (st.part || 0) / L.parts.length, practice: .6, quiz: .85, remedy: .7}[st.stage] || 0);
  while (st.stage !== 'done') {
    P.progress(total(), STAGE_LABEL[st.stage]);
    if (st.stage === 'intro') {
      const r = await introCard(L, st);
      if (r === 'test') { const ok = await runQuiz(L, st, {testout: true}); if (!ok && st.stage !== 'done') { st.stage = 'learn'; st.part = 0; } }
      else { st.stage = 'learn'; st.part = 0; }
      C.save();
    } else if (st.stage === 'learn') {
      await learnParts(L, st);
      st.stage = 'practice'; C.save(); markDay('learn');
      await P.card({title: 'انتهى الشرح', html: '<p>الحين نطبّق على كل مهارة حتى تثبت.</p>', primary: 'ابدأ التطبيق', icon: ICON.check});
    } else if (st.stage === 'practice') {
      await runPractice(L, st, L.skills);
      st.stage = 'quiz'; C.save(); markDay('practice');
      await P.card({title: 'جاهز للاختبار القصير', html: `<p>${L.quizN || 6} أسئلة بدون تصحيح فوري. تحتاج 80% للانتقال.</p>`, primary: 'ابدأ الاختبار'});
    } else if (st.stage === 'quiz') {
      await runQuiz(L, st, {});
    } else if (st.stage === 'remedy') {
      await remedy(L, st);
      st.stage = 'quiz'; C.save();
      await P.card({title: 'نعيد الاختبار', html: '<p>أسئلة جديدة على نفس المهارات.</p>', primary: 'ابدأ'});
    }
  }
}
const STAGE_LABEL = {intro: 'الدرس', learn: 'الشرح', practice: 'التطبيق', quiz: 'الاختبار القصير', remedy: 'تقوية', done: 'مكتمل'};

function introCard(L, st) {
  return P.wait(done => {
    const ph = STEP.phases[L.ph - 1];
    const skills = L.skills.map(k => `<li>${esc(STEP.skills[k].n)}</li>`).join('');
    body.innerHTML = `<div class="intro"><div class="eyebrow">المرحلة ${L.ph} · ${esc(ph.t)}</div><h1>${esc(L.t)}</h1><div class="en-title" dir="ltr">${esc(L.en)}</div>
      <ul class="skills">${skills}</ul>
      <div class="plan"><div><b>${L.parts.length}</b><span>شرح</span></div><div><b>تطبيق</b><span>حتى الإتقان</span></div><div><b>${L.quizN || 6}</b><span>اختبار</span></div></div></div>`;
    P.foot(btn('ابدأ الشرح', 'primary', 'a') + btn(st.pendingQuiz ? `حل اختبار الدرس الآن (${L.quizN} أسئلة)` : 'أعرفه، اختبرني مباشرة', 'ghost', 'b'));
    foot.querySelector('#a').onclick = () => done('learn');
    foot.querySelector('#b').onclick = () => done('test');
  });
}

async function learnParts(L, st) {
  const wrongBy = st.wrongBy = st.wrongBy || {};
  for (let pi = st.part || 0; pi < L.parts.length; pi++) {
    const part = L.parts[pi];
    P.progress(.1 + .45 * pi / L.parts.length, `الشرح · ${pi + 1}/${L.parts.length}`);
    await P.explain(part);
    const used = new Set();
    for (const [i, q0] of (part.ch || []).entries()) {
      let q = C.Q[`${L.id}-c${pi}-${i}`] || q0;
      let tries = 0, okRun = 0, missed = false;
      // after a mistake, one right answer isn't enough: two in a row on similar questions (max 6)
      while (tries < 6) {
        used.add(q.id);
        const r = await P.ask(q, {src: 'lesson', header: tries ? 'مثال مشابه' : 'تأكد من فهمك'});
        tries++;
        if (r.ok) { okRun++; if (okRun >= (missed ? 2 : 1)) break; }
        else {
          missed = true;
          okRun = 0; wrongBy[q.k] = (wrongBy[q.k] || 0) + 1;
          if (wrongBy[q.k] === 2 && part.simple) await P.explain(part, {simple: true, title: part.h});
        }
        q = nextPracticeQ(L, q.k, used) || q;
      }
    }
    st.part = pi + 1; C.save();
  }
}

async function runPractice(L, st, skills, {cap = 16, label = 'التطبيق'} = {}) {
  const streak = {}, wrong = {}, used = new Set();
  const avail = k => (lessonQs(L).filter(q => q.k === k).length) + (C.genFor(k) ? 99 : 0);
  const need = k => Math.min(2, Math.max(1, avail(k)));
  skills = skills.filter(k => avail(k) > 0);
  let n = 0;
  while (n < cap) {
    const left = skills.filter(k => (streak[k] || 0) < need(k));
    if (!left.length) break;
    const k = left.sort((a, b) => (streak[a] || 0) - (streak[b] || 0) || Math.random() - .5)[0];
    const q = nextPracticeQ(L, k, used); if (!q) break;
    used.add(q.id);
    const done = skills.reduce((a, s) => a + Math.min(need(s), streak[s] || 0), 0), tot = skills.reduce((a, s) => a + need(s), 0);
    P.progress(.55 + .3 * done / tot, label);
    const r = await P.ask(q, {src: 'practice'});
    n++;
    if (r.ok) streak[k] = (streak[k] || 0) + 1;
    else {
      streak[k] = 0; wrong[k] = (wrong[k] || 0) + 1;
      if (wrong[k] === 2) { const p = partFor(L, k); if (p.simple) await P.explain(p, {simple: true}); }
    }
  }
  st.practiceWeak = skills.filter(k => (streak[k] || 0) < need(k));
  C.save();
}

async function runQuiz(L, st, {testout}) {
  const used = new Set(Object.keys(C.Q).filter(id => id.startsWith(L.id + '-c')));
  const qs = buildQuiz(L, used);
  const ans = await P.test(qs, {label: 'الاختبار القصير', src: 'quiz'});
  const c = ans.filter(a => a.ok).length, need = Math.ceil(qs.length * PASS), pass = c >= need;
  st.quiz = st.quiz || []; st.quiz.push({d: C.today(), score: c, total: qs.length, wrong: qs.filter((q, i) => !ans[i].ok).map(q => q.k)});
  st.best = Math.max(st.best || 0, pct(c, qs.length));
  delete st.pendingQuiz;
  markDay('quiz');
  const weak = [...new Set(qs.filter((q, i) => !ans[i].ok).map(q => q.k))];
  if (pass) { st.stage = 'done'; st.doneAt = C.today(); st.weak = weak.length > 0; C.save(); }
  else if (!testout) { st.stage = 'remedy'; st.weakSkills = weak; C.save(); }
  const title = pass ? 'أتقنت الدرس' : testout ? 'نبدأ بالشرح' : 'قريب، نحتاج تقوية';
  const sub = pass ? (testout ? 'اجتزت الاختبار المباشر' : 'انتقلت للدرس التالي') : `تحتاج ${need} من ${qs.length}`;
  await P.wait(done => {
    body.innerHTML = resultHTML(qs, ans, {title, pass, sub});
    P.foot(btn(pass ? 'متابعة' : testout ? 'ابدأ الشرح' : 'ابدأ التقوية', 'primary', 'a'));
    foot.querySelector('#a').onclick = () => done();
  });
  if (testout && !pass) { st.weakSkills = weak; }
  if (pass) {
    const next = C.advance();
    const got = C.checkAch();
    const phDone = next && next.ph !== L.ph ? STEP.phases[L.ph - 1] : null;
    if (phDone || got.length) {
      await P.card({title: phDone ? `أنهيت مرحلة ${phDone.t}` : got[0].t, html: got.map(a => `<p>${esc(a.d)}</p>`).join(''), primary: 'متابعة', icon: '<svg viewBox="0 0 24 24"><circle cx="12" cy="9" r="5.5"/><path d="M8.5 13.5L7 21l5-2.5 5 2.5-1.5-7.5"/></svg>'});
    }
    if (next) {
      const r = await P.card({title: 'الدرس التالي', html: `<p><b>${esc(next.t)}</b></p><p class="en" dir="ltr">${esc(next.en)}</p>`, primary: 'ابدأ الآن', secondary: 'لاحقًا'});
      if (r === 'a') { const s2 = C.S().lessons[next.id]; return lessonStages(next, s2).then(() => true); }
    }
    P.close();
  }
  return pass;
}

async function remedy(L, st) {
  const weak = (st.weakSkills && st.weakSkills.length ? st.weakSkills : L.skills);
  for (const k of weak) {
    const p = partFor(L, k);
    if (p.simple) await P.explain(p, {simple: true, title: STEP.skills[k].n});
  }
  await runPractice(L, st, weak, {cap: 12, label: 'تقوية'});
}

/* revisit a finished lesson: read again, or practise */
C.revisitLesson = async function (id) {
  const L = C.LESSON[id];
  P.open();
  try {
    const r = await P.wait(done => {
      const st = C.S().lessons[id] || {};
      body.innerHTML = `<div class="intro"><div class="eyebrow">مكتمل</div><h1>${esc(L.t)}</h1><div class="en-title" dir="ltr">${esc(L.en)}</div>
        ${st.quiz ? `<div class="group">${st.quiz.slice(-4).map(z => `<div class="row"><span>${z.d}</span><b>${z.score}/${z.total}</b></div>`).join('')}</div>` : ''}</div>`;
      P.foot(btn('راجع الشرح', 'primary', 'a') + btn('تمارين جديدة', 'ghost', 'b') + btn('أعد الاختبار', 'ghost', 'c'));
      ['a', 'b', 'c'].forEach(x => foot.querySelector('#' + x).onclick = () => done(x));
    });
    if (r === 'a') { for (const p of L.parts) await P.explain(p); P.close(); }
    else if (r === 'b') { await runPractice(L, {}, L.skills, {cap: 10}); await P.card({title: 'أحسنت', primary: 'إغلاق'}); P.close(); }
    else {
      const qs = buildQuiz(L, new Set());
      const ans = await P.test(qs, {label: 'إعادة الاختبار'});
      const st = C.S().lessons[id]; const c = ans.filter(a => a.ok).length;
      st.quiz = st.quiz || []; st.quiz.push({d: C.today(), score: c, total: qs.length, wrong: qs.filter((q, i) => !ans[i].ok).map(q => q.k)});
      st.best = Math.max(st.best || 0, pct(c, qs.length)); if (c >= Math.ceil(qs.length * PASS)) st.weak = false; C.save();
      await P.wait(done => { body.innerHTML = resultHTML(qs, ans, {title: c >= Math.ceil(qs.length * PASS) ? 'ممتاز' : 'تحتاج مراجعة', pass: c >= Math.ceil(qs.length * PASS)}); P.foot(btn('إغلاق', 'primary', 'a')); foot.querySelector('#a').onclick = done; });
      P.close();
    }
  } catch (e) { if (e !== 'closed') console.error(e); }
};

/* ---------- review: spaced mistakes + vocabulary ---------- */
function vocabQ(x) {
  const others = shuffle(C.allWords().filter(y => y.m !== x.m)).slice(0, 3).map(y => y.m);
  const o = shuffle([x.m].concat(others));
  return {id: 'voc:' + x.w, k: 'v-basic', sec: 'vc', lvl: 1, q: `What does "${x.w}" mean?`, o, a: o.indexOf(x.m), e: `{${x.w}} = ${x.m}`, w: o.map(() => ''), word: x.w};
}
C.runReview = async function ({inline = false, max = 8, items = null, title = 'المراجعة'} = {}) {
  if (!inline) P.open();
  try {
    let list = items || C.dueReviews().slice(0, max);
    const words = items ? [] : C.dueWords(4).slice(0, inline ? 3 : 4);
    if (!list.length && !words.length && !items) {
      const prev = C.LESSON[C.S().current]; const before = STEP.lessons[prev.idx - 1];
      if (before) list = shuffle(lessonQs(before)).slice(0, 4).map(q => ({sid: q.id, k: q.k, box: 9, plain: true}));
    }
    const qs = list.map(it => ({it, q: it.plain ? C.Q[it.sid] : C.reviewQuestion(it)})).filter(x => x.q);
    const vq = words.map(x => ({word: x, q: vocabQ(x)}));
    const all = shuffle(qs).concat(vq);
    if (!all.length) { if (!inline) { await P.card({title: 'لا توجد مراجعات الآن', primary: 'إغلاق'}); P.close(); } markDay('review'); return; }
    if (inline) await P.card({title: 'مراجعة سريعة', html: `<p>${all.length} أسئلة من أخطائك ودروسك السابقة.</p>`, primary: 'ابدأ'});
    let c = 0;
    for (let i = 0; i < all.length; i++) {
      P.progress(i / all.length * (inline ? .1 : 1), `${title} · ${i + 1}/${all.length}`);
      const x = all[i];
      const r = await P.ask(x.q, {src: 'review', header: x.it && x.it.src !== 'seed' && !x.it.plain ? 'من أخطائك السابقة' : x.word ? 'كلمة' : x.it && x.it.src === 'seed' ? 'تقوية من دروسك السابقة' : 'مراجعة', record: !x.word});
      if (r.ok) c++;
      if (x.it && !x.it.plain) C.reviewResult(x.it.sid, r.ok);
      if (x.word) { C.wordResult(x.word.w, r.ok); C.record(x.q, r.ok, r.chosen, 'review'); }
    }
    markDay('review');
    if (!inline) { await P.card({title: `${c} من ${all.length}`, html: '<p>الأخطاء اللي ما ضبطت بترجع لك لاحقًا بأسئلة مشابهة.</p>', primary: 'إغلاق', icon: ICON.check}); P.close(); }
  } catch (e) { if (e !== 'closed') throw e; }
};
/* review the open mistakes now, regardless of schedule */
C.reviewMistakes = function (skill) {
  const s = C.S();
  const open = s.mistakes.filter(m => !m.fixed && (!skill || m.k === skill));
  const seen = new Set(), items = [];
  open.slice().reverse().forEach(m => {
    const sid = m.id || 'gen:' + m.k; if (seen.has(sid)) return; seen.add(sid);
    s.srs[sid] = s.srs[sid] || {box: 0, due: Date.now(), k: m.k, src: 'mistake'};
    items.push(Object.assign({sid}, s.srs[sid]));
  });
  return C.runReview({items: items.slice(0, 10), title: 'مراجعة الأخطاء'});
};

/* ---------- one skill, five fresh questions ---------- */
C.skillDrill = async function (k) {
  P.open();
  try {
    const used = new Set(); let c = 0; const n = 5;
    for (let i = 0; i < n; i++) {
      P.progress(i / n, `${STEP.skills[k].n} · ${i + 1}/${n}`);
      let q = null; for (let t = 0; t < 6 && (!q || used.has(q.id)); t++) q = C.siblingQ(k, null);
      if (!q) break; used.add(q.id);
      const r = await P.ask(q, {src: 'practice'}); if (r.ok) c++;
    }
    await P.card({title: `${c} من ${n}`, primary: 'إغلاق', icon: ICON.check}); P.close();
  } catch (e) { if (e !== 'closed') console.error(e); }
};

/* ---------- section drills ---------- */
function drillSet(sec, n = 10) {
  const s = C.S(), cur = C.LESSON[s.current].idx;
  const fromLessons = Object.values(C.Q).filter(q => q.sec === sec && q.lesson && C.LESSON[q.lesson].idx <= cur + 1 && !q.placement);
  if (sec === 'rd') {
    const ps = shuffle(STEP.bank.rd).slice(0, 2);
    return ps.flatMap(P2 => P2.qs.map((q, i) => C.Q[`${P2.id}-${i}`]));
  }
  if (sec === 'ls') {
    const lp = ['A26', 'A26b', 'A26c', 'A26d', 'A26e'];
    const clips = shuffle(STEP.bank.ls.map(x => x.id).concat(lp)).slice(0, 3);
    return clips.flatMap(pid => Object.values(C.Q).filter(q => q.p === pid && q.t === 'listen'));
  }
  if (sec === 'vc') {
    const lq = shuffle(fromLessons).slice(0, 4);
    const ws = shuffle(C.unlockedWords()).slice(0, n - lq.length).map(vocabQ);
    return shuffle(lq.concat(ws));
  }
  const bank = sec === 'gr' ? STEP.bank.gr.map((q, i) => C.Q['G-' + i]) : STEP.bank.ca.map((q, i) => C.Q['CA-' + i]);
  const mix = shuffle(fromLessons).slice(0, Math.ceil(n / 2)).concat(shuffle(bank).slice(0, n));
  return shuffle(mix).slice(0, n);
}
C.runDrill = async function (sec) {
  P.open();
  try {
    const qs = drillSet(sec);
    if (!qs.length) { await P.card({title: 'لا توجد أسئلة متاحة بعد', primary: 'إغلاق'}); return P.close(); }
    const ans = [];
    for (let i = 0; i < qs.length; i++) {
      P.progress(i / qs.length, `${STEP.sections[sec].n} · ${i + 1}/${qs.length}`);
      const r = await P.ask(qs[i], {src: 'drill', record: !qs[i].word});
      if (qs[i].word) { C.wordResult(qs[i].word, r.ok); C.record(qs[i], r.ok, r.chosen, 'drill'); }
      ans.push(r);
    }
    const c = ans.filter(a => a.ok).length;
    C.S().drills.push({d: C.today(), sec, c, n: qs.length}); C.save();
    await P.wait(done => { body.innerHTML = resultHTML(qs, ans, {title: STEP.sections[sec].n}); P.foot(btn('إغلاق', 'primary', 'a')); foot.querySelector('#a').onclick = done; });
    C.checkAch(); P.close();
  } catch (e) { if (e !== 'closed') console.error(e); }
};

/* ---------- vocabulary cards ---------- */
C.runCards = async function () {
  P.open();
  try {
    let list = C.dueWords(8);
    if (!list.length) list = shuffle(C.unlockedWords()).slice(0, 8);
    let known = 0;
    for (let i = 0; i < list.length; i++) {
      const x = list[i];
      P.progress(i / list.length, `البطاقات · ${i + 1}/${list.length}`);
      const r = await P.wait(done => {
        body.innerHTML = `<div class="card3d"><div class="fc" id="fc"><div class="fc-f"><button class="say big" aria-label="استمع">${ICON.spk}</button><div class="fc-w" dir="ltr">${esc(x.w)}</div><small>اضغط لعرض المعنى</small></div><div class="fc-b"><div class="fc-w" dir="ltr">${esc(x.w)}</div><div class="fc-m">${esc(x.m)}</div>${x.ex ? `<div class="fc-ex" dir="ltr">${esc(x.ex)}</div>` : ''}</div></div></div>`;
        const fc = body.querySelector('#fc');
        body.querySelector('.say').onclick = e => { e.stopPropagation(); C.say(x.w); };
        P.foot(btn('اقلب البطاقة', 'primary', 'flip'));
        const flip = () => {
          fc.classList.add('flipped'); C.say(x.w);
          P.foot(btn('عرفتها', 'primary', 'y') + btn('ما عرفتها', 'ghost', 'n'));
          foot.querySelector('#y').onclick = () => done(true); foot.querySelector('#n').onclick = () => done(false);
        };
        fc.onclick = () => !fc.classList.contains('flipped') && flip();
        foot.querySelector('#flip').onclick = flip;
      });
      C.wordResult(x.w, r); if (r) known++; else if (list.length < 20) list.push(x);
    }
    await P.card({title: `${known} كلمة`, html: `<p>مجموع الكلمات المحفوظة: ${C.wordsLearned()}</p>`, primary: 'إغلاق', icon: ICON.check});
    C.checkAch(); P.close();
  } catch (e) { if (e !== 'closed') console.error(e); }
};

/* ---------- placement ---------- */
C.runPlacement = async function () {
  P.open();
  try {
    await P.card({title: 'تقييم قصير', html: '<p>13 سؤال على اللي درسته. بدون تصحيح فوري، والنتيجة تحدد خطتك.</p>', primary: 'ابدأ'});
    const qs = STEP.placement.map((q, i) => C.Q['PL-' + i]);
    const ans = await P.test(qs, {label: 'التقييم', src: 'placement'});
    const c = ans.filter(a => a.ok).length, s = C.S();
    const weak = [...new Set(qs.filter((q, i) => !ans[i].ok).map(q => q.k))];
    s.placement = {d: C.today(), score: c, total: qs.length, weak};
    weak.forEach(k => { const sib = (C.BYSKILL[k] || []).filter(id => !C.Q[id].placement)[0]; if (sib) s.srs[sib] = {box: 0, due: Date.now(), k, src: 'seed'}; });
    C.save();
    const plan = weak.length ? `<p>نقوّي: ${weak.map(k => esc(STEP.skills[k].n)).join('، ')}. تجيك ضمن المراجعة اليومية.</p>` : '<p>أساسك ممتاز في الدروس الثلاثة.</p>';
    await P.wait(done => { body.innerHTML = resultHTML(qs, ans, {title: 'نتيجة التقييم', sub: 'بعدها نكمل الدرس الرابع'}) + `<div class="group pad">${plan}</div>`; P.foot(btn('متابعة', 'primary', 'a')); foot.querySelector('#a').onclick = done; });
    P.close();
  } catch (e) { if (e !== 'closed') console.error(e); }
};
})();
