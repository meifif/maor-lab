import { array, numline, plates } from '../../assets/lib/draw.js'; import { dots } from '../../assets/lib/quiz.js';
const traps = (n, g) => ({ [n + g]: 'חיברת. כשמחלקים, כל אחד מקבל **פחות** ממה שהיה.', [n - g]: 'החסרת. כאן מחלקים שווה בשווה.' }), clean = (t, a) => { delete t[a]; return t; };
export default [
  { goal: 'מחלקים שווה בשווה', cols: 1, n: [1, 2], teach: [{ say: '6 עוגיות, 2 צלחות.\nאחת לכאן, אחת לשם, עד שנגמר. בכל צלחת יש 3.', show: dots(6) + plates(2, 3, 56) }],
    gen(r, i) { const g = i < 2 ? 2 : r.of([2, 3]), k = r.int(i < 1 ? 1 : 2, i < 3 ? 3 : 5), n = g * k; return { text: `מחלקים ${n} עוגיות ל-${g} צלחות, שווה בשווה. כמה בכל צלחת?`, eq: `${n} : ${g} = _`, a: k, pic: dots(n) + plates(g, 0, 34), help: dots(n) + plates(g, k, 34), hint: 'עוגייה לכל צלחת, ושוב, עד שנגמר.', traps: clean(traps(n, g), k) }; } },
  { goal: 'לחלק ל-2, ל-5 ול-10', teach: [{ say: '{{20 : 5}}: מחלקים 20 ל-5 צלחות.\nבכל צלחת יש 4.', show: plates(5, 4, 48) + '<p class="big">20 : 5 = 4</p>' }],
    gen(r, i) { const g = [2, 5, 2, 10, 5][i], k = r.int(2, i < 2 ? 4 : 6), n = g * k; return { eq: `${n} : ${g} = _`, a: k, pic: i < 2 ? plates(g, 0, 28) : '', help: plates(g, k, 26), hint: `כמה יש בכל צלחת? {{${g} × _ = ${n}}}`, traps: clean(traps(n, g), k) }; } },
  { goal: 'כמה פעמים זה נכנס', cols: 1, n: [1, 2], teach: [{ say: 'כמה קבוצות של 3 יש ב-12?\nקופצים ב-3 עד 12, וסופרים קפיצות: 4.', show: numline({ from: 0, to: 12, step: 1, jumps: [0, 1, 2, 3].map(j => [j * 3, j * 3 + 3, j + 1]) }) }],
    gen(r, i) { const d = [2, 5, 3, 3, 4][i], k = r.int(2, i < 2 ? 4 : 5), n = d * k, L = j => numline({ from: 0, to: n, step: d > 4 ? d : 1, jumps: Array.from({ length: j }, (_, x) => [x * d, x * d + d, x + 1]) }); return { text: `כמה קבוצות של ${d} יש ב-${n}?`, eq: `${n} : ${d} = _`, a: k, pic: L(i < 2 ? 1 : 0), help: L(k), hint: `קפוץ ב-${d} מ-0 עד ${n} וספור כמה קפיצות.`, traps: clean(traps(n, d), k) }; } },
  { goal: 'הכפל עוזר לחילוק', teach: [{ say: 'יודעים ש-{{4 × 5 = 20}}?\nאז יודעים גם ש-{{20 : 4 = 5}}.', show: array(4, 5) }],
    gen(r, i) { const g = r.int(2, 5), k = r.int(2, 6), n = g * k; return i === 2 ? { eq: `${g} × _ = ${n}`, a: k, help: array(g, k, 0, 24), hint: `קפוץ ב-${g} עד ${n}.` } : { text: i < 2 ? `יודעים: {{${g} × ${k} = ${n}}}` : '', eq: `${n} : ${g} = _`, a: k, help: array(g, k, 0, 24), hint: `{{${g} × _ = ${n}}}`, traps: clean(traps(n, g), k) }; } },
];
