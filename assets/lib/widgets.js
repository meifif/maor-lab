// כלים אינטראקטיביים. כל כלי: (הגדרות) => ({stage, ctl, say, ok}) => void
//   stage — אזור הציור, ctl — אזור הכפתורים, say(טקסט, טוב?) — הודעה, ok(טקסט) — המשימה הושלמה
import { btn, digits, el, fmt } from './text.js';
import * as D from './draw.js';
const redraw = (node, html) => { node.innerHTML = html; };
const row = (...b) => { const d = el('', 'steps'); d.append(...b); return d; };

// בונים מספר מקוביות; עשר יחידות מאותו סוג אפשר להחליף
export const builder = ({ target, start = [0, 0, 0] }) => ({ stage, ctl, say, ok }) => {
  const v = [...start], names = ['מאות', 'עשרות', 'אחדות'], val = [100, 10, 1], traded = start.some(x => x > 9);
  const num = el('', 'big'), cols = el('', 'cols'); stage.append(num, cols); let won = false;
  const draw = () => {
    const sum = v[0] * 100 + v[1] * 10 + v[2];
    num.innerHTML = v.map((n, i) => `<span class="d${'hto'[i]}">${n * val[i]}</span>`).join(' + ') + ` = ${sum}`;
    cols.innerHTML = '';
    v.forEach((n, i) => {
      const c = el(`<b>${n} ${names[i]}</b><div class="blocks">${Array(n).fill([D.flat(5), D.rod(9), D.cube(18)][i]).join('')}</div>`, 'hto'[i]);
      const pm = el('', 'pm');
      if (traded) { if (n > 9) pm.append(btn('להחליף 10', () => { v[i] -= 10; v[i - 1]++; draw(); })); }
      else for (const [s, d] of [['−', -1], ['+', 1]]) { const b = btn(s, () => { v[i] = Math.max(0, Math.min(i ? 10 : 9, v[i] + d)); draw(); }, 'sq'); b.setAttribute('aria-label', `${s === '+' ? 'להוסיף' : 'להוריד'} ${names[i]}`); pm.append(b); }
      c.append(pm); cols.append(c);
    });
    if (!won && sum === target && v.every(x => x < 10)) { won = true; ok(`בדיוק! זה [[${target}]].`); }
  };
  draw();
};

// לוחצים על ספרה ומגלים כמה היא שווה
export const expander = ({ n }) => ({ stage, ok }) => {
  const s = String(n), seen = new Set(), box = el('', 'exp'), out = el('&nbsp;', 'mid');
  [...s].forEach((c, i) => { const b = btn(c, () => { seen.add(i); b.classList.add('seen'); b.style.color = `var(--${'othk'[s.length - 1 - i]})`; out.innerHTML = [...seen].sort().map(j => `<span class="d${'othk'[s.length - 1 - j]}">${s[j] + '0'.repeat(s.length - 1 - j)}</span>`).join(' + ') + (seen.size === s.length ? ` = ${n}` : ''); if (seen.size === s.length) ok('ראית? כל ספרה שווה לפי המקום שלה.'); }, ''); box.append(b); });
  stage.append(box, out);
};

// קפיצות על ישר המספרים עד היעד
export const hopper = ({ start, target, hops, from, to, step = 10, labelStep = step }) => ({ stage, ctl, say, ok }) => {
  let v = start; const jumps = [], num = el('', 'big'), line = el(''); line.style.width = '100%'; stage.append(num, line);
  const draw = () => { num.innerHTML = digits(v); redraw(line, D.numline({ from, to, step, label: x => (x - from) % labelStep ? null : x, jumps: jumps.slice(-6), dot: v })); };
  const hop = d => { if (v + d < from || v + d > to) return say('הקפיצה הזאת יוצאת מהציור. נסה כפתור אחר.'); jumps.push([v, v + d, (d > 0 ? '+' : '−') + Math.abs(d)]); v += d; draw(); if (v === target) ok(`הגעת ל-[[${target}]]!`); else say(''); };
  ctl.append(row(...hops.map(d => btn(`<bdi dir="ltr">${d > 0 ? '+' : '−'}${Math.abs(d)}</bdi>`, () => hop(d)))), btn('להתחיל מחדש', () => { v = start; jumps.length = 0; say(''); draw(); }, 'btn quiet')); draw();
};

