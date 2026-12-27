// העולם של אקדמיית האלופים: הינשוף, המדליות, הדרגות, הבניין והטקסים
import { btn, el } from './text.js';
export const AGENT = 'מאור';
export const OATH = { open: `אֲנִי, מָאוֹר, אַלּוּף אֲקָדֶמְיַת הָאַלּוּפִים, מוּכָן לִלְמֹד, לְהִתְאַמֵּץ וּלְהַצְלִיחַ!`, close: `אֲנִי, מָאוֹר, אַלּוּף אֲקָדֶמְיַת הָאַלּוּפִים, הִתְגַּבַּרְתִּי עַל אֶתְגַּר הַיּוֹם וְהִתְקַדַּמְתִּי בַּדֶּרֶךְ לַהַצְלָחָה!` };

// הדרגות נמדדות בחלק מהמשימות, כך שהן ממשיכות לעבוד גם כשמוסיפים נושאים
const RANKS = [[0, 'סוכן מתחיל'], [.04, 'סוכן שטח'], [.15, 'סוכן בכיר'], [.35, 'סוכן על'], [.6, 'אלוף'], [1, 'אלוף האלופים']];
export const rank = (n, total) => { const at = r => Math.ceil(r[0] * total - 1e-9); const i = RANKS.findLastIndex(r => n >= at(r)), nx = RANKS[i + 1]; return { name: RANKS[i][1], next: nx?.[1], left: nx ? at(nx) - n : 0 }; };

export const owl = (prop = '', w = 220) => `<svg class="owl" viewBox="0 0 220 230" width="${w}" aria-hidden="true">
<g class="wing-l"><path d="M52 104C18 112 8 150 22 186c14-6 34-20 42-40z" fill="#7a4f2c"/></g><g class="wing-r"><path d="M168 104c34 8 44 46 30 82-14-6-34-20-42-40z" fill="#7a4f2c"/></g>
<path d="M58 62L46 20l38 20h52l38-20-12 42c14 20 18 48 14 78-5 40-32 62-66 62s-61-22-66-62c-4-30 0-58 14-78z" fill="#9a6638"/>
<path d="M110 118c-28 0-42 20-40 44 2 22 18 34 40 34s38-12 40-34c2-24-12-44-40-44z" fill="#f0d9ae"/><path d="M88 138l6 7 6-7m10 0l6 7 6-7m-23 16l6 7 6-7m-23 14l6 7 6-7m10 0l6 7 6-7" fill="none" stroke="#9a6638" stroke-width="4" stroke-linecap="round"/>
<circle cx="82" cy="78" r="27" fill="#fff6dc"/><circle cx="138" cy="78" r="27" fill="#fff6dc"/><g class="eyes"><circle cx="86" cy="79" r="13" fill="#141b45"/><circle cx="134" cy="79" r="13" fill="#141b45"/><circle cx="90" cy="74" r="4.5" fill="#fff"/><circle cx="138" cy="74" r="4.5" fill="#fff"/></g>
<path d="M101 92h18l-9 17z" fill="#ffc933"/><path d="M46 44q64-34 128 0l-6 10q-58-24-116 0z" fill="#141b45"/><path d="M66 36q44-46 88 0-44-14-88 0z" fill="#2a3478"/><path d="M110 12l4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z" fill="#ffc933"/>
${prop === 'letter' ? '<g><rect x="66" y="176" width="88" height="52" rx="4" fill="#fbf3dc" stroke="#141b45" stroke-width="3"/><path d="M67 178l43 28 43-28" fill="none" stroke="#141b45" stroke-width="3"/><circle cx="110" cy="206" r="11" fill="#c2312b"/></g>' : ''}
<path d="M88 198v10m9-10v10m26-10v10m9-10v10" stroke="#e0a400" stroke-width="6" stroke-linecap="round"/></svg>`;

export const medal = (label, w = 150, off = false) => `<svg viewBox="0 0 100 130" width="${w}" class="medal${off ? ' off' : ''}" aria-hidden="true"><path d="M26 0h20l10 44H42zM74 0H54L44 44h14z" fill="var(--m1)"/><path d="M32 0h7l9 42h-6zM68 0h-7l-9 42h6z" fill="var(--m2)"/><circle cx="50" cy="82" r="44" fill="var(--m3)"/><circle cx="50" cy="82" r="35" fill="var(--m4)" stroke="var(--m3)" stroke-width="2"/><text x="50" y="96" text-anchor="middle" font-size="40" class="ml">${label}</text></svg>`;

export const crest = (w = 60) => `<svg viewBox="0 0 80 92" width="${w}" class="crest" aria-hidden="true"><path d="M4 8q36-14 72 0v40Q74 76 40 90 6 76 4 48z" fill="#141b45" stroke="#ffc933" stroke-width="5"/><path d="M40 17l5 11 12 1-9 8 3 12-11-7-11 7 3-12-9-8 12-1z" fill="#ffc933"/><circle cx="29" cy="62" r="9" fill="#fff6dc"/><circle cx="51" cy="62" r="9" fill="#fff6dc"/><circle cx="30" cy="62" r="4" fill="#141b45"/><circle cx="50" cy="62" r="4" fill="#141b45"/><path d="M36 69h8l-4 8z" fill="#ffc933"/></svg>`;

