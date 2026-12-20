/* STEP coach: speech, question views, and the full-screen flows (lesson, review, quiz, mock, drills, cards) */
(function () {
'use strict';
const {esc, fmt, fmtInline, shuffle, pick, pct} = C;
const S = () => C.S();
const AR = /[\u0600-\u06FF]/;
const ICON = {};
['x', 'play', 'stop', 'spk', 'flag', 'check', 'grid', 'back', 'fwd', 'text', 'trophy', 'target', 'seal', 'lightning', 'sparkle'].forEach(k => { ICON[k] = PHI(k); });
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

/* ---------- tutor helpers ---------- */
/* grammar terms: the first mention in a block becomes tappable and opens a plain meaning */
const TERM_RE = (() => {
  const ks = Object.keys(STEP.TERMS || {}).sort((a, b) => b.length - a.length);
  return ks.length ? new RegExp('(^|[^\\u0621-\\u064A])([\\u0648\\u0628\\u0644\\u0641\\u0643]?)(' + ks.join('|') + ')(?![\\u0621-\\u064A])', 'g') : null;
})();
function terms(html, seen = new Set()) {
  if (!TERM_RE || !html) return html;
  let inEn = 0;
  return html.split(/(<[^>]+>)/).map(t => {
    if (t[0] === '<') { if (/^<span class="en"/.test(t)) inEn++; else if (inEn && t === '</span>') inEn--; return t; }
    if (inEn) return t;
    return t.replace(TERM_RE, (m, a, b, k) => {
      const d = STEP.TERMS[k]; if (seen.has(d)) return m; seen.add(d);
      return `${a}${b}<span class="term" role="button" tabindex="0" data-k="${esc(k)}">${k}</span>`;
    });
  }).join('');
}
C.terms = terms;
function termSheet(k) { if (STEP.TERMS[k]) C.sheet(`<h3>${esc(k)}</h3><div class="prose"><p>${fmtInline(STEP.TERMS[k])}</p></div>`); }
/* numbered steps written as "a|b|c" */
function stepsHTML(str, seen) { return str ? `<ol class="how">${str.split('|').map(x => `<li><span>${terms(fmtInline(x), seen)}</span></li>`).join('')}</ol>` : ''; }
C.stepsHTML = stepsHTML;
/* a display copy with the choices shuffled, so the right answer isn't always in the same place.
   _map turns a shown index back into the stored one (records keep stored indexes) */
function view(q) {
  if (!q || !q.o || q.t === 'err' || q.gen || q.t === 'order') return q;
  const idx = shuffle(q.o.map((x, i) => i));
  return Object.assign({}, q, {o: idx.map(i => q.o[i]), w: q.w ? idx.map(i => q.w[i]) : q.w, a: idx.indexOf(q.a), _map: idx});
}
const back = (v, i) => (v._map && typeof i === 'number' ? v._map[i] : i);
/* easiest first, keeping the given order within a level */
const byD = qs => qs.map((q, i) => [q, i]).sort((a, b) => ((a[0].d || 1) - (b[0].d || 1)) || a[1] - b[1]).map(x => x[0]);

/* ---------- overlay player ---------- */
const P = C.P = {};
let ov, body, foot, bar, lbl, closer = null, combo = 0;
P.open = function (opts = {}) {
  ov = document.getElementById('ov');
  ov.innerHTML = `<div class="ov-top"><button class="icon-btn" id="ovX" aria-label="إغلاق">${ICON.x}</button><div class="ov-prog"><i></i><span class="ov-marks"></span></div><span class="ov-combo" aria-live="polite"></span><span class="ov-lbl"></span></div><div class="ov-body" id="ovB"></div><div class="ov-foot" id="ovF"></div>`;
  combo = 0;
  body = ov.querySelector('#ovB'); foot = ov.querySelector('#ovF'); bar = ov.querySelector('.ov-prog i'); lbl = ov.querySelector('.ov-lbl');
  ov.classList.add('on'); document.body.classList.add('ov-open');
  ov.onclick = e => { const t = e.target.closest('.term'); if (t) { e.stopPropagation(); termSheet(t.dataset.k); } };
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
/* checkpoint flags on the progress track (after Oppia's lesson checkpoints, Apache-2.0) */
P.marks = function (fr) {
  const m = ov && ov.querySelector('.ov-marks'); if (!m) return;
  m.innerHTML = fr.map(x => `<b style="inset-inline-start:${(x * 100).toFixed(1)}%"></b>`).join('');
};
const passMarks = () => { if (!ov) return; const w = parseFloat(bar.style.width) || 0; ov.querySelectorAll('.ov-marks b').forEach(b => b.classList.toggle('on', parseFloat(b.style.insetInlineStart) <= w + .1)); };
/* answer streak shown from 3 in a row (idea after WordPecker's combo, MIT) */
function bumpCombo(ok) {
  combo = ok ? combo + 1 : 0;
  const el = ov && ov.querySelector('.ov-combo'); if (!el) return;
  el.innerHTML = combo >= 3 ? `${ICON.lightning}<b class="num">${combo}</b>` : '';
  el.classList.remove('pop'); if (combo >= 3) { void el.offsetWidth; el.classList.add('pop'); }
}
P.progress = (f, label) => { if (bar) bar.style.width = Math.round(Math.max(0, Math.min(1, f)) * 100) + '%'; if (lbl && label != null) lbl.textContent = label; passMarks(); };
P.wait = function (render) {
  return new Promise((res, rej) => {
    P.rejecter = rej;
    body.scrollTop = 0; body.classList.remove('in'); void body.offsetWidth; body.classList.add('in');
    render(res);
  });
};
const btn = (t, cls = '', id = '') => `<button class="btn ${cls}" ${id ? `id="${id}"` : ''}>${t}</button>`;
P.foot = function (html) { foot.className = 'ov-foot'; foot.innerHTML = html; return foot; };

/* explanation card */
P.explain = function (part, {simple = false, title, no} = {}) {
  return P.wait(done => {
    const ex = (part.ex || []).map(([en, ar]) => `<div class="ex"><button class="say" data-say="${esc(en)}" aria-label="استمع">${ICON.spk}</button><div><div class="ex-en" dir="ltr">${esc(en)}</div><div class="ex-ar">${esc(ar)}</div></div></div>`).join('');
    body.innerHTML = `<article class="lesson">
      ${simple ? '<div class="tag soft">بطريقة أبسط</div>' : no ? `<div class="part-no num">${no}</div>` : ''}
      <h2>${esc(title || part.h)}</h2>
      <div class="prose">${terms(fmt(simple ? part.simple : part.b))}</div>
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
function passageHTML(pid, glossary, skip) {
  const P2 = STEP.passages[pid]; if (!P2) return '';
  if (P2.au) return '';
  let txt = esc(P2.txt);
  if (glossary && P2.g) Object.keys(P2.g).filter(w => !skip || w.toLowerCase() !== skip).forEach(w => {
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
function feedbackHTML(q, chosen, ok, {how = true} = {}) {
  let h = `<div class="fb ${ok ? 'ok' : 'no'}"><div class="fb-h">${ok ? ICON.check + '<b>صحيح</b>' : '<b>ليست الإجابة الصحيحة</b>'}</div>`;
  if (!ok) {
    const why = q.w && q.w[chosen];
    const yours = q.t === 'order' ? (chosen || []).join(' ') : q.o ? q.o[chosen] : '';
    const right = q.t === 'order' ? q.words.join(' ') : q.o[q.a];
    h += `<div class="fb-row"><span>إجابتك</span><bdi class="en">${esc(yours)}</bdi></div>`;
    const seen = new Set();
    if (why) h += `<div class="fb-why">${terms(fmtInline(why), seen)}</div>`;
    h += `<div class="fb-row good"><span>الصحيح</span><bdi class="en">${esc(right)}</bdi></div>`;
    h += `<div class="fb-e">${terms(fmtInline(q.e || ''), seen)}</div>`;
    if (how && STEP.HOW && STEP.HOW[q.k]) h += `<div class="fb-how"><b>الطريقة</b>${stepsHTML(STEP.HOW[q.k], seen)}</div>`;
    return h + '</div>';
  }
  h += `<div class="fb-e">${terms(fmtInline(q.e || ''))}</div>`;
  return h + '</div>';
}
/* every choice with why it's right or wrong: used for the worked example */
function elimHTML(v, cd, ok) {
  if (!v.o) return feedbackHTML(v, cd, ok);
  const seen = new Set();
  const rows = v.o.map((o, i) => {
    const r = i === v.a, mine = i === cd;
    return `<div class="el ${r ? 'ok' : ''} ${mine && !r ? 'no' : ''}"><span class="el-l">${r ? ICON.check : ICON.x}</span><div class="el-b"><bdi class="en" ${AR.test(o) ? '' : 'dir="ltr"'}>${esc(o)}</bdi>${!r && v.w && v.w[i] ? `<small>${terms(fmtInline(v.w[i]), seen)}</small>` : ''}</div></div>`;
  }).join('');
  return `<div class="fb ${ok ? 'ok' : 'no'}"><div class="fb-h">${ok ? ICON.check + '<b>صحيح</b>' : '<b>ليست الإجابة الصحيحة</b>'}</div><div class="elim">${rows}</div><div class="fb-e">${terms(fmtInline(v.e || ''), seen)}</div></div>`;
}
C.feedbackHTML = feedbackHTML;

/* renders one question into el. mode: learn (instant feedback) or test (selection only) */
C.renderQ = function (el, q, {mode = 'learn', selected = null, onPick, audio = {}, header, inlineFb = true} = {}) {
  C._cur = q;
  const isOrder = q.t === 'order', isErr = q.t === 'err', isListen = q.t === 'listen';
  const qAr = AR.test(q.q);
  let h = '';
  if (header) h += `<div class="q-head">${header}</div>`;
  const asked = (String(q.q).match(/["“]([^"”]+)["”]/) || [])[1];
  if (q.p && !isListen) h += passageHTML(q.p, mode === 'learn', asked && asked.toLowerCase());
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
      if (inlineFb) {
        fb.innerHTML = feedbackHTML(q, chosen, ok) + (isListen ? transcriptHTML(q.p) : '');
        setTimeout(() => fb.scrollIntoView({behavior: 'smooth', block: 'nearest'}), 60);
      }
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
      const mark = (x, ic) => { const l = x.querySelector('.opt-l, small'); if (l) l.innerHTML = ic; };
      mark(items[q.a], ICON.check); if (!ok) mark(b, ICON.x);
      finish(i, ok);
    } else { items.forEach(x => x.classList.remove('sel')); b.classList.add('sel'); onPick && onPick(i); }
  });
  return el;
};

/* ask in learn mode: shows feedback, waits for "next" */
/* one question, answered before anything is revealed; then the correction.
   how: show the steps for this skill above the question, and explain every choice after */
P.ask = function (q, {src = 'lesson', header, record = true, nextLabel = 'التالي', how = false} = {}) {
  const v = view(q);
  return P.wait(done => {
    const wrap = document.createElement('div'); wrap.className = 'q';
    body.innerHTML = '';
    if (how && STEP.HOW && STEP.HOW[q.k]) body.insertAdjacentHTML('beforeend', `<section class="how-card"><h3>كيف تختار؟</h3>${stepsHTML(STEP.HOW[q.k])}</section>`);
    body.appendChild(wrap);
    P.foot('');
    let res = null;
    /* feedback rises from the bottom as a sheet (vaul easing, MIT); the question stays in view */
    const showNext = (cd, ok) => {
      P.foot(`<div class="fbs-in">${how ? elimHTML(v, cd, ok) : feedbackHTML(v, cd, ok)}${q.t === 'listen' ? transcriptHTML(q.p) : ''}</div>${btn(nextLabel, 'primary', 'nx')}`);
      foot.classList.add('fbs', ok ? 'ok' : 'no');
      foot.querySelector('.fbs-in').scrollTop = 0;
      foot.querySelector('#nx').onclick = () => done(res);
    };
    C.renderQ(wrap, v, {mode: 'learn', header, inlineFb: false, onPick: (cd, ok) => {
      const chosen = back(v, cd);
      res = {ok, chosen, q};
      if (record) C.record(q, ok, chosen, src);
      bumpCombo(ok);
      showNext(cd, ok);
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
    const q = qs[i], v = view(q);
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
      C.renderQ(wrap, v, {mode: 'test', onPick: i2 => { chosen = i2; nx.disabled = false; }});
      nx.onclick = () => done({chosen: back(v, chosen), ok: chosen === v.a});
    });
    if (r.order) { r.chosen = wrapOrderChoice(); }
    C.record(q, r.ok, r.chosen, src);
    ans.push(r);
  }
  P.progress(1);
  return ans;
};
/* tutor run: one question at a time with instant correction, easiest first.
   after a miss, a confirming question on the same skill (up to 2) before moving on */
P.tutor = async function (qs, {src = 'drill', label, prog = [0, 1], used = new Set(), head, onAnswer} = {}) {
  const ans = [];
  qs.forEach(q => used.add(q.id));
  for (let i = 0; i < qs.length; i++) {
    const q = qs[i];
    P.progress(prog[0] + (prog[1] - prog[0]) * i / qs.length, label ? `${label} · ${i + 1}/${qs.length}` : null);
    const harder = i && ans[i - 1].ok && (q.d || 1) > (qs[i - 1].d || 1);
    const header = (head && head(q, i)) || (harder ? 'أصعب شوي' : undefined);
    const r = await P.ask(q, {src, header, record: !q.word});
    onAnswer && onAnswer(q, r);
    ans.push(r);
    if (!r.ok && !q.word) {
      for (let t = 0; t < 2; t++) {
        const f = C.followQ(q, used); if (!f) break;
        used.add(f.id);
        const r2 = await P.ask(f, {src: 'practice', header: 'مثال للتأكد'});
        if (r2.ok) break;
      }
    }
  }
  P.progress(prog[1]);
  return ans;
};
function wrapOrderChoice() { const a = body.querySelectorAll('.order-ans .chip'); return Array.from(a, x => x.textContent); }

/* result summary with per-question review */
function resultHTML(qs, ans, {title, pass, need, sub} = {}) {
  const c = ans.filter(a => a.ok).length, n = qs.length, p = pct(c, n);
  const r = 34, L = 2 * Math.PI * r;
  const bySk = {};
  qs.forEach((q, i) => { const s = bySk[q.k] = bySk[q.k] || {c: 0, n: 0}; s.n++; if (ans[i].ok) s.c++; });
  let h = `<div class="res ${pass === false ? 'miss' : ''}"><div class="score-big">${C.ringHTML ? C.ringHTML(c / n, 132, 11) : ''}<div><b class="fig">${c}</b><small>/ ${n}</small></div></div>
    <h2>${title || ''}</h2>${sub ? `<p class="muted">${sub}</p>` : ''}
    <div class="strip bubbles">${ans.map((a, i) => `<i class="${a.ok ? 'ok' : 'no'}"><span class="num">${i + 1}</span></i>`).join('')}</div></div>`;
  h += '<h3 class="sec-h">حسب المهارة</h3><div class="list">' + Object.entries(bySk).map(([k, s]) => `<div class="row"><span class="r-t">${esc((STEP.skills[k] || {}).n || k)}</span><span class="r-v"><span class="pips">${Array.from({length: s.n}, (x, j) => `<i class="${j < s.c ? 'ok' : 'no'}"></i>`).join('')}</span><b class="num ${s.c === s.n ? 'good-t' : s.c / s.n < .6 ? 'bad-t' : ''}">${s.c}/${s.n}</b></span></div>`).join('') + '</div>';
  h += '<h3 class="sec-h">مراجعة الإجابات</h3><div class="review">' + qs.map((q, i) => {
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
/* next question for a skill at about the given difficulty (1–3); generated ones are level 1 */
function nextPracticeQ(L, skill, used, level = 1) {
  const pool = lessonQs(L).filter(q => q.k === skill);
  const fresh = pool.filter(q => !used.has(q.id));
  const g = C.genFor(skill), gOk = g && g.k === skill;
  if (level <= 1 && gOk && (Math.random() < .5 || !fresh.some(q => (q.d || 1) === 1))) return g;
  if (fresh.length) { const dist = q => Math.abs((q.d || 1) - level), m = Math.min(...fresh.map(dist)); return C.pick(fresh.filter(q => dist(q) === m)); }
  return (gOk ? g : null) || C.pick(pool) || null;
}
/* the worked example after an explanation: an easy question on the part's first skill */
function howQ(L, k, used) {
  if (!STEP.HOW || !STEP.HOW[k]) return null;
  const g = C.genFor(k); if (g && g.k === k) return g;
  return lessonQs(L).filter(q => q.k === k && !used.has(q.id) && q.o).sort((a, b) => (a.d || 1) - (b.d || 1))[0] || null;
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
  P.marks(L.parts.map((x, i) => .1 + .45 * (i + 1) / L.parts.length).concat([.85]));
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
      await P.card({title: 'جاهز للاختبار القصير', html: `<p>${L.quizN || 6} أسئلة، تحتاج 80% للانتقال.</p>`, primary: 'ابدأ الاختبار'});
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
    const no = C.PHASE_LESSONS(L.ph).indexOf(L) + 1;
    body.innerHTML = `<div class="intro"><div class="kicker">المرحلة ${L.ph} · ${esc(ph.t)} · الدرس ${no}</div><h1>${esc(L.t)}</h1><div class="en-title" dir="ltr">${esc(L.en)}</div>
      <h3 class="sec-h">ستتعلم</h3><ol class="skills">${skills}</ol>
      <div class="route"><span><b class="num">${L.parts.length}</b><small>شرح</small></span><i></i><span><b>${ICON.target}</b><small>تطبيق حتى الإتقان</small></span><i></i><span><b class="num">${L.quizN || 6}</b><small>اختبار · 80%</small></span></div></div>`;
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
    await P.explain(part, {no: `${pi + 1}/${L.parts.length}`});
    const used = new Set();
    // explanation → how to choose, on one easy question → your turn
    const k0 = ((part.ch || [])[0] || {}).k, wq = k0 && howQ(L, k0, used);
    if (wq) { used.add(wq.id); await P.ask(wq, {src: 'lesson', how: true}); }
    for (const [i, q0] of (part.ch || []).entries()) {
      let q = C.Q[`${L.id}-c${pi}-${i}`] || q0;
      let tries = 0, okRun = 0, missed = false;
      // after a mistake, one right answer isn't enough: two in a row on similar questions (max 6)
      while (tries < 6) {
        used.add(q.id);
        const r = await P.ask(q, {src: 'lesson', header: !tries ? 'دورك' : okRun ? 'واحد بعد للتأكد' : 'مثال للتأكد'});
        tries++;
        if (r.ok) { okRun++; if (okRun >= (missed ? 2 : 1)) break; }
        else {
          missed = true;
          okRun = 0; wrongBy[q.k] = (wrongBy[q.k] || 0) + 1;
          if (wrongBy[q.k] === 2 && part.simple) await P.explain(part, {simple: true, title: part.h});
        }
        q = nextPracticeQ(L, q.k, used, 1) || q;
      }
    }
    st.part = pi + 1; C.save();
    P.progress(.1 + .45 * (pi + 1) / L.parts.length);
    C.toast(pi + 1 < L.parts.length ? `نقطة حفظ · ${pi + 1}/${L.parts.length}` : 'خلصت الشرح', ICON.flag);
  }
}

/* one skill at a time: start easy, a right answer steps up, a miss steps down and confirms.
   a skill is done after two right in a row, one of them above level 1 when the lesson has such */
async function runPractice(L, st, skills, {per = 8, label = 'التطبيق'} = {}) {
  const used = new Set(), weak = [];
  const pool = k => lessonQs(L).filter(q => q.k === k);
  skills = skills.filter(k => pool(k).length || C.genFor(k));
  for (const [si, k] of skills.entries()) {
    const hard = pool(k).some(q => (q.d || 1) >= 2);
    let level = 1, run = 0, top = 0, miss = 0, n = 0, prev = null, done = false;
    while (n < per) {
      const q = nextPracticeQ(L, k, used, level); if (!q) break;
      used.add(q.id);
      P.progress(.55 + .3 * (si + Math.min(.9, n / per)) / skills.length, label);
      const header = !n ? esc(STEP.skills[k].n) : prev && !prev.ok ? 'مثال للتأكد' : (q.d || 1) > (prev.q.d || 1) ? 'أصعب شوي' : undefined;
      const r = await P.ask(q, {src: 'practice', header});
      n++; prev = r;
      if (r.ok) {
        run++; top = Math.max(top, q.d || 1); level = Math.min(3, level + 1);
        if (run >= 2 && (top >= 2 || !hard)) { done = true; break; }
      } else {
        run = 0; miss++; level = Math.max(1, level - 1);
        if (miss === 2) { const p = partFor(L, k); if (p.simple) await P.explain(p, {simple: true, title: STEP.skills[k].n}); }
      }
    }
    if (done) { if (si < skills.length - 1) C.toast(`ثبتت: ${STEP.skills[k].n}`, ICON.check); }
    else weak.push(k);
  }
  st.practiceWeak = weak;
  C.save();
}

async function runQuiz(L, st, {testout}) {
  const used = new Set(Object.keys(C.Q).filter(id => id.startsWith(L.id + '-c')));
  const qs = byD(buildQuiz(L, used));
  // only the first answer to each question counts; a miss gets a confirming question that isn't scored
  const ans = await P.tutor(qs, {src: 'quiz', label: 'الاختبار القصير', prog: [.85, .98]});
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
      await P.card({title: phDone ? `أنهيت مرحلة ${phDone.t}` : got[0].t, html: got.map(a => `<p>${esc(a.d)}</p>`).join(''), primary: 'متابعة', icon: ICON.trophy});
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
  await runPractice(L, st, weak, {per: 6, label: 'تقوية'});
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
    else if (r === 'b') { await runPractice(L, {}, L.skills, {per: 5}); await P.card({title: 'أحسنت', primary: 'إغلاق'}); P.close(); }
    else {
      const qs = byD(buildQuiz(L, new Set()));
      const ans = await P.tutor(qs, {src: 'quiz', label: 'إعادة الاختبار'});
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
  const others = [...new Set(shuffle(C.allWords().filter(y => y.m !== x.m)).map(y => y.m))].slice(0, 3);
  const o = shuffle([x.m].concat(others));
  const owner = m => C.allWords().find(y => y.m === m);
  return {id: 'voc:' + x.w, k: 'v-basic', sec: 'vc', lvl: 1, d: 1, q: `What does "${x.w}" mean?`, o, a: o.indexOf(x.m), e: `{${x.w}} = ${x.m}`, w: o.map(m => m === x.m ? '' : owner(m) ? `هذا معنى {${owner(m).w}}.` : ''), word: x.w};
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
    const all = byD(shuffle(qs).map(x => Object.assign(x, {d: x.q.d}))).concat(vq);
    if (!all.length) { if (!inline) { await P.card({title: 'لا توجد مراجعات الآن', primary: 'إغلاق'}); P.close(); } markDay('review'); return; }
    if (inline) await P.card({title: 'مراجعة سريعة', html: `<p>${all.length} أسئلة من أخطائك ودروسك السابقة.</p>`, primary: 'ابدأ'});
    const at = new Map(all.map(x => [x.q, x]));
    const ans = await P.tutor(all.map(x => x.q), {src: 'review', label: title, prog: [0, inline ? .1 : 1],
      head: q => { const x = at.get(q); return x.it && x.it.src !== 'seed' && !x.it.plain ? 'من أخطائك السابقة' : x.word ? 'كلمة' : x.it && x.it.src === 'seed' ? 'تقوية من دروسك السابقة' : 'مراجعة'; },
      onAnswer: (q, r) => {
        const x = at.get(q);
        if (x.it && !x.it.plain) C.reviewResult(x.it.sid, r.ok);
        if (x.word) { C.wordResult(x.word.w, r.ok); C.record(x.q, r.ok, r.chosen, 'review'); }
      }});
    const c = ans.filter(a => a.ok).length;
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
    const seen = new Set(), qs = []; const n = 5;
    for (let i = 0; i < n; i++) {
      let q = null; for (let t = 0; t < 6 && (!q || seen.has(q.id)); t++) q = C.siblingQ(k, null);
      if (!q || seen.has(q.id)) break; seen.add(q.id); qs.push(q);
    }
    if (STEP.HOW && STEP.HOW[k]) await P.card({title: esc(STEP.skills[k].n), html: stepsHTML(STEP.HOW[k]), primary: 'ابدأ'});
    const ans = await P.tutor(byD(qs), {src: 'practice', label: STEP.skills[k].n});
    const c = ans.filter(a => a.ok).length;
    await P.card({title: `${c} من ${qs.length}`, primary: 'إغلاق', icon: ICON.check}); P.close();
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
    return byD(shuffle(lq.concat(ws)));
  }
  const bank = sec === 'gr' ? STEP.bank.gr.map((q, i) => C.Q['G-' + i]) : STEP.bank.ca.map((q, i) => C.Q['CA-' + i]);
  const mix = shuffle(fromLessons).slice(0, Math.ceil(n / 2)).concat(shuffle(bank).slice(0, n));
  return byD(shuffle(mix).slice(0, n));
}
C.runDrill = async function (sec) {
  P.open();
  try {
    const qs = drillSet(sec);
    if (!qs.length) { await P.card({title: 'لا توجد أسئلة متاحة بعد', primary: 'إغلاق'}); return P.close(); }
    // the method for this section, the first few times
    if (STEP.SECHOW && STEP.SECHOW[sec] && C.S().drills.filter(d => d.sec === sec).length < 3)
      await P.card({title: 'الطريقة', html: stepsHTML(STEP.SECHOW[sec]), primary: 'ابدأ'});
    const ans = await P.tutor(qs, {src: 'drill', label: STEP.sections[sec].n,
      onAnswer: (q, r) => { if (q.word) { C.wordResult(q.word, r.ok); C.record(q, r.ok, r.chosen, 'drill'); } }});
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
          swipe(body.querySelector('.card3d'), done);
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

/* swipe a flipped card: right = knew it, left = didn't (after MDCSwipeToChoose, MIT) */
function swipe(card, done) {
  if (!card) return;
  card.insertAdjacentHTML('beforeend', '<span class="stamp yes">عرفتها</span><span class="stamp no">ما عرفتها</span>');
  const yes = card.querySelector('.stamp.yes'), no = card.querySelector('.stamp.no');
  let x0 = null, dx = 0;
  card.onpointerdown = e => { x0 = e.clientX; dx = 0; card.style.transition = 'none'; card.setPointerCapture(e.pointerId); };
  card.onpointermove = e => {
    if (x0 == null) return; dx = e.clientX - x0;
    card.style.transform = `translateX(${dx}px) rotate(${dx / 22}deg)`;
    yes.style.opacity = Math.max(0, Math.min(1, dx / 90)); no.style.opacity = Math.max(0, Math.min(1, -dx / 90));
  };
  card.onpointerup = card.onpointercancel = () => {
    if (x0 == null) return; x0 = null; card.style.transition = '';
    if (Math.abs(dx) > 90) { card.style.transform = `translateX(${dx > 0 ? 130 : -130}%) rotate(${dx > 0 ? 18 : -18}deg)`; card.style.opacity = '0'; setTimeout(() => done(dx > 0), 220); }
    else { card.style.transform = ''; yes.style.opacity = no.style.opacity = 0; }
  };
}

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
