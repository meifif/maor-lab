import { array, plates } from '../../assets/lib/draw.js';
const skip = (n, k) => Array.from({ length: n }, (_, j) => (j + 1) * k).join(', ');
const fact = (n, k, i) => ({ eq: `${n} × ${k} = _`, a: n * k, pic: i < 2 ? plates(n, k, 34) : '', help: plates(n, k, 30), hint: `${n} קבוצות של ${k}. קפוץ: ${skip(Math.min(2, n), k)}...`, traps: n * k !== n + k ? { [n + k]: 'חיברת. כאן יש כמה קבוצות **שוות**.' } : {}, why: `{{${n} × ${k} = ${n * k}}}, כי קופצים: {{${skip(n, k)}}}` });
export default [
  { goal: 'קבוצות שוות', teach: [{ say: '3 צלחות, ובכל אחת 2 עוגיות.\nסופרים בקפיצות: 2, 4, 6.', show: plates(3, 2, 56) }],
    gen(r, i) { const n = r.int(2, i < 2 ? 3 : 5), k = i < 2 ? 2 : r.of([2, 3, 5]); return { text: 'כמה עוגיות יש ביחד?', pic: plates(n, k, 34), eq: '_', a: n * k, hint: `בכל צלחת ${k}. ספור בקפיצות של ${k}.`, why: `{{${skip(n, k)}}}. ביחד ${n * k}.` }; } },
  { goal: 'מחיבור לכפל', teach: [{ say: '{{5 + 5 + 5}} זה 3 פעמים 5.\nבקיצור כותבים {{3 × 5}}. זה הכול!', show: plates(3, 5, 56) + '<p class="big">5 + 5 + 5 = 15</p><p class="big">3 × 5 = 15</p>' }],
    gen(r, i) { const n = r.int(2, 4), k = r.of([2, 3, 5, 10]), s = Array(n).fill(k).join(' + '); return i % 2 ? { ...fact(n, k, 0) } : { eq: `${s} = _`, a: n * k, pic: plates(n, k, 34), hint: `קפוץ ב-${k}: ${skip(2, k)}...` }; } },
  { goal: 'כפל ב-2, ב-5 וב-10', teach: [{ say: 'אלה הכי קלים, כי קל לקפוץ בהם.\n{{4 × 5}}: 5, 10, 15, 20.', show: plates(4, 5, 50) }],
    gen(r, i) { return fact(r.int(2, i < 2 ? 5 : 9), [2, 5, 10, 5, 2][i], i); } },
  { goal: 'כפל ב-3 וב-4', teach: [{ say: 'אפשר לצייר שורות.\n{{4 × 3}}: 4 שורות, ובכל שורה 3.', show: array(4, 3) + '<p class="big">3, 6, 9, 12</p>' }],
    gen(r, i) { const n = r.int(2, i < 3 ? 4 : 6), k = r.of([3, 4]); return { ...fact(n, k, 9), pic: i < 2 ? array(n, k, 0, 26) : '', help: array(n, k, 0, 26) }; } },
];