// פותרים במאונך עמודה אחר עמודה. מקלידים את תוצאת העמודה, והכלי רושם ומעביר
export const column = ({ a, b, op = '+' }) => ({ stage, ctl, say, ok, pad, miss }) => {
  const n = Math.max(...[a, b, op === '+' ? a + b : a - b].map(x => String(x).length)), A = String(a).padStart(n, ' ').split(''), B = String(b).padStart(n, ' ').split(''), R = Array(n).fill(''), C = Array(n).fill(''), old = Array(n).fill(false);
  const top = A.map(Number); let i = n - 1, phase = 'calc'; const nm = ['מאות', 'עשרות', 'אחדות'].slice(-n), hue = 'hto'.slice(-n);
  const box = el('', 'vert'); box.style.setProperty('--n', n); stage.append(box); const ask = el('', 'say cap'); ctl.append(ask); const p = pad(check); ctl.append(p.el);
  const lend = btn('לפרוט עשרת', () => { top[i - 1]--; top[i] += 10; old[i - 1] = old[i] = true; C[i - 1] = top[i - 1]; C[i] = top[i]; say(`עשרת אחת הפכה ל-10 אחדות. עכשיו יש ${top[i]} אחדות.`); prompt(); }); ctl.append(lend);
  function draw() {
    box.innerHTML = '<span></span>' + nm.map((x, j) => `<span class="hd d${hue[j]}">${x}</span>`).join('') + '<span></span>' + C.map(x => `<span class="c">${x}</span>`).join('') +
      '<span></span>' + A.map((x, j) => `<span class="${j === i ? 'now' : ''}">${old[j] ? `<s>${x}</s>` : x}</span>`).join('') + `<span>${op}</span>` + B.map((x, j) => `<span class="${j === i ? 'now' : ''}">${x}</span>`).join('') +
      '<span class="r"></span>' + R.map(x => `<span class="r">${x}</span>`).join('');
  }
  const bv = () => Number(B[i]) || 0, expr = () => op === '+' ? [A[i], B[i], C[i]].filter(x => x !== '' && x !== ' ').join(' + ') : `${top[i]} − ${bv()}`;
  const want = () => op === '+' ? top[i] + bv() + (Number(C[i]) || 0) : top[i] - bv();
  function prompt() {
    const need = op === '−' && top[i] < bv(); lend.hidden = !need; p.el.hidden = need; draw();
    ask.innerHTML = `<p>${need ? fmt(`${nm[i]}: יש רק {{${top[i]}}} וצריך להוריד {{${bv()}}}. מה עושים?`) : fmt(`${nm[i]}: כמה זה {{${expr()}}}?`)}</p>`;
  }
  function check(v) {
    const w = want(); if (v !== w) { miss?.(); say(`לא בדיוק. חשב שוב: {{${expr()}}}`); p.clear(); return; }
    p.clear(); R[i] = w % 10; let t = `כותבים ${w % 10} מתחת ל${nm[i]}.`;
    if (w > 9 && i) { C[i - 1] = 1; t = `{{${w}}} זה עשר ועוד ${w % 10}. כותבים ${w % 10}, ומעבירים 1 ל${nm[i - 1]}.`; }
    i--; if (i < 0) { p.el.hidden = lend.hidden = true; ask.innerHTML = ''; draw(); return ok(`{{${a} ${op} ${b} = ${op === '+' ? a + b : a - b}}}. פתרת עמודה אחרי עמודה!`); }
    say(t, true); prompt();
  }
  prompt();
};

