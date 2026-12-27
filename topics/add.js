import * as D from '../assets/lib/draw.js'; import * as W from '../assets/lib/widgets.js'; import { ex, rem, col, pics } from '../assets/lib/paper.js';
const v = (a, b, bad) => `<div class="vert" style="--n:3;width:fit-content"><span></span>${a.map(x => `<span>${x}</span>`).join('')}<span>+</span>${b.map(x => `<span>${x}</span>`).join('')}<span class="r"></span><span class="r"></span><span class="r"></span><span class="r"></span></div>`;
export const vert = v;
import levels from './levels/add.js';
export default {
  levels,
  id: 'add', title: 'חיבור במאונך', op: 'מבצע המגדל', blurb: 'מסדרים עמודות ומעבירים עשרת', cover: () => v([1, 4, 6], ['', 8, 6]),
  steps: [
    { say: 'במאונך כותבים אחדות מתחת לאחדות, עשרות מתחת לעשרות.\nמתחילים תמיד מהאחדות, בצד ימין.', show: `<div class="cards" style="align-items:center">${v([1, 4, 6], ['', 8, 6])}${D.blocks(1, 4, 6, 6)}${D.blocks(0, 8, 6, 6)}</div>` },
    { pick: 'איך מסדרים נכון את {{187 + 45}}?', options: ['ה-4 של 45 מתחת ל-1', 'ה-4 של 45 מתחת ל-8', 'ה-4 של 45 מתחת ל-7'], answer: 1, show: '<p class="big">187 + 45</p>', hint: 'ב-45 הספרה 4 היא עשרות. איפה העשרות של 187?', traps: { 0: 'אז 45 הופך ל-450! ה-4 היא עשרות, וצריכה לשבת מתחת לעשרות.' }, why: 'עשרות מתחת לעשרות: 4 מתחת ל-8, ו-5 מתחת ל-7.' },
    { do: 'קודם תרגיל קל, בלי העברה.', use: W.column({ a: 573, b: 215 }) },
    { do: 'עכשיו עם העברה: כשיש 10 או יותר, עשרת אחת עוברת שמאלה.', use: W.column({ a: 187, b: 45 }) },
    { ask: 'בעשרות יוצא {{8 + 5 = 13}}.\nאיזו ספרה כותבים מתחת לעשרות?', answer: 3, hint: '13 עשרות הן מאה אחת ועוד כמה עשרות?', traps: { 13: 'בעמודה אחת יש מקום רק לספרה אחת. 10 עשרות עוברות למאות.', 1: 'ה-1 הוא מה שמעבירים למאות. מה נשאר בעשרות?' }, why: 'כותבים 3, ומעבירים 1 למאות.' },
    { do: 'תרגיל אחרון. אתה כבר יודע את הדרך.', use: W.column({ a: 268, b: 357 }) },
  ],
  more: () => { const r = () => 120 + (Math.random() * 330 | 0), a = r(), b = r(); return { do: `פתור: {{${a} + ${b}}}`, use: W.column({ a, b }) }; },
  sheet: () => [[
    rem('1. אחדות מתחת לאחדות.   2. מתחילים מצד ימין.   3. יצא 10 או יותר? מעבירים 1 לריבוע הקטן בעמודה הבאה.'),
    ex('חימום: בלי העברה.', pics([col(342, 215), col(523, 164), col(605, 82)])),
    ex('עם העברה מהאחדות לעשרות.', pics([col(147, 36), col(258, 324), col(409, 65)])),
    ex('עם שתי העברות.', pics([col(187, 45), col(276, 158), col(365, 479)])),
  ], [
    ex('עכשיו אתה מסדר את המספרים בטור. אחדות מתחת לאחדות!', `<div class="cl pic" style="--c:3">${[[456, 37], [68, 215], [304, 429]].map(([a, b]) => `<div><p class="eq"><bdi dir="ltr" class="m">${a} + ${b}</bdi></p><div class="sqs" style="width:4.2cm;height:4.2cm"></div><p class="ans">${a + b}</p></div>`).join('')}</div>`),
    ex('מצא את הטעות. מישהו פתר כך: {{45 + 187 = 637}}. מה הוא עשה לא נכון? פתור נכון.', `<div class="cl pic" style="--c:2"><div><bdi dir="ltr"><div class="col fix"><span></span><b>1</b><b>8</b><b>7</b><span>+</span><b>4</b><b>5</b><b> </b><span class="z"></span><b class="z">6</b><b class="z">3</b><b class="z">7</b></div></bdi></div><div>${col(187, 45)}<p class="ans">הוא כתב את 45 מתחת למאות ולעשרות.</p></div></div>`),
    ex('בכיתה ג1 אספו 148 בקבוקים, ובכיתה ג2 אספו 176. כמה בקבוקים אספו ביחד?', col(148, 176)),
  ]],
};
