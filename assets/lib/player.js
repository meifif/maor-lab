// מנגן שיעור: מסך אחד בכל פעם.
// סוגי צעדים: {say, show} הסבר | {do, use: כלי} משימה | {ask, answer, hint, why, traps} מקלידים | {pick, options, answer, hint, why} בוחרים
import { btn, el, fmt, speakable } from './text.js';
import { has, markDone, nextLevel, read, total } from './store.js';
import { NAMES, NEED, session } from './practice.js';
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

export function play(root, topic, topics, lvl) {
  const L = topic.levels[lvl - 1]; let run;
  const no = topics.indexOf(topic) + 1;
  const steps = L ? [...L.teach] : [...topic.steps]; let i = 0, ac; const solved = new Set();
  const top = el(`<a class="btn quiet" href="./">לאקדמיה</a>${crest(38)}<h1>${topic.title}</h1><div class="bar" role="img"></div>`, 'top'), main = document.createElement('main'), nav = el('', 'nav'); root.append(top, main, nav);

  const ear = text => { const voice = globalThis.speechSynthesis; if (!voice) return ''; const b = btn('<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9zM16.5 8.5a5 5 0 0 1 0 7M19 6a9 9 0 0 1 0 12"/></svg>', () => { voice.cancel(); const u = new SpeechSynthesisUtterance(speakable(text)); u.lang = 'he-IL'; u.rate = .9; const w = voice.getVoices().find(x => /^(he|iw)/.test(x.lang)); if (w) u.voice = w; voice.speak(u); }, 'ear'); b.setAttribute('aria-label', 'להקריא לי'); return b; };

  // תדרוך: הינשוף מציג את המשימה, ואומרים בקול את הצהרת האלוף
  function brief() {
    const box = el(`<div class="hall">${owl('letter', 210)}<div><h2>${topic.op}</h2><p>משימה ${no}: ${topic.title}</p><p class="lv">שלב ${lvl} מתוך 5, ${NAMES[lvl - 1]}${L ? `: ${L.goal}` : ''}</p><p class="cue">לפני שיוצאים, אומרים בקול:</p><blockquote>${OATH.open}</blockquote></div></div>`, 'step');
    const go = btn('יוצאים למשימה', () => { i = 0; render(); }, 'btn go'); box.querySelector('blockquote').after(go); const e = ear(OATH.open); if (e) go.before(e); main.append(box); top.querySelector('.bar').innerHTML = steps.map(() => '<i></i>').join('');
  }

  function render() {
    ac?.abort(); ac = new AbortController(); speechSynthesis?.cancel?.(); const s = steps[i], drill = !!run; root.step = s; // לבדיקות אוטומטיות
    main.innerHTML = nav.innerHTML = '';
    const bar = top.querySelector('.bar'); bar.classList.toggle('st', drill); const paint = () => { bar.innerHTML = drill ? Array.from({ length: NEED }, (_, j) => `<b class="${j < run.stars ? 'on' : ''}">★</b>`).join('') : steps.map((_, j) => `<i class="${j <= i ? 'on' : ''}"></i>`).join(''); bar.setAttribute('aria-label', drill ? `${run.stars} כוכבים מתוך ${NEED}` : `מסך ${i + 1} מתוך ${steps.length}`); }; paint(); let miss = 0;
    const text = s.say || s.do || s.ask || s.pick, active = !s.say, box = el('', 'step' + (active && (s.show || s.use) ? ' two' : '')), stage = el('', 'stage'), ctl = el('', 'ctl'), msg = el('', 'msg'); msg.setAttribute('aria-live', 'polite');
    const said = el(`<p>${fmt(text)}</p>`, 'say'); said.prepend(ear(text));
    let state; // באימון: pass, rest או more
    const next = btn(drill ? 'הלאה' : i === steps.length - 1 ? L ? 'מתחילים להתאמן' : 'סיימתי' : 'הלאה', () => {
      if (drill) { if (state === 'pass') return finish(); if (state === 'rest') return rest(); steps[i] = run.next(); return render(); }
      if (++i < steps.length) return render(); if (!L) return finish(); run = session(L); steps.push(run.next()); render(); });
    const back = btn('אחורה', () => { i--; render(); }, 'btn quiet'); back.style.visibility = i && !drill ? '' : 'hidden';
    const say = (t, good) => { msg.className = 'msg' + (good ? ' good' : ''); msg.innerHTML = t ? fmt(t) : ''; };
    const ok = t => { if (solved.has(s)) return; solved.add(s); if (drill) { const clean = miss <= (s.slack || 0); state = run.result(clean); paint(); if (clean) t = `כוכב! ${t}`; } say(t, true); next.disabled = false; next.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); };
    next.disabled = active && !solved.has(s); box.append(said, stage, ctl); main.append(box); nav.append(back, next);
    const api = { stage, ctl, say, ok, pad: f => keypad(f, ac.signal), miss: () => { miss++; } };
    const slip = () => { miss++; if (s.help) { stage.innerHTML = s.help; box.classList.add('two'); } };
    if (typeof s.show === 'function') s.show(api); else if (s.show) stage.innerHTML = s.show;
    if (s.use) s.use(api);
    if (s.ask) { const p = api.pad(v => { if (v === s.answer) { p.el.querySelector('.pad').hidden = true; ok(s.why || 'נכון!'); } else { slip(); say(miss > 1 ? `${s.why || s.hint}\nעכשיו הקלד את התשובה.` : s.traps?.[v] || s.hint); if (miss > 1) p.clear(); } }); ctl.append(p.el); }
    if (s.pick) { const o = el('', 'opts' + (s.row ? ' row' : '')); s.options.forEach((t, j) => { const b = btn(fmt(t), () => { if (j === s.answer) { b.className = 'yes'; [...o.children].forEach(x => { x.disabled = true; }); ok(s.why || 'נכון!'); } else { b.className = 'no'; b.disabled = true; slip(); say(s.traps?.[j] || s.hint); } }, ''); o.append(b); }); ctl.append(o); }
    ctl.append(msg); scrollTo(0, 0);
  }
  const hall = (art, title, text, links, extra = '') => { ac.abort(); main.innerHTML = nav.innerHTML = ''; const box = el(`<div class="hall"><div class="award">${art}</div><div><h2>${title}</h2><p>${fmt(text)}</p>${extra}<div class="steps" style="justify-content:flex-start">${links}</div></div></div>`, 'step'); main.append(box); scrollTo(0, 0); };
  const go = (l, t, cls = 'btn') => `<a class="${cls}" href="lesson.html?t=${topic.id}&l=${l}">${t}</a>`, home = '<a class="btn quiet" href="./">לאקדמיה</a>', sheet = `<a class="btn quiet" href="sheet.html?t=${topic.id}&l=${lvl}">דף עבודה</a>`;

  // עוצרים לפני שזה מתיש. אין כישלון: חוזרים מחר, או מתחזקים בשלב הקודם
  function rest() { hall(owl('', 200), 'כל הכבוד על המאמץ!', `${run.stars ? `אספת ${run.stars === 1 ? 'כוכב אחד' : `${run.stars} כוכבים`} היום. ` : ''}אלופים מתאמנים כמה פעמים.\n${lvl > 1 ? 'בוא נתחזק רגע בשלב קל יותר, ואז נחזור לכאן.' : 'נוח קצת, ונמשיך מכאן.'}`, (lvl > 1 ? go(lvl - 1, `להתחזק בשלב ${lvl - 1}`) : go(lvl, 'עוד סיבוב')) + home); }

  function finish() {
    const d0 = read(), n = topics.length * 5, before = rank(total(d0, topics), n), fresh = !d0[topic.id]; markDone(`${topic.id}.${lvl}`); if (lvl === 5) markDone(topic.id);
    const d = read(), sum = total(d, topics), r = rank(sum, n), all = sum === n, up = r.name !== before.name, later = nextLevel(d, topic); top.querySelectorAll('.bar i').forEach(x => x.classList.add('on')); stars();
    const news = up ? `עלית בדרגה! עכשיו אתה **${r.name}**.` : r.left ? `עוד ${r.left === 1 ? 'כוכב אחד' : `${r.left} כוכבים`} ואתה **${r.next}**.` : 'אתה **אלוף האלופים**!';
    hall(lvl === 5 && fresh ? medal(no, 150) + owl('', 170) : `<div class="got">${[1, 2, 3, 4, 5].map(l => `<span class="${has(d, topic, l) ? 'on' : ''}">★</span>`).join('')}</div>${owl('', 190)}`, lvl === 5 ? 'המשימה הושלמה!' : `שלב ${lvl} הושלם!`, news,
      (later ? go(later, `לשלב ${later}`) : '') + sheet + home + (all ? '<a class="btn quiet" href="certificate.html">התעודה שלי</a>' : ''), `<p class="cue">אומרים בקול:</p><blockquote>${OATH.close}</blockquote>`);
  }
  brief();
}