// מעבירים קובייה מערימה לערימה: הסכום לא משתנה
export const mover = ({ a, b, goal, step = 1 }) => ({ stage, ctl, ok, say }) => {
  let x = a, y = b, won = false; const out = el('', 'big'), pic = el('', 'cards'); stage.append(pic, out);
  const pile = v => `<div style="background:var(--paper);border-radius:12px;padding:12px;min-width:200px"><p class="mid">${v}</p>${D.blocks(v / 100 | 0, (v / 10 | 0) % 10, v % 10, 7)}</div>`;
  const draw = () => { pic.innerHTML = pile(x) + pile(y); out.textContent = `${x} + ${y} = ${x + y}`; if (!won && x === goal) { won = true; ok('קובייה עברה מצד לצד, והסכום נשאר אותו דבר!'); } };
  const mv = d => { if (x + d < 0 || y - d < 0 || Math.abs(x + d - a) > 3 * step) return say('מספיק. שים לב לסכום: הוא לא זז.'); x += d; y -= d; draw(); };
  ctl.append(row(btn(`${step} עובר ימינה`, () => mv(-step)), btn(`${step} עובר שמאלה`, () => mv(step)))); draw();
};

// כמה קבוצות, כמה בכל קבוצה
export const groups = ({ n, k, unit = 'צלחות', item = 'עוגיות' }) => ({ stage, ctl, ok }) => {
  let g = 1, e = 1, won = false; const pic = el(''), out = el('', 'mid'); stage.append(pic, out);
  const draw = () => { pic.innerHTML = D.plates(g, e, 44); out.innerHTML = `${Array(g).fill(e).join(' + ')} = ${g * e}<br>${g} × ${e} = ${g * e}`; if (!won && g === n && e === k) { won = true; ok(`{{${n} × ${k}}} זה ${n} קבוצות של ${k}. ביחד {{${n * k}}}.`); } };
  const pm = (t, f) => { const d = el(`<b class="cap" style="min-width:8em">${t}</b>`, 'steps'); d.append(btn('−', () => { f(-1); draw(); }, 'sq'), btn('+', () => { f(1); draw(); }, 'sq')); return d; };
  const lim = x => Math.max(1, Math.min(8, x)); ctl.append(pm(unit, d => { g = lim(g + d); }), pm(`${item} בכל אחת`, d => { e = lim(e + d); })); draw();
};

// חותכים כפל קשה לשני כפלים קלים
export const splitter = ({ r, c, at }) => ({ stage, ctl, ok, say }) => {
  let s = 1; const pic = el(''), out = el('', 'mid'); stage.append(pic, out);
  const draw = () => { pic.innerHTML = D.array(r, c, s); out.innerHTML = `<span class="dt">${r} × ${s} = ${r * s}</span><br><span class="do">${r} × ${c - s} = ${r * (c - s)}</span><br>${r * s} + ${r * (c - s)} = ${r * c}`; };
  const mv = d => { s = Math.max(1, Math.min(c - 1, s + d)); draw(); if (s === at) ok(`{{${r} × ${at}}} זה קל, וגם {{${r} × ${c - at}}}. מחברים ומקבלים {{${r * c}}}.`); else say('עדיין אפשר למצוא חיתוך קל יותר.'); };
  ctl.append(row(btn('החיתוך ימינה', () => mv(1)), btn('החיתוך שמאלה', () => mv(-1)))); draw();
};

// לוחצים על הכפולות לפי הסדר
export const multiples = ({ n, max }) => ({ stage, say, ok }) => {
  let next = n; const g = el('', 'grid10'); stage.append(g);
  for (let i = 1; i <= max; i++) { const b = btn(i, () => { if (i === next) { b.classList.add('hit'); next += n; if (next > max) ok(`כל הכפולות של ${n} עד ${max}!`); else say(`{{${i / n} × ${n} = ${i}}}`, true); } else if (i < next && i % n === 0) return; else { b.classList.add('shake'); setTimeout(() => b.classList.remove('shake'), 350); say(next === n ? `הכפולה הראשונה היא ${n}.` : `היית ב-${next - n}. קפוץ עוד ${n}.`); } }, ''); g.append(b); }
};

