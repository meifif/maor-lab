import { array, numline } from '../../assets/lib/draw.js';
const ln = (d, k, n = 10) => numline({ from: 0, to: d * n, step: d, jumps: Array.from({ length: k }, (_, j) => [j * d, (j + 1) * d]), dot: k * d });
const seq = (r, d, i, max) => { const s = i < 1 ? 1 : r.int(1, max), l = [s, s + 1, s + 2].map(x => x * d), a = (s + 3) * d; return { text: 'מה המספר הבא?', eq: `${l.join(', ')}, _`, a, pic: i < 2 ? ln(d, s + 2) : '', help: ln(d, s + 3), hint: `קופצים ב-${d}. {{${l[2]} + ${d}}}`, why: `{{${l[2]} + ${d} = ${a}}}` }; };
const chain = n => `<p class="mid">${n} ← ${2 * n} ← ${4 * n} ← ?</p>`.replaceAll('←', '→');
export default [
  { goal: 'כפול 2', teach: [{ say: 'כפול 2 זה פעמיים אותו מספר.\n{{2 × 6}} זה {{6 + 6}}.', show: array(2, 6) + '<p class="big">6 + 6 = 12</p>' }],
    gen(r, i) { const n = r.int(i < 2 ? 1 : 5, i < 2 ? 5 : 10); return { eq: `2 × ${n} = _`, a: 2 * n, pic: i < 2 ? array(2, n, 0, 28) : '', help: array(2, n, 0, 28), hint: `{{${n} + ${n}}}` }; } },
  { goal: 'קופצים ב-4', cols: 1, teach: [{ say: 'קופצים מ-0, כל פעם 4.\nאלה הכפולות של 4.', show: ln(4, 5) }], gen: (r, i) => seq(r, 4, i, 6) },
  { goal: 'קופצים ב-8', cols: 1, teach: [{ say: 'כפולות של 8: קופצים מ-0, כל פעם 8.\nטריק: עוד 10, ואז פחות 2.', show: ln(8, 4) }], gen: (r, i) => seq(r, 8, i, i < 3 ? 4 : 6) },
  { goal: 'כפול 8 בשלוש הכפלות', teach: [{ say: 'כפול 8 זה להכפיל ב-2 שלוש פעמים.\n{{3 × 8}}: 6, 12, 24.', show: '<p class="big">3 → 6 → 12 → 24</p>' + array(3, 8) }],
    gen(r, i) { const n = i < 3 ? r.int(1, 5) : r.int(3, 6); return { eq: `${n} × 8 = _`, a: n * 8, pic: i < 3 ? chain(n) : '', help: chain(n) + ln(8, n), hint: `להכפיל, להכפיל, להכפיל: כמה זה {{${4 * n} + ${4 * n}}}?`, traps: { [n + 8]: 'חיברת. כאן זה כפול 8.', [4 * n]: 'כמעט! צריך להכפיל עוד פעם אחת.' } }; } },
];
