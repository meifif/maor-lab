import * as D from '../assets/lib/draw.js'; import * as W from '../assets/lib/widgets.js'; import { ex, rem, B, lines } from '../assets/lib/paper.js';
const m = (a, b, kind) => `<div class="rl">${D.ruler({ cm: 13, a, b, kind, real: true, guides: false })}<p>האורך: ${B(b - a, 3)} ס"מ</p></div>`;
const seg = n => `<div class="rl sg"><svg width="${n}cm" height="16" style="width:${n}cm;max-width:none"><path d="M1 1v14" stroke="var(--ink)" stroke-width="2"/><path d="M0 8h600" stroke="var(--ink)" stroke-width="3"/></svg><p>${B(n, 3)} ס"מ</p></div>`;
import levels from './levels/ruler.js';
export default {
  levels,
  id: 'ruler', title: 'מודדים בסרגל', op: 'מבצע המפתח', blurb: 'גם כשלא מתחילים מ-0', cover: () => D.ruler({ cm: 7, a: 1, b: 6, u: 50 }),
  steps: [
    { say: 'אורך הוא כמה סנטימטרים יש מההתחלה ועד הסוף.\nאם מתחילים ב-0, קל: המספר בסוף הוא האורך.', show: D.ruler({ cm: 10, a: 0, b: 6, hops: 6 }) },
    { do: 'העיפרון זז, אבל האורך שלו לא משתנה.\nגרור אותו עד ה-0.', use: W.slide({ len: 6, a: 3 }) },
    { do: 'המפתח מתחיל ב-2 ונגמר ב-9.\nספור כמה סנטימטרים יש ביניהם.', use: W.cmHops({ a: 2, b: 9, kind: 'key' }) },
    { ask: 'מה אורך העיפרון?', show: D.ruler({ cm: 11, a: 3, b: 8 }), answer: 5, hint: 'איפה הוא מתחיל? לא ב-0! ספור קפיצות מ-3 עד 8.', traps: { 8: '8 זה המקום שבו הוא נגמר. אבל הוא התחיל ב-3, לא ב-0.', 11: 'לא מחברים. ספור את הקפיצות מ-3 עד 8.' }, why: '{{8 − 3 = 5}} ס"מ.' },
    { ask: 'המפתח מתחיל בין 1 ל-2, ונגמר בין 8 ל-9.\nמה האורך שלו?', show: D.ruler({ cm: 11, a: 1.5, b: 8.5, kind: 'key' }), answer: 7, hint: 'דמיין שהוא זז חצי סנטימטר שמאלה: מ-1 עד 8.', traps: { 8: 'הוא לא מתחיל ב-0. ספור סנטימטרים שלמים מתחילת המפתח.', 9: 'הוא לא מתחיל ב-0. ספור סנטימטרים שלמים מתחילת המפתח.' }, why: 'מ-1 וחצי עד 8 וחצי יש 7 סנטימטרים.' },
  ],
  more: () => { const a = 1 + Math.random() * 4 | 0, n = 3 + Math.random() * 5 | 0; return { ask: 'מה האורך?', show: D.ruler({ cm: 12, a, b: a + n }), answer: n, hint: `ספור מ-${a} עד ${a + n}.`, traps: { [a + n]: `הוא לא מתחיל ב-0, הוא מתחיל ב-${a}.` }, why: `{{${a + n} − ${a} = ${n}}}.` }; },
  sheet: () => [[
    rem('לא מתחיל ב-0? סופרים סנטימטרים מההתחלה עד הסוף, או עושים: סוף פחות התחלה.'),
    ex('מה האורך?', m(0, 5) + m(2, 8) + m(4, 11, 'key') + m(2.5, 7.5)),
    ex('קח סרגל אמיתי ומדוד את הקווים.', seg(4) + seg(9) + seg(6)),
    ex('שרטט בעזרת הסרגל קו באורך 7 ס"מ.', '<div style="height:1.3cm"></div>'),
    ex('מצא בבית משהו שאורכו בערך 10 ס"מ. מה מצאת?', lines(1)),
  ]],
};
