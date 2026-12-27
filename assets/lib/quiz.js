// שאלות לסולם השלבים. כל מחולל מקבל אקראיות r וקושי i (0 עד 4) ומחזיר שאלה אחת, למסך ולדף.
//   eq + a    תרגיל עם _ ותשובה          opts + a   בחירה, a הוא מקום התשובה
//   col       [a, b, op] תרגיל במאונך     text       מה שואלים
//   pic       ציור שתמיד מוצג             help       ציור שמופיע אחרי טעות, ובדף רק בתרגילים "עם עזרה"
//   hint, why, traps כמו בשיעור           calc       חישוב לבדיקה אוטומטית של שאלות מילוליות
import { poster } from './draw.js';
export const rng = seed => { let s = seed >>> 0; const f = () => { s = s + 0x6d2b79f5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; const int = (a, b) => a + Math.floor(f() * (b - a + 1)); return { int, of: l => l[int(0, l.length - 1)], f }; };
export const fill = q => q.eq && q.eq !== '_' && q.a !== undefined ? q.eq.replace('_', q.a) : '';
export const why = q => q.why || (fill(q) ? `{{${fill(q)}}}` : q.opts ? `התשובה: ${q.opts[q.a]}` : `התשובה היא {{${q.a}}}.`);

// נקודות בשורות של 10: a כחולות, b ירוקות, x מחוקות מהסוף, ghost מקומות ריקים
export const dots = (a, b = 0, { x = 0, ghost = 0 } = {}) => { const n = a + b + ghost, u = 34, cols = Math.min(n, 10), X = i => (i % 10) * u + u / 2 + (i % 10 > 4 ? 10 : 0), Y = i => (i / 10 | 0) * u + u / 2;
  return poster.svg(cols * u + 12, Math.ceil(n / 10) * u, poster.rep(n, i => { const g = i >= a + b; return `<circle cx="${X(i)}" cy="${Y(i)}" r="12" fill="${g ? 'none' : `var(--${i < a ? 't' : 'o'})`}" stroke="var(--soft)" stroke-width="${g ? 2 : 0}" ${g ? 'stroke-dasharray="4 4"' : ''}/>${i >= a + b - x && !g ? `<path d="M${X(i) - 14} ${Y(i) + 14}l28-28" stroke="var(--h)" stroke-width="4"/>` : ''}`; })); };
export const side = (...p) => `<div class="side">${p.join('')}</div>`;

// בוחר שאלות בלי חזרות
export const maker = (level, r) => { const seen = new Set(); return i => { let q, k; for (let t = 0; t < 30; t++) { q = level.gen(r, i); k = JSON.stringify([q.eq, q.col, q.text, q.opts, q.eq === '_' || !q.eq ? q.pic : 0]); if (!seen.has(k)) break; } seen.add(k); return q; }; };
