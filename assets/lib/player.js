// מנגן שיעור: מסך אחד בכל פעם.
// סוגי צעדים: {say, show} הסבר | {do, use: כלי} משימה | {ask, answer, hint, why, traps} מקלידים | {pick, options, answer, hint, why} בוחרים
import { btn, el, fmt, speakable } from './text.js';
import { count, markDone } from './store.js';
import { OATH, crest, medal, owl, rank, stars } from './academy.js';

export function keypad(submit, signal) {
  let v = '', sent = false; const box = el('', 'ctl'), d = el('', 'disp'), g = el('', 'pad'); d.setAttribute('aria-live', 'polite');
  // אחרי בדיקה התשובה נשארת על המסך, והספרה הבאה מתחילה מספר חדש
  const set = x => { sent = false; v = x.slice(0, 5); d.textContent = v; }, go = () => { if (v) { sent = true; submit(Number(v)); } }, key = c => set((sent ? '' : v) + c);
  for (const c of '123456789') g.append(btn(c, () => key(c), ''));
  const del = btn('⌫', () => set(v.slice(0, -1)), ''); del.setAttribute('aria-label', 'למחוק'); const ok = btn('בדיקה', go, 'ok'); ok.style.fontSize = '1.15rem';
  g.append(del, btn('0', () => key('0'), ''), ok); box.append(d, g);
  addEventListener('keydown', e => { if (box.hidden || !box.isConnected) return; if (/^\d$/.test(e.key)) key(e.key); else if (e.key === 'Backspace') set(v.slice(0, -1)); else if (e.key === 'Enter' && e.target.tagName !== 'BUTTON') go(); }, { signal });
  return { el: box, clear: () => set('') };
}

