import * as D from '../assets/lib/draw.js'; import * as W from '../assets/lib/widgets.js'; import { ex, rem, col, pics, eqs } from '../assets/lib/paper.js';
import levels from './levels/subtract.js';
export default {
  levels,
  id: 'subtract', title: 'חיסור במאונך', op: 'מבצע הפריטה הסודית', blurb: 'מה עושים כשאין מספיק אחדות', cover: () => '<div class="vert" style="--n:3;width:fit-content"><span></span><span>8</span><span>2</span><span>4</span><span>−</span><span>1</span><span>1</span><span>9</span><span class="r"></span><span class="r"></span><span class="r"></span><span class="r"></span></div>',
  steps: [
    { say: 'יש לך 4 אחדות, וצריך להוריד 9. אין מספיק!\nאז פורטים עשרת אחת ל-10 אחדות.', show: `<div class="cards" style="align-items:center">${D.blocks(0, 2, 4, 12)}<p class="mid">24 = 10 + 14</p>${D.blocks(0, 1, 14, 12)}</div>` },
    { pick: 'ב-{{824 − 119}} באחדות יש {{4}} למעלה ו-{{9}} למטה.\nמותר להפוך ולעשות {{9 − 4}}?', options: ['כן, זה אותו דבר', 'לא, צריך לפרוט עשרת'], answer: 1, hint: 'אם יש לך 4 סוכריות, אפשר לתת מהן 9?', why: 'מורידים תמיד את המספר התחתון מהעליון. אם אין מספיק, פורטים.' },
    { do: 'קודם בלי פריטה.', use: W.column({ a: 786, b: 243, op: '−' }) },
    { do: 'עכשיו עם פריטה.', use: W.column({ a: 824, b: 119, op: '−' }) },
    { ask: 'פרטנו עשרת אחת מ-{{52}}.\nכמה אחדות יש עכשיו?', answer: 12, show: D.blocks(0, 4, 12, 12), hint: 'היו 2 אחדות, וקיבלנו עוד 10.', why: '{{10 + 2 = 12}}. ונשארו 4 עשרות.' },
    { do: 'כאן צריך לפרוט מאה, כי אין מספיק עשרות.', use: W.column({ a: 648, b: 275, op: '−' }) },
    { pick: 'איך בודקים אם {{824 − 119 = 705}} נכון?', options: ['{{824 + 119}}', '{{705 + 119}}', '{{705 − 119}}'], answer: 1, hint: 'אם מחזירים את מה שהורדנו, צריך לחזור למספר שהתחלנו ממנו.', why: '{{705 + 119 = 824}}. חזרנו להתחלה, אז זה נכון!' },
  ],
  more: () => { const o = Math.random() * 5 | 0, b = 100 + (Math.random() * 4 | 0) * 10 + 5 + (Math.random() * 5 | 0), a = 500 + (5 + Math.random() * 4 | 0) * 10 + o; return { do: `פתור: {{${a} − ${b}}}`, use: W.column({ a, b, op: '−' }) }; },
  sheet: () => [[
    rem('אין מספיק אחדות? פורטים עשרת: מוחקים את ספרת העשרות, כותבים אחת פחות, ומוסיפים 10 לאחדות.'),
    ex('חימום: בלי פריטה.', pics([col(586, 243, '−'), col(798, 365, '−'), col(467, 52, '−')])),
    ex('עם פריטה של עשרת.', pics([col(352, 127, '−'), col(824, 119, '−'), col(671, 238, '−')])),
    ex('עם פריטה של מאה.', pics([col(537, 264, '−'), col(819, 356, '−'), col(728, 95, '−')])),
  ], [
    ex('פתור, ואז בדוק בעזרת חיבור.', `<div class="cl pic" style="--c:2"><div>${col(583, 146, '−')}</div><div><p>בדיקה:</p>${col(437, 146)}</div></div>`),
    ex('חיבור או חיסור? שים לב לסימן!', pics([col(456, 128), col(456, 128, '−'), col(390, 145, '−')])),
    ex('באולם יש 372 כיסאות. 145 ילדים כבר ישבו. כמה כיסאות נשארו פנויים?', col(372, 145, '−')),
  ]],
};
