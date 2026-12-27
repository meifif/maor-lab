import { blocks as B } from '../../assets/lib/draw.js'; import { dots, side } from '../../assets/lib/quiz.js'; import { vert } from '../../assets/lib/vert.js';
const b1 = a => B(0, a / 10 | 0, a % 10, 11);
export default [
  { goal: 'מורידים עד 20', teach: [{ say: 'לחסר זה להוריד.\nהיו 8, הורדנו 3, ונשארו 5.', show: dots(8, 0, { x: 3 }) + '<p class="big">8 − 3 = 5</p>' }],
    gen(r, i) { const a = i < 2 ? r.int(4, 9) : r.int(11, 16), b = i < 2 ? r.int(1, a - 1) : r.int(a - 10, 6); return { eq: `${a} − ${b} = _`, a: a - b, pic: i < 2 ? dots(a, 0, { x: b }) : '', help: dots(a, 0, { x: b }), hint: 'כמה נקודות נשארו בלי קו?', traps: { [a + b]: 'חיברת. כאן מורידים, אז נשאר פחות.' } }; } },
  { goal: 'מורידים עשרות או אחדות', teach: [{ say: 'ב-47 יש 4 מקלות ו-7 קוביות.\nמורידים 20? זה 2 מקלות. נשארו 27.', show: side(b1(47), '<p class="mid">47 − 20 = 27</p>', b1(27)) }],
    gen(r, i) { const t = r.int(3, 8), o = r.int(3, 9), y = r.int(1, t - 1), p = r.int(1, o - 1), [a, b] = [[t * 10, y * 10], [t * 10 + o, p], [t * 10 + o, y * 10], [t * 10 + o, y * 10], [t * 10 + o, y * 10 + p]][i]; return { eq: `${a} − ${b} = _`, a: a - b, help: b1(a), hint: `זה ${a}. כסה ביד ${b >= 10 ? `${b / 10 | 0} מקלות` : ''}${b >= 10 && b % 10 ? ' ו-' : ''}${b % 10 ? `${b % 10} קוביות` : ''}. מה נשאר?`, traps: b % 10 === 0 ? { [a - b / 10]: `${b} זה ${b / 10} **מקלות**, לא ${b / 10} קוביות.` } : {} }; } },
  { goal: 'במאונך, בלי פריטה', cols: 3, n: [3, 3], teach: [{ say: 'מתחילים מהאחדות, ומורידים את התחתון מהעליון.\n{{7 − 3 = 4}}, ואחר כך {{5 − 2 = 3}}.', show: vert(57, 23, '−', '34') }],
    gen(r) { const t = r.int(3, 9), o = r.int(3, 9); return { col: [t * 10 + o, r.int(1, t - 1) * 10 + r.int(1, o), '−'] }; } },
  { goal: 'במאונך, עם פריטה', cols: 3, n: [3, 3], teach: [{ say: 'ב-32 יש רק 2 קוביות. איך מורידים 5?\nלוקחים מקל אחד ופותחים אותו ל-10 קוביות.', show: side(B(0, 3, 2, 13), '<p class="big">=</p>', B(0, 2, 12, 13)) }, { say: 'עכשיו יש 2 מקלות ו-12 קוביות.\n{{12 − 5 = 7}}, ונשארו 2 מקלות פחות 1.', show: side(vert(32, 15, '−', '17'), B(0, 1, 7, 13)) }],
    gen(r) { const o = r.int(1, 5), t = r.int(4, 9); return { col: [t * 10 + o, r.int(1, t - 2) * 10 + r.int(o + 1, 9), '−'] }; } },
];
