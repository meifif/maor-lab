// node tests/check.mjs — מוודא שכל תשובה בדפים ובשיעורים נכונה חשבונית
import topics from '../topics/index.js'; import { maker, rng, why } from '../assets/lib/quiz.js'; import { pages } from '../assets/lib/levelsheet.js'; import { checks } from '../assets/lib/paper.js';
let bad = 0, n = 0; const fail = m => { bad++; console.error('✗', m); }; const js = s => s.replace(/,(?=\d{3})/g, '').replace(/×/g, '*').replace(/ : /g, ' / ').replace(/−/g, '-');
const holds = s => { n++; if (!/^[\d\s+\-*/.<>=]+$/.test(s)) return fail('לא מובן: ' + s); if (!Function(`return ${s.replace(/ = /g, ' === ')}`)()) fail(s); };
const ids = new Set();
for (const t of topics) {
  if (ids.has(t.id)) fail('id כפול: ' + t.id); ids.add(t.id); if (!t.op) fail('חסר op: ' + t.id); for (const p of t.sheet()) if (p.join('').includes('undefined')) fail('undefined בדף ' + t.id);
  if (t.levels?.length !== 4) fail('צריך 4 שלבים לפני רמת האלופים: ' + t.id);
  t.levels.forEach((L, li) => { const at = `${t.id} שלב ${li + 1}`, r = rng(li + 5); for (let k = 0; k < 400; k++) { const q = L.gen(r, k % 5), bad = m => fail(`${at}: ${m} ${JSON.stringify([q.eq, q.a, q.col, q.opts, q.text])}`);
    if (JSON.stringify(q).match(/undefined|NaN|null/)) bad('ערך חסר');
    if (q.col) { const [a, b, op] = q.col, x = op === '+' ? a + b : a - b; n++; if (!(x > 9 && x < 100 && b > 9)) bad('טווח'); if ([1, 3].includes(li) ? false : (op === '+' ? a % 10 + b % 10 > 9 : a % 10 < b % 10)) bad('העברה לא צפויה'); if (li === 3 && (op === '+' ? a % 10 + b % 10 < 10 : a % 10 >= b % 10)) bad('חסרה העברה'); continue; }
    if (q.opts) { if (!q.opts[q.a]) bad('אין תשובה'); const m = q.opts.map(o => o.match(/^\{\{(\d+ [<>] \d+)\}\}$/)?.[1]); if (m.every(Boolean)) m.forEach((x, j) => { n++; if (Function(`return ${x}`)() !== (j === q.a)) bad('סימן'); }); if (q.calc && q.opts[q.a] !== `{{${q.calc}}}`) bad('calc'); continue; }
    if (!Number.isInteger(q.a) || q.a < 0 || q.a > 999) bad('תשובה'); if (q.traps && q.a in q.traps) bad('מלכודת');
    if (q.eq.includes('=')) holds(js(q.eq.replace('_', q.a))); else if (q.eq !== '_') { const v = q.eq.replace('_', q.a).split(', ').map(Number); n++; if (v.some((x, j) => j && x - v[j - 1] !== v[1] - v[0])) bad('סדרה'); } if (q.calc) holds(js(`${q.calc} = ${q.a}`));
    for (const [, m] of `${why(q)} ${q.text || ''}`.matchAll(/\{\{([^_,]+? = [^_,]+?)\}\}/g)) holds(js(m)); }
    for (const s of [1, 2, 3]) if (pages(t, li + 1, s).match(/undefined|NaN/)) fail('undefined בדף ' + at); });
  const all = [...t.steps, ...Array.from({ length: 200 }, () => t.more())];
  for (const s of all) {
    if (s.ask) { if (s.traps?.[s.answer]) fail('מלכודת על תשובה נכונה: ' + s.ask); for (const [, x] of s.ask.matchAll(/\{\{(.+?)\}\}/g)) if (x.includes('_') && x.includes('=')) holds(js(x.replace('_', s.answer))); const c = s.ask.match(/כמה זה \{\{([^_=]+?)\}\}/); if (c) holds(js(`${c[1]} = ${s.answer}`)); }
    if (s.pick && !(s.answer in s.options)) fail('אין אפשרות נכונה: ' + s.pick);
    for (const x of [s.why, s.hint]) for (const [, m] of (x || '').matchAll(/\{\{([^_]+? = [^_]+?)\}\}/g)) holds(js(m));
  }
}
for (const [s, a] of checks) holds(js(a === true ? s : s.replace('_', a)));
console.log(`${topics.length} נושאים, ${n} בדיקות, ${bad} שגיאות`); process.exit(bad ? 1 : 0);
