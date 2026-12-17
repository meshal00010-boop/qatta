// Sends the daily STEP reminder to the iPhone at 19:30 Asia/Riyadh.
// STEP_PUSH is a base64 JSON {pub, priv, sub, cloud} made on the phone.
const webpush = require('web-push');

const raw = process.env.STEP_PUSH;
if (!raw) { console.log('STEP_PUSH secret not set yet; nothing to send.'); process.exit(0); }
const cfg = JSON.parse(Buffer.from(raw, 'base64').toString('utf8'));

const API_KEY = 'AIzaSyAWHvALbfX6f8qUcBpAERM6GByLkWi81Hw'; // public Firebase web key (config.js)
const PROJECT = 'qatta-6789e';
const riyadh = () => new Date(Date.now() + 3 * 3600e3); // KSA is UTC+3, no DST
const today = () => riyadh().toISOString().slice(0, 10);

async function studiedToday() {
  if (!cfg.cloud) return false;
  try {
    const r = await fetch(`https://firestore.googleapis.com/v1/projects/${PROJECT}/databases/(default)/documents/stepBackup/${cfg.cloud}?key=${API_KEY}&mask.fieldPaths=day`);
    if (!r.ok) return false;
    const j = await r.json();
    return (j.fields && j.fields.day && j.fields.day.stringValue) === today();
  } catch (e) { return false; }
}

(async () => {
  if (process.env.SEND_NOW !== 'true') {
    const t = riyadh(), target = new Date(t); target.setUTCHours(19, 30, 0, 0);
    const wait = target - t;
    if (wait > 0) { console.log(`waiting ${Math.round(wait / 1000)}s until 19:30 KSA`); await new Promise(r => setTimeout(r, wait)); }
    if (await studiedToday()) { console.log('already studied today; skipping.'); return; }
  }
  webpush.setVapidDetails('https://meshal00010-boop.github.io/qatta/step/', cfg.pub, cfg.priv);
  const body = process.env.SEND_NOW === 'true'
    ? 'تجربة: التذكير اليومي يعمل.'
    : 'حان وقت درس STEP اليوم. خصص 30 دقيقة لمستقبلك، وواصل طريقك نحو 90+';
  try {
    const r = await webpush.sendNotification(cfg.sub, JSON.stringify({title: 'مدرّب STEP', body}), {TTL: 6 * 3600, urgency: 'high'});
    console.log('sent', r.statusCode);
  } catch (e) {
    console.error('push failed', e.statusCode, e.body || e.message);
    if (e.statusCode === 404 || e.statusCode === 410) console.error('Subscription expired: open the app → الإعدادات → إشعارات الآيفون, then update the STEP_PUSH secret.');
    process.exit(1);
  }
})();
