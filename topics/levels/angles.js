import { angle } from '../../assets/lib/draw.js'; import { side } from '../../assets/lib/quiz.js';
const A = (o, corner) => angle({ size: 165, len: 80, ...o, corner }), N = ['חדה', 'ישרה', 'קהה'];
const pair = (a, b, c) => side(A({ deg: a, name: 'א' }, c), A({ deg: b, name: 'ב' }, c));
const kind = (r, i, set) => { const k = r.of(set), deg = [r.int(25, 60), 90, r.int(120, 155)][k], rot = i < 2 ? 0 : r.of([0, 45, 90, 180, 200, 270]); return { k, pic: A({ deg, rot }), help: A({ deg, rot }, true) }; };
export default [
  { goal: 'מחפשים פינה ישרה', teach: [{ say: 'זווית **ישרה** היא כמו פינה של דף.\nשים פינה של דף עליה: היא מתאימה בדיוק!', show: side(A({ deg: 90 }), A({ deg: 90 }, true)) }],
    gen(r, i) { const { k, pic, help } = kind(r, i, [0, 1, 1, 2]); return { text: 'האם זאת זווית ישרה?', opts: ['כן', 'לא'], a: k === 1 ? 0 : 1, row: true, pic, help, hint: 'הפינה הצהובה היא פינה של דף. האם היא מתאימה בדיוק?', why: k === 1 ? 'כן. היא בדיוק כמו פינה של דף.' : `לא. היא ${k ? 'פתוחה יותר' : 'סגורה יותר'} מפינה של דף.` }; } },
  { goal: 'חדה או ישרה', teach: [{ say: 'זווית **חדה** סגורה יותר מפינה של דף.\nכמו פרוסת פיצה.', show: side(A({ deg: 40 }), A({ deg: 40 }, true)) }],
    gen(r, i) { const { k, pic, help } = kind(r, i, [0, 1]); return { text: 'איזו זווית זאת?', opts: N.slice(0, 2), a: k, row: true, pic, help, hint: 'הפינה הצהובה יוצאת החוצה מהזווית? אז היא חדה.' }; } },
  { goal: 'חדה, ישרה וקהה', teach: [{ say: 'זווית **קהה** פתוחה יותר מפינה של דף.\nהפינה נשארת בתוכה.', show: side(A({ deg: 135 }), A({ deg: 135 }, true)) }],
    gen(r, i) { const { k, pic, help } = kind(r, i, i < 2 ? [2, 1] : [0, 1, 2]); return { text: 'איזו זווית זאת?', opts: N, a: k, row: true, pic, help, hint: 'מתאימה לפינה: ישרה. סגורה יותר: חדה. פתוחה יותר: קהה.' }; } },
  { goal: 'מי פתוחה יותר', cols: 1, n: [1, 2], teach: [{ say: 'זווית **גדולה יותר** היא זווית **פתוחה יותר**.\nכאן ב פתוחה יותר, אז ב גדולה יותר.', show: pair(40, 110) }],
    gen(r, i) { const a = r.of([35, 50, 90]), same = i === 3, b = same ? a : a + r.of([45, 55]), sw = r.f() < .5, [x, y] = sw ? [b, a] : [a, b]; return { text: 'איזו זווית גדולה יותר?', opts: ['א', 'ב', 'הן שוות'], a: same ? 2 : x > y ? 0 : 1, row: true, pic: pair(x, y), help: pair(x, y, true), hint: 'מי פתוחה יותר? היעזר בפינה הצהובה.' }; } },
];
