// אבני בניין לדפי עבודה. כל תשובה נכתבת פעם אחת, ומופיעה רק במצב "תשובות".
import { fmt } from './text.js';
export const checks = []; // tests/check.mjs עובר על זה ומוודא שהתשובות נכונות
export const B = (ans, w = 3.4) => `<span class="bl" style="min-width:${w}rem"><i class="ans">${ans}</i></span>`;
const ltr = s => `<bdi dir="ltr" class="m">${s}</bdi>`;
const esc = s => s.replace(/</g, '&lt;');
export const eq = (s, ans) => { checks.push([s, ans]); return `<p class="eq">${ltr(esc(s).replace('_', B(ans)))}</p>`; };
export const eqs = (list, cols = 2) => `<div class="cl" style="--c:${cols}">${list.map(x => eq(...x)).join('')}</div>`;
export const ex = (title, body) => `<section class="ex"><h3>${fmt(title)}</h3>${body}</section>`;
export const rem = (text, pic = '') => `<aside class="rem"><p>${fmt(text)}</p>${pic}</aside>`;
export const pics = (list, cols = list.length) => `<div class="cl pic" style="--c:${cols}">${list.map(x => `<div>${x}</div>`).join('')}</div>`;
export const seq = (given, blanks) => { const d = given[1] - given[0]; blanks.forEach((v, i) => checks.push([`${given.at(-1)} + ${d * (i + 1)} = _`, v])); return `<p class="eq">${ltr([...given, ...blanks.map(b => B(b, 4))].join(' ,&nbsp; '))}</p>`; };
export const lines = (n, ans = '') => `<div class="ln">${Array.from({ length: n }, (_, i) => `<i>${i ? '' : `<span class="ans">${fmt(ans)}</span>`}</i>`).join('')}</div>`;
export const squares = (rows, cols = 24) => `<div class="sqs" style="height:${rows * .7}cm;width:${cols * .7}cm"></div>`;
export const col = (a, b, op = '+') => { // תרגיל במאונך עם משבצות
  const r = op === '+' ? a + b : a - b, n = Math.max(...[a, b, r].map(x => String(x).length)), f = x => String(x).padStart(n, ' ').split(''); checks.push([`${a} ${op} ${b} = _`, r]);
  return `<div class="col" style="--n:${n}"><span></span>${'<u></u>'.repeat(n)}<span></span>${f(a).map(x => `<b>${x}</b>`).join('')}<span>${op}</span>${f(b).map(x => `<b>${x}</b>`).join('')}<span class="z"></span>${f(r).map(x => `<b class="z q"><i class="ans">${x}</i></b>`).join('')}</div>`;
};
export const story = (text, ans, { unit = '', rows = 4 } = {}) => `<div class="st"><p>${fmt(text)}</p><p class="hint">ציור ותרגיל:</p>${squares(rows)}<p>תשובה: ${B(ans, 5)} ${unit}</p></div>`;
export const circle = (opts, right) => `<span class="ci">${opts.map((o, i) => `<span class="${[].concat(right).includes(i) ? 'yes' : ''}">${fmt(o)}</span>`).join('')}</span>`;
