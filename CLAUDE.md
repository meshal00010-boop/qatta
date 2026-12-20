# القطّة (Qatta)

Web app for splitting a pooled expense ("قطّة") among friends. Live at https://meshal00010-boop.github.io/qatta/ (GitHub Pages, branch `main`, root).

## How it works
1. The owner creates a pool and sets a deadline for the vote. Friends vote "معكم" or "أعتذر", like a WhatsApp poll. The owner is counted in "معكم" automatically and doesn't vote.
2. When the vote closes, the owner buys the items and logs them (item + price). Others can log what they paid from their own pocket.
3. The app splits the total. Everyone settles with the owner only (the owner is the hub). It tracks who has transferred. Finished pools move to the "المنتهية" tab.

## Files
- `index.html`: the whole app in one file. Plain HTML/CSS/JS, no framework. RTL Arabic, font IBM Plex Sans Arabic, inline SVG icons.
- `config.js`: the Firebase web config for project `qatta-6789e`. This config is public by design.
- `firestore.rules`: security rules. Publish them in the Firebase console after any change.
- `og.png`: the WhatsApp preview image.
- `icon-180/192/512.png`: the app icons.
- `manifest.json`: makes the site installable as a PWA.

## Tech
- **Firebase:** anonymous auth plus Firestore, modular SDK 10.12.2 loaded by dynamic import. When there is no config, the app falls back to `localDB()`, which uses localStorage key `qatta-v2` and exposes the same API.
- **Firestore data:**
  - `dinners/{id}`: `{title, place, lat, lng, cat, until, phase: vote|shop|pay, by, at}`
  - `dinners/{id}/people/{k}`: `{uid, nick, going, items[{n,p}], acct, paid{}, req, rej, photo}`
  - `users/{uid}`: `{pools[], name, photo}`
- **Layout:** app shell. `body` is fixed. `#scr` is the scroller. The tab bar sits in the normal flow, solid, never translucent.
- **Maps:** Leaflet with OSM tiles, plus an Esri satellite toggle and Nominatim search. Location links open Google Maps.
- **i18n:** Arabic is the source language. English comes from the `EN` dictionary, the `ENP` regex patterns and a MutationObserver. Use Latin digits.
- **Settings:** the theme, background and card colour are stored in localStorage (`qatta-theme`, `qatta-bg`, `qatta-surf`).
- **Logo:** a bimetal coin with a gold ring and a silver centre. The centre says "قطّة" in the Lalezar font. The ring is engraved with "اجمعها • قسّمها • حوّلها".

## Workflow
- Commit and push finished changes straight to `main`. GitHub Pages serves `main`, so that's what updates the live site. Don't leave work on a branch or in a PR unless he asks for it.
- When `firestore.rules` changes, give him the full rules text to paste into Firebase console → Firestore → Rules → Publish. Nothing else can deploy it.

## Owner's preferences (important)
- Talk to him in short Gulf Arabic. Give the summary only and skip long explanations.
- He wants a polished UI that feels like an Apple app. Calm green, ivory and gold.
- Use no explanatory text or secondary labels. The layout must explain itself.
- Keep share messages short and the same on WhatsApp, Snapchat and Telegram. Put the pool link on the first line so WhatsApp shows the preview card.
- When a request is unclear, discuss it with him before building.
- He works from an iPhone only. Test on mobile sizes, with iOS Safari in mind.

## STEP coach (`/step/`)
A separate, private PWA: Meshal's personal coach for the Saudi STEP English test. Live at https://meshal00010-boop.github.io/qatta/step/ (noindex, no links from the qatta app). Vanilla JS, no build.
- `data/`: lessons (`phase1-3.js`, L01–L28), mock bank (`bank.js`), placement and vocab (`extra.js`). All questions are original. `choices.js` patches the bank at load (in `addQ`): a 4th choice for every question (`D4`), rewrites (`FIX`), and the reason for every wrong choice (`WHY`). `tutor.js` holds the "how to choose" steps per skill (`HOW`), per section (`SECHOW`), and plain meanings of grammar terms (`TERMS`, tappable in explanations and feedback).
- **Tutor style (his request):** every question has exactly 4 choices A–D, shuffled on display (records keep stored indexes). One question at a time; nothing is revealed before he answers; then the correction with the reason. After a miss, a confirming question on the same skill (`C.followQ`). Lessons: explanation → «كيف تختار؟» worked question (steps above, every choice explained after) → checks. Practice goes one skill at a time with difficulty `q.d` 1–3 (right = harder, wrong = easier, done after two right in a row). Lesson quiz, drills, review and skill drills all correct instantly; mocks and placement stay exam mode.
- `js/core.js` holds state, mastery, SRS and estimates. `js/player.js` holds the lesson, review and drill flows plus TTS. `js/mock.js` holds the timed mocks. `js/screens.js` holds tabs, settings, backup and push setup.
- Data lives on the device: localStorage `step-coach-v1`, mirrored to IndexedDB. An optional cloud copy goes to Firestore `stepBackup/{random 28-char key}` (rules in `firestore.rules`).
- Daily reminder: `.github/workflows/step-reminder.yml` plus `.github/step-reminder/send.js` send Web Push at 19:30 KSA using the `STEP_PUSH` repo secret (base64 JSON made on the phone in Settings → إشعارات الآيفون). They skip the day if the cloud copy shows he already studied. Fallback: `step/reminder.ics`.
- The progress tab has «أرسل تقريري لـ Claude», which produces a text report of weak skills and mistakes for Claude to read.
- `/step-test/index.html`: a single-file test copy for AI testers (everything unlocked, separate storage key `step-test-v1`, no cloud or push). Rebuild it from the current `/step/` whenever the app changes.
- **Design identity ("answer sheet"):** an exam answer sheet. Cream paper `--paper`/`--sheet`, graphite ink `--ink` for what you mark (filled bubbles, the primary button), the sheet's printed orange `--print` for structure (bubble outlines, section labels, the 90+ mark), plus timing-mark ticks on hero panels. Fonts: Readex Pro for Arabic/UI and Fraunces (OFL) for figures (`.fig`) and English titles in italic. Answer bubbles carry progress everywhere: plan steps, lesson rows, choices A–D, result strip and the mock answer sheet. Patterns taken from open-source projects (credited in About): Framework7 large title that collapses into a nav bar and the sliding segmented control; vaul bottom sheets (drag to dismiss, background scales); sonner toasts; Mural floating tab bar and 3-dash strength meter; Perseus choice bubbles with check/x; Wonder Blocks pressed depth for controls inside activities; Oppia checkpoints on the lesson track; WordPecker combo counter; cal-heatmap study calendar; MKRingProgressView rings; MDCSwipeToChoose card swipe; Open Props easing. Phosphor icons via `PHI(name)`. Navigation screens stay flat with hairline rules. No gradients and no repeated identical cards.
