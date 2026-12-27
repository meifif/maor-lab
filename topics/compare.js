import * as D from '../assets/lib/draw.js'; import * as W from '../assets/lib/widgets.js'; import { ex, rem, B, circle, checks } from '../assets/lib/paper.js';
const cmp = l => `<div class="cl" style="--c:2">${l.map(([a, b]) => `<p class="eq"><bdi dir="ltr" class="m">${a} ${B(a > b ? '&gt;' : '&lt;', 2.4)} ${b}</bdi></p>`).join('')}</div>`;
import levels from './levels/compare.js';
export default {
  levels,
  id: 'compare', title: 'משווים ובונים מספרים', op: 'מבצע מי הגדול', blurb: 'מי גדול יותר, ומה אפשר לבנות מספרות', cover: () => '<div class="cards"><span class="card">7</span><span class="card">0</span><span class="card">5</span></div>',
  steps: [
    { say: 'כשמשווים מספרים מתחילים מצד **שמאל**, מהספרה ששווה הכי הרבה.\nהסימן נפתח תמיד אל המספר הגדול.', show: '<p class="big"><span class="dk">3</span>,<span class="dh">8</span>57 &gt; <span class="dk">3</span>,<span class="dh">4</span>28</p><p class="cap">האלפים שווים. במאות: 8 גדול מ-4. גמרנו!</p>' },
    { do: 'לחץ על הספרה הראשונה, משמאל, שמכריעה מי גדול יותר.', use: W.firstDiff({ a: 3357, b: 3418 }) },
    { pick: 'אז מה נכון?', options: ['{{3357 > 3418}}', '{{3357 < 3418}}', '{{3357 = 3418}}'], answer: 1, hint: 'במאות יש 3 מול 4. לאיזה צד הסימן צריך להיפתח?', why: '3 מאות פחות מ-4 מאות. הסימן נפתח אל 3418.' },
    { do: 'אילו ספרות מתאימות כאן? נסה, ומצא את כולן.', use: W.fits({ show: d => `3${d}57 &gt; 3418`, test: d => 3057 + d * 100 > 3418 }) },
    { do: 'בנה 4 מספרים תלת-ספרתיים שונים מהספרות 7, 0, 5.', use: W.cards({ digits: [7, 0, 5], need: 4 }) },
    { pick: 'מספר **זוגי** נגמר ב-0, 2, 4, 6 או 8.\nאיזה מספר זוגי?', options: ['{{897}}', '{{879}}', '{{798}}'], answer: 2, hint: 'מסתכלים רק על ספרת האחדות.', why: 'ספרת האחדות היא 8, אז 798 זוגי.' },
    { do: 'בנה מהספרות 8, 9, 7 מספר **זוגי** שקטן מ-897.', use: W.cards({ digits: [8, 9, 7], need: 1, test: n => n % 2 === 0 && n < 897, hint: n => n % 2 ? `${n} לא זוגי. איזו ספרה צריכה להיות באחדות?` : `${n} זוגי, אבל הוא גדול מ-897.` }) },
  ],
  more: () => { const a = 200 + Math.random() * 700 | 0, b = a + (Math.random() < .5 ? -1 : 1) * (10 + Math.random() * 90 | 0); return { pick: 'איזה סימן נכון?', show: `<p class="big">${a} ? ${b}</p>`, row: true, options: [`{{${a} < ${b}}}`, `{{${a} > ${b}}}`], answer: a > b ? 1 : 0, hint: 'השווה קודם מאות. אם הן שוות, עבור לעשרות.' }; },
  sheet: () => [[
    rem('משווים משמאל לימין. בספרה הראשונה ששונה מכריעים.\nהסימן נפתח אל המספר הגדול: {{857 > 428}}'),
    ex('כתוב {{>}} או {{<}}.', cmp([[345, 354], [612, 599], [708, 780], [3357, 3418], [2905, 2095], [1450, 1405]])),
    ex('השלם ספרה מתאימה. מצא שתי אפשרויות לכל שורה.', ['4_7 > 452', '6_3 < 640', '2,_15 > 2,615'].map((s, i) => { const l = [[5, 6, 7, 8, 9], [0, 1, 2, 3], [7, 8, 9]][i]; for (const d of l) checks.push([s.replaceAll(',', '').replace('_', d), true]); return `<p class="eq two"><bdi dir="ltr" class="m">${s.replace('<', '&lt;').replace('_', B(l[0], 1.6))}</bdi><bdi dir="ltr" class="m">${s.replace('<', '&lt;').replace('_', B(l[1], 1.6))}</bdi><span class="ans">מתאימות: ${l.join(', ')}</span></p>`; }).join('')),
    ex('הקף את המספרים הזוגיים.', circle(['{{34}}', '{{507}}', '{{690}}', '{{871}}', '{{112}}', '{{225}}', '{{798}}'], [0, 2, 4, 6])),
    ex('בנה 4 מספרים תלת-ספרתיים מהספרות 3, 0, 8. (לא מתחילים ב-0!)', `<p class="eq"><bdi dir="ltr">${[308, 380, 803, 830].map(x => B(x, 5)).join(' &nbsp; ')}</bdi></p><p>הגדול ביותר: ${B(830)} &nbsp; הקטן ביותר: ${B(308)}</p>`),
    ex('בנה מהספרות 6, 5, 9 מספר **זוגי** שקטן מ-900.', `<p>${B(596, 5)}</p>`),
  ]],
};
