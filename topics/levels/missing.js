import { array, bar } from '../../assets/lib/draw.js'; import { dots } from '../../assets/lib/quiz.js';
const br = (t, k) => bar({ total: t, parts: [[k, k], [t - k, '?', '?']], w: 420 });
const plus = (k, t, o) => ({ eq: `${k} + _ = ${t}`, a: t - k, traps: { [t + k]: `חיברת. צריך למצוא כמה חסר עד ${t}.` }, ...o });
export default [
  { goal: 'משלימים ל-10', teach: [{ say: 'יש 7 נקודות. כמה חסרות עד 10?\nסופרים את המקומות הריקים: 3.', show: dots(7, 0, { ghost: 3 }) + '<p class="big">7 + 3 = 10</p>' }],
    gen(r, i) { const t = i < 3 ? 10 : r.int(6, 9), k = r.int(i < 1 ? 5 : 1, t - 1), d = dots(k, 0, { ghost: t - k }); return plus(k, t, { pic: i < 2 ? d : '', help: d, hint: 'ספור את המקומות הריקים.' }); } },
  { goal: 'משלימים בעשרות', teach: [{ say: 'השלם הוא 50. חלק אחד הוא 30.\nהחלק השני הוא 20, כי 3 עשרות ועוד 2 עשרות הן 5 עשרות.', show: br(50, 30) + '<p class="big">30 + 20 = 50</p>' }],
    gen(r, i) { const t = r.int(3, i < 2 ? 6 : 10), k = r.int(1, t - 1); return plus(k * 10, t * 10, { pic: i < 2 ? br(t * 10, k * 10) : '', help: br(t * 10, k * 10), hint: `${k} עשרות ועוד כמה עשרות הן ${t} עשרות?` }); } },
  { goal: 'שלם פחות חלק', teach: [{ say: 'רוצים את החלק החסר?\nלוקחים את השלם ומורידים את החלק שיודעים.', show: br(45, 25) + '<p class="big">45 − 25 = 20</p>' }],
    gen(r, i) { const x = r.int(1, 5) * 10, k = i < 2 ? r.int(2, 5) * 10 : r.int(1, 4) * 10 + r.int(1, 9), t = i < 2 ? k + r.int(1, 9) : k + x; return i === 3 ? { eq: `_ + ${k} = ${t}`, a: t - k, help: br(t, k), hint: `{{${t} − ${k}}}` } : i === 4 ? { eq: `${t} − _ = ${k}`, a: t - k, help: br(t, k), hint: `היו ${t}, נשארו ${k}. כמה ירדו?` } : plus(k, t, { pic: i < 2 ? br(t, k) : '', help: br(t, k), hint: `{{${t} − ${k}}}` }); } },
  { goal: 'חסר בכפל ובמאות', teach: [{ say: '{{5 × _ = 20}}: 5 כפול כמה הם 20?\nקופצים ב-5: 5, 10, 15, 20. ארבע קפיצות.', show: array(4, 5) }, { say: 'ובמאות זה אותו רעיון: שלם פחות חלק.', show: br(260, 200) + '<p class="big">260 − 200 = 60</p>' }],
    gen(r, i) { if (i % 2) { const k = r.int(1, 4) * 100, x = r.int(1, i > 2 ? 5 : 9) * (i > 2 ? 100 : 10); return plus(k, k + x, { help: br(k + x, k), hint: `{{${k + x} − ${k}}}` }); } const g = r.of([2, 5, 3, 10]), k = r.int(2, 6); return { eq: `${g} × _ = ${g * k}`, a: k, help: array(k, g, 0, 22), hint: `קפוץ ב-${g} עד ${g * k} וספור קפיצות.` }; } },
];