// בניין האקדמיה בלילה: חלון לכל משימה, וחלון נדלק עם כל מדליה
export function building(topics, stars, nextId) {
  const per = 4, rows = Math.ceil(topics.length / per), H = 190 + rows * 62, base = H - 18; let win = '';
  topics.forEach((t, i) => { const x = 132 + (i % per) * 62, y = 132 + (i / per | 0) * 62, n = stars(t), st = n === 5 ? 'lit' : t.id === nextId ? 'nxt' : ''; win += `<a href="lesson.html?t=${t.id}" aria-label="משימה ${i + 1}: ${t.title}${n === 5 ? ', הושלמה' : `, ${n} כוכבים מתוך 5`}" class="win ${st}">${n && n < 5 ? `<clipPath id="w${i}"><rect x="${x}" y="${y + 44 - n * 8.8}" width="36" height="${n * 8.8}"/></clipPath>` : ''}<path d="M${x} ${y + 44}V${y + 18}a18 18 0 0 1 36 0v26z"/>${n && n < 5 ? `<path class="part" clip-path="url(#w${i})" d="M${x} ${y + 44}V${y + 18}a18 18 0 0 1 36 0v26z"/>` : ''}<text x="${x + 18}" y="${y + 35}" text-anchor="middle" font-size="19">${i + 1}</text></a>`; });
  return `<svg class="hq" viewBox="0 0 500 ${H}" role="group" aria-label="בניין האקדמיה"><g fill="#0c1130"><path d="M20 ${base}V150L56 92l36 58V${base}zM408 ${base}V150l36-58 36 58V${base}z"/></g><g fill="#202a68"><path d="M104 ${base}V116L250 34l146 82V${base}z"/></g><path d="M104 116L250 34l146 82" fill="none" stroke="#ffc933" stroke-width="5" stroke-linejoin="round"/><path d="M56 92V62m388 30V62" stroke="#ffc933" stroke-width="3"/><path d="M56 62l26 8-26 9zm388 0l26 8-26 9z" fill="#c2312b"/><g fill="#ffc933" opacity=".85"><rect x="50" y="170" width="12" height="24" rx="6"/><rect x="438" y="170" width="12" height="24" rx="6"/></g><path d="M250 66l7 15 16 2-12 11 3 16-14-8-14 8 3-16-12-11 16-2z" fill="#ffc933"/>${win}<path d="M0 ${base}h500v18H0z" fill="#0c1130"/></svg>`;
}

export function stars(n = 36) { // חגיגה קצרה, רק אחרי הישג
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; const b = el('', 'burst'); b.setAttribute('aria-hidden', 'true');
  b.innerHTML = Array.from({ length: n }, () => `<i style="--x:${(Math.random() * 100).toFixed()}vw;--d:${(Math.random() * .7).toFixed(2)}s;--s:${(14 + Math.random() * 22).toFixed()}px;--r:${(Math.random() * 720 - 360).toFixed()}deg;color:${['#ffc933', '#fff6dc', '#ff8f6b', '#8fb4ff'][Math.random() * 4 | 0]}">★</i>`).join(''); document.body.append(b); setTimeout(() => b.remove(), 3600);
}

// הזימון: הינשוף מגיע עם מכתב חתום, פותחים את החותם ומחליטים
export function summons(onAccept, retry = false) {
  const d = document.createElement('dialog'); d.className = 'summons'; d.setAttribute('aria-label', 'זימון לאקדמיית האלופים');
  const fly = el(owl('letter', 260), 'fly'), open = btn('לפתוח את המכתב', () => { fly.remove(); open.remove(); d.append(letter); go.focus(); });
  const letter = el(`<div class="lh">${crest(70)}<b>סודי ביותר</b></div><h2>סוכן ${AGENT},</h2>${retry ? '<p>האקדמיה עשתה טעות: נתנו לך משימות קשות מדי, בלי אימון. זה לא באשמתך!</p><p>בנינו לך אימון חדש. כל משימה מתחילה בקל, ועולה לאט, שלב אחרי שלב.</p>' : '<p>אקדמיית האלופים קוראת לך שוב.</p><p>בבניין הסודי שלנו כבו האורות. בכל משימה יש 5 שלבים, וכל שלב מדליק עוד קצת אור.</p>'}<p>סוכן שמדליק את כל החלונות מקבל את הדרגה הכי גבוהה: <b>אלוף האלופים</b>.</p><p class="ask">האם אתה מוכן?</p>`, 'letter');
  const go = btn('אני מוכן!', () => { d.close(); }); letter.append(go); d.append(fly, open); document.body.append(d);
  d.addEventListener('close', () => { d.remove(); onAccept?.(); stars(); }); d.showModal();
}