export function play(root, topic, topics) {
  const no = topics.indexOf(topic) + 1;
  const steps = [...topic.steps]; let i = 0, ac; const solved = new Set();
  const top = el(`<a class="btn quiet" href="./">לאקדמיה</a>${crest(38)}<h1>${topic.title}</h1><div class="bar" role="img"></div>`, 'top'), main = document.createElement('main'), nav = el('', 'nav'); root.append(top, main, nav);

  const ear = text => { const voice = globalThis.speechSynthesis; if (!voice) return ''; const b = btn('<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9zM16.5 8.5a5 5 0 0 1 0 7M19 6a9 9 0 0 1 0 12"/></svg>', () => { voice.cancel(); const u = new SpeechSynthesisUtterance(speakable(text)); u.lang = 'he-IL'; u.rate = .9; const w = voice.getVoices().find(x => /^(he|iw)/.test(x.lang)); if (w) u.voice = w; voice.speak(u); }, 'ear'); b.setAttribute('aria-label', 'להקריא לי'); return b; };

  // תדרוך: הינשוף מציג את המשימה, ואומרים בקול את הצהרת האלוף
  function brief() {
    const box = el(`<div class="hall">${owl('letter', 210)}<div><h2>${topic.op}</h2><p>משימה ${no}: ${topic.title}</p><p class="cue">לפני שיוצאים, אומרים בקול:</p><blockquote>${OATH.open}</blockquote></div></div>`, 'step');
    const go = btn('יוצאים למשימה', () => { i = 0; render(); }, 'btn go'); box.querySelector('blockquote').after(go); const e = ear(OATH.open); if (e) go.before(e); main.append(box); top.querySelector('.bar').innerHTML = steps.map(() => '<i></i>').join('');
  }

  function render() {
    ac?.abort(); ac = new AbortController(); speechSynthesis?.cancel?.(); const s = steps[i]; main.innerHTML = nav.innerHTML = '';
    const bar = top.querySelector('.bar'); bar.innerHTML = steps.map((_, j) => `<i class="${j <= i ? 'on' : ''}"></i>`).join(''); bar.setAttribute('aria-label', `שלב ${i + 1} מתוך ${steps.length}`);
    const text = s.say || s.do || s.ask || s.pick, active = !s.say, box = el('', 'step' + (active && (s.show || s.use) ? ' two' : '')), stage = el('', 'stage'), ctl = el('', 'ctl'), msg = el('', 'msg'); msg.setAttribute('aria-live', 'polite');
    const said = el(`<p>${fmt(text)}</p>`, 'say'); said.prepend(ear(text));
    const next = btn(i === steps.length - 1 ? 'סיימתי' : 'הלאה', () => { i++; i < steps.length ? render() : finish(); });
    const back = btn('אחורה', () => { i--; render(); }, 'btn quiet'); back.style.visibility = i ? '' : 'hidden';
    const say = (t, good) => { msg.className = 'msg' + (good ? ' good' : ''); msg.innerHTML = t ? fmt(t) : ''; };
    const ok = t => { solved.add(s); say(t, true); next.disabled = false; next.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); };
    next.disabled = active && !solved.has(s); box.append(said, stage, ctl); main.append(box); nav.append(back, next);
    const api = { stage, ctl, say, ok, pad: f => keypad(f, ac.signal) };
    if (typeof s.show === 'function') s.show(api); else if (s.show) stage.innerHTML = s.show;
    if (s.use) s.use(api);
    let miss = 0;
    if (s.ask) { const p = api.pad(v => { if (v === s.answer) { p.el.querySelector('.pad').hidden = true; ok(s.why || 'נכון!'); } else { miss++; say(miss > 1 ? `${s.why || s.hint}\nעכשיו הקלד את התשובה.` : s.traps?.[v] || s.hint); if (miss > 1) p.clear(); } }); ctl.append(p.el); }
    if (s.pick) { const o = el('', 'opts' + (s.row ? ' row' : '')); s.options.forEach((t, j) => { const b = btn(fmt(t), () => { if (j === s.answer) { b.className = 'yes'; [...o.children].forEach(x => { x.disabled = true; }); ok(s.why || 'נכון!'); } else { b.className = 'no'; b.disabled = true; say(s.traps?.[j] || s.hint); } }, ''); o.append(b); }); ctl.append(o); }
    ctl.append(msg); scrollTo(0, 0);
  }
  function finish() {
    const was = count(topics), before = rank(was, topics.length); markDone(topic.id); const now = count(topics), r = rank(now, topics.length); ac.abort(); main.innerHTML = nav.innerHTML = ''; top.querySelectorAll('.bar i').forEach(x => x.classList.add('on'));
    const all = now === topics.length, up = r.name !== before.name;
    const news = all && up ? 'הדלקת את כל החלונות. אתה **אלוף האלופים**!' : up ? `עלית בדרגה! עכשיו אתה **${r.name}**.` : was === now ? 'חזרת למשימה והתחזקת.' : r.left === 1 ? `עוד מדליה אחת ואתה **${r.next}**.` : `עוד ${r.left} מדליות ואתה **${r.next}**.`;
    const box = el(`<div class="hall"><div class="award">${medal(no, 150)}${owl('', 170)}</div><div><h2>המשימה הושלמה!</h2><p>${fmt(news)}</p><p class="cue">אומרים בקול:</p><blockquote>${OATH.close}</blockquote><p>נשאר דף העבודה, עם עיפרון.</p></div></div>`, 'step'), r2 = el('', 'steps'); r2.style.justifyContent = 'flex-start'; stars();
    if (topic.more) r2.append(btn('עוד תרגיל אחד', () => { steps.push(topic.more()); i = steps.length - 1; render(); }));
    r2.insertAdjacentHTML('beforeend', `<a class="btn quiet" href="sheet.html?t=${topic.id}">דף עבודה</a><a class="btn quiet" href="./">${all && up ? 'לראות את הבניין' : 'לאקדמיה'}</a>${all ? '<a class="btn quiet" href="certificate.html">התעודה שלי</a>' : ''}`); box.querySelector('.hall>div:last-child').append(r2); main.append(box);
  }
  brief();
}
