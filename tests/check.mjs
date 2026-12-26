// node tests/check.mjs — מוודא שכל תשובה בדפים ובשיעורים נכונה חשבונית
import topics from '../topics/index.js'; import { checks } from '../assets/lib/paper.js';
let bad = 0, n = 0; const fail = m => { bad++; console.error('✗', m); }; const js = s => s.replace(/,(?=\d{3})/g, '').replace(/×/g, '*').replace(/ : /g, ' / ').replace(/−/g, '-');
const holds = s => { n++; if (!/^[\d\s+\-*/.<>=]+$/.test(s)) return fail('לא מובן: ' + s); if (!Function(`return ${s.replace(/ = /g, ' === ')}`)()) fail(s); };
const ids = new Set();
for (const t of topics) {
  if (ids.has(t.id)) fail('id כפול: ' + t.id); ids.add(t.id); if (!t.op) fail('חסר op: ' + t.id); for (const p of t.sheet()) if (p.join('').includes('undefined')) fail('undefined בדף ' + t.id);
  const all = [...t.steps, ...Array.from({ length: 200 }, () => t.more())];
  for (const s of all) {
    if (s.ask) { if (s.traps?.[s.answer]) fail('מלכודת על תשובה נכונה: ' + s.ask); for (const [, x] of s.ask.matchAll(/\{\{(.+?)\}\}/g)) if (x.includes('_') && x.includes('=')) holds(js(x.replace('_', s.answer))); const c = s.ask.match(/כמה זה \{\{([^_=]+?)\}\}/); if (c) holds(js(`${c[1]} = ${s.answer}`)); }
    if (s.pick && !(s.answer in s.options)) fail('אין אפשרות נכונה: ' + s.pick);
    for (const x of [s.why, s.hint]) for (const [, m] of (x || '').matchAll(/\{\{([^_]+? = [^_]+?)\}\}/g)) holds(js(m));
  }
}
for (const [s, a] of checks) holds(js(a === true ? s : s.replace('_', a)));
console.log(`${topics.length} נושאים, ${n} בדיקות, ${bad} שגיאות`); process.exit(bad ? 1 : 0);