// מחלקים אחד-אחד, או אורזים קבוצות
export const sharer = ({ total, groups: g }) => ({ stage, ctl, ok }) => {
  let k = 0; const pic = el(''), out = el('', 'cap'); stage.append(out, pic); const each = total / g;
  const draw = () => { pic.innerHTML = D.plates(g, k, 54); out.innerHTML = fmt(`נשארו לחלק: {{${total - g * k}}}`); };
  const b = btn('עוד אחד לכל צלחת', () => { k++; draw(); if (k === each) { b.disabled = true; ok(`הכול חולק. בכל צלחת יש ${each}, אז {{${total} : ${g} = ${each}}}.`); } }); ctl.append(b); draw();
};
export const packer = ({ total, size, unit = 'דקות', item = 'שקית', items = 'שקיות' }) => ({ stage, ctl, ok }) => {
  let k = 0; const pic = el(''), out = el('', 'cap'); pic.style.width = '100%'; stage.append(pic, out);
  const draw = () => { pic.innerHTML = D.numline({ from: 0, to: total, step: size, jumps: Array.from({ length: k }, (_, i) => [i * size, (i + 1) * size, i + 1]), dot: k * size }); out.innerHTML = fmt(`עברו {{${k * size}}} ${unit}. מספר ה${items}: {{${k}}}`); };
  const b = btn(`עוד ${item}`, () => { k++; draw(); if (k * size === total) { b.disabled = true; ok(`{{${total} : ${size} = ${k}}}. ספרנו כמה פעמים ${size} נכנס ב-${total}.`); } }); ctl.append(b); draw();
};

// ממלאים את החלק החסר עד השלם
export const filler = ({ known, total }) => ({ stage, ctl, say, ok }) => {
  let x = 0; const pic = el(''), out = el('', 'big'); pic.style.width = '100%'; stage.append(pic, out);
  const draw = () => { const left = total - known - x; pic.innerHTML = D.bar({ total, parts: [[known, known, 'h'], ...(x ? [[x, x, 'o']] : []), ...(left > 0 ? [[left, '?', '?']] : [])] }); out.textContent = `${known} + ${x} = ${known + x}`; };
  const add = d => { if (x + d < 0) return; if (known + x + d > total) return say(`זה כבר יותר מ-${total}. נסה צעד קטן יותר.`); x += d; say(''); draw(); if (known + x === total) ok(`החלק החסר הוא {{${x}}}. אפשר גם ישר: {{${total} − ${known} = ${x}}}.`); };
  ctl.append(row(...[100, 10, 1].filter(d => d <= total - known).map(d => btn(`<bdi dir="ltr">+${d}</bdi>`, () => add(d)))), btn('להתחיל מחדש', () => { x = 0; say(''); draw(); }, 'btn quiet')); draw();
};

