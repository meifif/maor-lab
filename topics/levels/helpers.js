import { blocks as B } from '../../assets/lib/draw.js'; import { dots, side } from '../../assets/lib/quiz.js';
const know = (a, b) => `יודעים: {{${a} + ${b} = ${a + b}}}`; const T = n => B(0, n / 10 | 0, n % 10, 8);
export default [
  { goal: 'מחליפים מקום', teach: [{ say: '3 ועוד 5, או 5 ועוד 3: אותן נקודות, אותו סכום.', show: dots(3, 5) + dots(5, 3) }],
    gen(r, i) { const a = r.int(1, i < 2 ? 4 : 12), b = a + r.int(1, i < 2 ? 5 : 7); return { text: know(a, b), eq: `${b} + ${a} = _`, a: a + b, help: dots(a, b) + dots(b, a), hint: 'רק החלפנו את הסדר. הוספנו משהו?' }; } },
  { goal: 'אחד יותר', teach: [{ say: '{{4 + 3 = 7}}.\nב-{{5 + 3}} יש אחד יותר, אז הסכום הוא 8.', show: dots(4, 3) + dots(5, 3) }],
    gen(r, i) { const a = r.int(2, i < 2 ? 5 : 9), b = r.int(2, i < 2 ? 4 : 9), first = r.f() < .5; return { text: know(a, b), eq: first ? `${a + 1} + ${b} = _` : `${a} + ${b + 1} = _`, a: a + b + 1, help: first ? dots(a, b) + dots(a + 1, b) : dots(a, b) + dots(a, b + 1), hint: 'מספר אחד גדל ב-1, והשני נשאר. מה קורה לסכום?', traps: { [a + b]: 'זה הסכום הישן. עכשיו יש אחד יותר.' } }; } },
  { goal: 'אחד יותר או עשר יותר', teach: [{ say: '{{20 + 30 = 50}}.\n{{21 + 30}}: אחד יותר, 51.\n{{30 + 30}}: עשר יותר, 60.', show: side(T(21), '<p class="big">+</p>', T(30)) }],
    gen(r, i) { const a = r.int(1, 3) * 10 + (i > 2 ? r.int(1, 4) : 0), b = r.int(2, 5) * 10, d = i < 1 ? 1 : i < 2 ? 10 : r.of([1, 10]); return { text: know(a, b), eq: `${a + d} + ${b} = _`, a: a + b + d, help: side(T(a + d), '<p class="big">+</p>', T(b)), hint: `${a} גדל ל-${a + d}. בכמה הוא גדל?`, traps: { [a + b + (d === 1 ? 10 : 1)]: `${a} גדל ב-${d}, אז גם הסכום גדל ב-${d}.` } }; } },
  { goal: 'אחד עולה ואחד יורד', teach: [{ say: 'מעבירים קובייה מצד לצד.\nצד אחד גדל, צד אחד קטן, וביחד נשאר אותו דבר!', show: dots(5, 4) + '<p class="big">5 + 4 = 9</p>' + dots(6, 3) + '<p class="big">6 + 3 = 9</p>' }],
    gen(r, i) { const a = i < 2 ? r.int(3, 7) : r.int(2, 6) * 10 + 5, b = i < 2 ? r.int(3, 7) : r.of([15, 25]), up = i === 3; return { text: know(a, b), eq: up ? `${a + 1} + ${b} = _` : `${a + 1} + ${b - 1} = _`, a: a + b + (up ? 1 : 0), help: a < 10 ? dots(a, b) + dots(a + 1, up ? b : b - 1) : side(T(a + 1), '<p class="big">+</p>', T(up ? b : b - 1)), hint: 'מה קרה למספר הראשון? ומה קרה לשני?' }; } },
];
