import * as D from '../assets/lib/draw.js'; import * as W from '../assets/lib/widgets.js'; import { ex, rem, pics, B, circle } from '../assets/lib/paper.js';
const N = ['חדה', 'ישרה', 'קהה'], G = ['גדולה', 'קטנה', 'שווה'];
const pair = (a, b) => `<div class="pr">${D.angle({ ...a, name: 'א', size: 112, len: 55, len2: a.len2 || 55 })}${D.angle({ ...b, name: 'ב', size: 112, len: 55, len2: b.len2 || 55 })}</div>`;
const cmp = (a, b) => ex2(pair(a, b), Math.sign(b.deg - a.deg)); const ex2 = (p, s) => p + `<p>זווית א ${circle(G, s < 0 ? 0 : s > 0 ? 1 : 2)} לזווית ב</p>`;
import levels from './levels/angles.js';
export default {
  levels,
  id: 'angles', title: 'זוויות', op: 'מבצע פינת הדף', blurb: 'חדה, ישרה וקהה, ומי גדולה יותר', cover: () => D.angle({ deg: 60, size: 220, len: 150 }),
  steps: [
    { say: 'זווית היא כמה **פתוחים** שני הקווים.\nישרה: כמו פינה של דף. חדה: פחות. קהה: יותר.', show: `<div class="cards">${[[45, 'חדה'], [90, 'ישרה'], [130, 'קהה']].map(([d, t]) => `<div>${D.angle({ deg: d, size: 200 })}<p class="cap">${t}</p></div>`).join('')}</div>` },
    { do: 'גרור את העיגול הצהוב ופתח את הזווית.\nכדי לבדוק, הנח פינה של דף.', use: W.angler({ goals: ['חדה', 'ישרה', 'קהה'] }) },
    { pick: 'האם זווית א גדולה, קטנה או שווה לזווית ב?', show: W.cornerPic({ deg: 90 }, { deg: 135, rot: 95 }), row: true, options: G, answer: 1, hint: 'הנח פינה של דף. מי נפתחת יותר מהפינה?', why: 'א בדיוק כמו פינה, וב נפתחת יותר. אז א **קטנה** מב.' },
    { pick: 'ועכשיו? ב מסובבת. סיבוב לא משנה את הפתיחה.', show: W.cornerPic({ deg: 90 }, { deg: 90, rot: 155 }), row: true, options: G, answer: 2, hint: 'הנח פינה של דף על שתיהן. מה אתה רואה?', why: 'שתיהן בדיוק כמו פינה של דף, אז הן **שוות**.' },
    { pick: 'הקווים של ב ארוכים יותר. האם א גדולה, קטנה או שווה לב?', show: W.cornerPic({ deg: 60, len: 60 }, { deg: 35, len: 150 }), row: true, options: G, answer: 0, hint: 'לא מסתכלים על אורך הקווים. רק כמה הם פתוחים.', why: 'א פתוחה יותר, למרות שהקווים שלה קצרים.' },
    { pick: 'איזו זווית זאת?', show: D.angle({ deg: 120, rot: 200, size: 260, len: 110 }), row: true, options: N, answer: 2, hint: 'דמיין פינה של דף בתוך הזווית. היא נשארת בפנים, או מכסה את הכול?', why: 'היא פתוחה יותר מפינה של דף, אז היא קהה.' },
  ],
  more: () => { const k = Math.random() * 3 | 0, deg = [30 + Math.random() * 35, 90, 115 + Math.random() * 40][k] | 0; return { pick: 'איזו זווית זאת?', show: D.angle({ deg, rot: Math.random() * 360 | 0, size: 260, len: 110 }), row: true, options: N, answer: k, hint: 'השווה לפינה של דף.' }; },
  sheet: () => [[
    rem('קח פינה של דף ובדוק: בדיוק כמו הפינה = **ישרה**. פחות = **חדה**. יותר = **קהה**.'),
    ex('כתוב מתחת לכל זווית: חדה, ישרה או קהה.', pics([[40, 10], [90, 30], [125, 0], [90, 200], [150, 20], [60, 150]].map(([deg, rot]) => D.angle({ deg, rot, size: 100, len: 48 }) + B(deg < 90 ? 'חדה' : deg > 90 ? 'קהה' : 'ישרה', 5)), 3)),
    ex('השלם קו אחד, כך שתיווצר הזווית המתאימה.', '<div class="low">' + pics(['חדה', 'קהה', 'ישרה'].map((t, i) => D.pointGrid('M30 75L75 30') + `<p>זווית ${t}</p><p class="ans">${['למשל: מהנקודה השמאלית ימינה', 'למשל: מהנקודה השמאלית למטה', 'מהנקודה השמאלית באלכסון למטה ימינה'][i]}</p>`)) + '</div>'),
    ex('בדוק עם פינה של דף והקף את המילה הנכונה.', pics([cmp({ deg: 90 }, { deg: 140, rot: 100 }), cmp({ deg: 110, rot: 35 }, { deg: 55, rot: 150 }), cmp({ deg: 90 }, { deg: 90, rot: 160 }), cmp({ deg: 40, rot: 5 }, { deg: 75, rot: 0, len2: 30 })], 2)),
  ]],
};