// מרכיבים מספרים מכרטיסי ספרות
export const cards = ({ digits: ds, test, need, hint }) => ({ stage, ctl, say, ok }) => {
  let pick = []; const found = new Set(), slots = el('', 'cards'), src = el('', 'cards'), out = el('', 'mid'); stage.append(slots, out); ctl.append(src);
  const draw = () => { slots.innerHTML = ds.map((_, i) => `<span class="card slot">${pick[i] === undefined ? '' : ds[pick[i]]}</span>`).join(''); src.innerHTML = ''; ds.forEach((d, i) => { const b = btn(d, () => { pick.push(i); draw(); if (pick.length === ds.length) setTimeout(judge, 350); }, 'card'); b.disabled = pick.includes(i); src.append(b); }); out.textContent = [...found].join('   '); };
  const judge = () => { const s = pick.map(i => ds[i]).join(''); pick = []; if (s[0] === '0') say(`${s} זה בעצם רק {{${Number(s)}}}. מספר תלת-ספרתי לא מתחיל ב-0.`); else if (found.has(s)) say(`את ${s} כבר מצאת.`); else if (test && !test(Number(s))) say(hint(Number(s))); else { found.add(s); if (found.size === need) { draw(); src.innerHTML = ''; return ok(need > 1 ? 'מצאת את כולם!' : `כן! ${s} מתאים.`); } say(`מצאת ${found.size} מתוך ${need}.`, true); } draw(); };
  draw();
};

// איפה מתחילים להשוות? לוחצים על הספרה הראשונה ששונה
export const firstDiff = ({ a, b }) => ({ stage, say, ok }) => {
  const A = String(a), B = String(b), w = [...A].findIndex((c, i) => c !== B[i]); const rows = [A, B].map(() => el('', 'exp'));
  [...A].forEach((_, i) => [A, B].forEach((s, r) => rows[r].append(btn(s[i], () => { if (i === w) { rows.forEach(x => { x.children[i].classList.add('seen'); x.children[i].style.color = 'var(--h)'; }); ok(`{{${A[w]}}} מול {{${B[w]}}}. כאן מכריעים, ולא מסתכלים על מה שאחרי.`); } else say(i < w ? 'כאן הספרות שוות. המשך ימינה.' : 'יש הבדל עוד לפני זה. תתחיל מצד שמאל.'); }, '')))); stage.append(...rows);
};
// איזה ספרות מתאימות? בודקים את כל העשר
export const fits = ({ show, test }) => ({ stage, ctl, say, ok }) => {
  const good = [...Array(10).keys()].filter(test), hit = new Set(), out = el(show('_').replace('_', '<span class="gap"></span>'), 'big'), g = el('', 'digs'); stage.append(out); ctl.append(g);
  for (let d = 0; d < 10; d++) g.append(btn(d, ev => { const t = test(d); out.textContent = show(d).replace('&gt;', '>').replace('&lt;', '<'); ev.currentTarget.className = t ? 'y' : 'n'; if (t) hit.add(d); if (hit.size === good.length) ok(`מתאימות: {{${good.join(', ')}}}`); else say(t ? 'נכון! יש עוד ספרות שמתאימות?' : 'זה לא יוצא נכון. נסה אחרת.', t); }, ''));
};

