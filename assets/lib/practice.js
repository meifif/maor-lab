// אימון בשלב: אוספים 5 כוכבים. תשובה נכונה בניסיון הראשון היא כוכב. אחרי טעות מקבלים ציור, הסבר, ותרגיל קל יותר.
// כוכבים אף פעם לא נעלמים, והאימון נעצר לפני שהוא נהיה מתיש.
import { maker, rng, why } from './quiz.js'; import * as W from './widgets.js';
export const NEED = 5, MAX = 12, HARD = 3;
export const NAMES = ['חימום', 'יסודות', 'מתחזקים', 'כמעט שם', 'רמת אלופים'];
export const toStep = q => q.col ? { do: 'פתור במאונך. מתחילים מהאחדות.', use: W.column({ a: q.col[0], b: q.col[1], op: q.col[2] }), slack: 1 }
  : q.opts ? { pick: q.text, options: q.opts, answer: q.a, row: q.row, show: q.pic, help: q.help, hint: q.hint, why: why(q) }
  : { ask: [q.text, q.eq !== '_' ? `{{${q.eq}}}` : ''].filter(Boolean).join('\n'), answer: q.a, show: q.pic, help: q.help, hint: q.hint, why: why(q), traps: q.traps };
export function session(level) {
  const make = maker(level, rng(Math.random() * 2 ** 32)); let stars = 0, asked = 0, missed = 0, easy = false;
  return { get stars() { return stars; }, get asked() { return asked; }, get missed() { return missed; },
    next: () => { asked++; return toStep(make(Math.min(4, Math.max(0, stars - (easy ? 1 : 0))))); },
    result: clean => { if (clean) stars++; else missed++; easy = !clean; return stars >= NEED ? 'pass' : asked >= MAX || (missed >= HARD && stars < 2) || missed >= HARD + 2 ? 'rest' : 'more'; } };
}
