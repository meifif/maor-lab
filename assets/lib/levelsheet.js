// דף עבודה לשלב: דוגמה פתורה, תרגיל או שניים עם עזרה, ואז כמה לבד
import { crest } from './academy.js'; import { B, circle, col, squares } from './paper.js'; import { NAMES } from './practice.js'; import { maker, rng, why } from './quiz.js'; import { fmt } from './text.js';
const item = (q, help, work) => { const pic = help ? q.phelp || q.help || q.pic : q.ppic || q.pic, ltr = s => `<bdi dir="ltr" class="m">${s}</bdi>`;
  if (q.col) return `<div class="it">${col(...q.col)}</div>`;
  return `<div class="it">${pic ? `<div class="pp">${pic}</div>` : ''}${q.text ? `<p>${fmt(q.text).replaceAll('\n', '<br>')}</p>` : ''}${work ? squares(work) : ''}${q.opts ? circle(q.opts, q.a) : `<p class="eq">${q.eq === '_' ? `תשובה: ${B(q.a, 4)} ${q.unit || ''}` : ltr(q.eq.replace(/</g, '&lt;').replace('_', B(q.a, 3)))}</p>`}</div>`; };
export function pages(t, l, seed = 1, p = 1) {
  const L = t.levels[l - 1], head = `<header>${crest(34)}<h2>${t.title}</h2><span><b class="stamp">${t.op}</b>תאריך: _________</span></header>`, foot = '<footer><span>איך היה? &nbsp; קל &nbsp;&nbsp; בסדר &nbsp;&nbsp; קשה</span><span>חתימת הסוכן: ________ &nbsp; חתימת המפקד: ________</span></footer>';
  if (!L) return `<article class="page">${head}${(t.sheet()[p - 1] || t.sheet()[0]).join('')}${foot}</article>`;
  const make = maker(L, rng(seed * 7919 + l * 31)), [h, n] = L.n || (L.cols === 1 ? [1, 3] : [2, 4]), c = L.cols || 2, grid = (q, help) => `<div class="its" style="--c:${help && c === 2 ? Math.min(2, h) : c}">${q.map(x => item(x, help, help ? 0 : L.work)).join('')}</div>`;
  const demo = make(0), a = Array.from({ length: h }, (_, i) => make(Math.min(1, i))), b = Array.from({ length: n }, (_, i) => make(Math.min(4, 1 + i))), noHelp = a.every(q => q.col);
  return `<article class="page lvl">${head}<p class="goal">שלב ${l} מתוך 5, ${NAMES[l - 1]}: <b>${L.goal}</b></p>
<aside class="rem demo solved"><p><b>דוגמה פתורה</b>${demo.col ? '' : `<br>${fmt(why(demo))}`}</p>${item(demo, true)}</aside>
<section class="ex"><h3>${noHelp ? 'מתחילים.' : 'עם עזרה של ציור.'}</h3>${grid(a, true)}</section><section class="ex"><h3>עכשיו לבד. אפשר לצייר.</h3>${grid(b, false)}</section>${foot}</article>`;
}