// גוררים קרן ורואים איזו זווית נוצרת
export const angler = ({ goals }) => ({ stage, ctl, say, ok }) => {
  let deg = 25, k = 0, corner = false; const pic = el('', 'drag'), out = el('', 'cap'); stage.append(pic, out);
  const kind = d => d === 90 ? 'ישרה' : d < 90 ? 'חדה' : 'קהה', need = () => `המשימה: זווית ${goals[k]}`;
  const [L, C, H] = [150, 190, 210]; const draw = () => {
    const r = deg * Math.PI / 180, x = C + L * Math.cos(r), y = H - L * Math.sin(r);
    pic.innerHTML = D.poster.svg(380, 240, `${corner ? `<path d="M${C} ${H}h70v-70h-70z" fill="var(--tap)" opacity=".8"/>` : ''}<path d="M${C + L} ${H}H${C}L${x} ${y}" fill="none" stroke="var(--ink)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M${C + 34} ${H}A34 34 0 0 0 ${C + 34 * Math.cos(r)} ${H - 34 * Math.sin(r)}" fill="none" stroke="var(--k)" stroke-width="4"/><circle cx="${x}" cy="${y}" r="17" fill="var(--tap)" stroke="var(--ink)" stroke-width="3"/>`);
    out.innerHTML = `<b>הזווית עכשיו ${kind(deg)}</b><br>${k < goals.length ? need() : ''}`; };
  const at = e => { const b = pic.firstChild.getBoundingClientRect(), f = 380 / b.width; let d = Math.atan2(H - (e.clientY - b.top) * f, (e.clientX - b.left) * f - C) * 180 / Math.PI; if (d < -90) d = 170; d = Math.max(10, Math.min(170, Math.round(d))); if (Math.abs(d - 90) <= 5) d = 90; deg = d; draw(); };
  const judge = () => { if (k < goals.length && kind(deg) === goals[k]) { const g = goals[k++]; if (k === goals.length) ok('יצרת את שלושת הסוגים!'); else say(`זאת זווית ${g}! עכשיו: זווית ${goals[k]}.`, true); draw(); } };
  let on = false; pic.onpointerdown = e => { on = true; pic.setPointerCapture(e.pointerId); at(e); }; pic.onpointermove = e => on && at(e); pic.onpointerup = pic.onpointercancel = () => { if (on) { on = false; judge(); } };
  const nud = d => btn(d > 0 ? 'לפתוח' : 'לסגור', () => { deg = Math.max(10, Math.min(170, deg + d)); if (Math.abs(deg - 90) <= 5) deg = 90; draw(); judge(); }, 'btn quiet');
  ctl.append(row(nud(-10), nud(10), btn('להניח פינה של דף', () => { corner = !corner; draw(); }))); draw();
};
// משווים שתי זוויות עם פינה של דף
export const cornerPic = (a, b) => ({ stage }) => { let c = false; const pic = el('', 'cards'); stage.append(pic); const draw = () => { pic.innerHTML = [['א', a], ['ב', b]].map(([name, o]) => D.angle({ ...o, name, corner: c, size: 220 })).join(''); }; stage.append(btn('להניח פינה של דף', () => { c = !c; draw(); })); draw(); };

// מזיזים את העצם על הסרגל; האורך לא משתנה
export const slide = ({ len, a, cm = 12, kind }) => ({ stage, ctl, ok }) => {
  let x = a, won = false; const pic = el('', 'drag'), out = el('', 'cap'); pic.style.width = '100%'; stage.append(pic, out);
  const draw = () => { pic.innerHTML = D.ruler({ cm, a: x, b: x + len, kind }); pic.firstChild.style.width = '100%'; out.innerHTML = fmt(`מתחיל ב-{{${x}}} ונגמר ב-{{${x + len}}}. האורך: {{${x + len} − ${x} = ${len}}}`); if (!won && x === 0) { won = true; ok(`כשמתחילים ב-0, המספר בסוף הוא האורך: ${len} ס"מ.`); } };
  const set = v => { x = Math.max(0, Math.min(cm - len, v)); draw(); }; let s; pic.onpointerdown = e => { s = [e.clientX, x]; pic.setPointerCapture(e.pointerId); }; pic.onpointermove = e => { if (s) set(Math.round((s[1] + (e.clientX - s[0]) / (pic.clientWidth / (cm + 1))) * 2) / 2); }; pic.onpointerup = pic.onpointercancel = () => { s = null; };
  ctl.append(row(btn('להזיז ימינה', () => set(x + .5)), btn('להזיז שמאלה', () => set(x - .5)))); draw();
};
export const cmHops = ({ a, b, cm = 12, kind }) => ({ stage, ctl, ok }) => {
  let k = 0; const pic = el(''); pic.style.width = '100%'; stage.append(pic); const draw = () => { pic.innerHTML = D.ruler({ cm, a, b, kind, hops: k }); pic.firstChild.style.width = '100%'; };
  const t = btn('עוד סנטימטר', () => { k++; draw(); if (k === b - a) { t.disabled = true; ok(`${k} קפיצות, אז האורך ${k} ס"מ. זה גם {{${b} − ${a} = ${k}}}.`); } }); ctl.append(t); draw();
};
