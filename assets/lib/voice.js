// הקראה בעברית בלבד. הקולות נטענים באיחור, ולכן מחכים להם. בלי קול עברי לא מקריאים, כי הדפדפן היה מדבר באנגלית
import { btn, speakable } from './text.js';
const S = globalThis.speechSynthesis;
const hebrew = () => { const l = S.getVoices().filter(v => /^(he|iw)([-_]|$)/i.test(v.lang)); return l.find(v => /enhanced|premium|natural|google/i.test(v.name)) || l[0]; };
const ready = !S ? null : new Promise(done => { if (S.getVoices().length) return done(); S.addEventListener('voiceschanged', () => done(), { once: true }); setTimeout(done, 2500); });
export const hush = () => S?.cancel();
// מחזיר את שם הקול, או null אם אין קול עברי. רשימה ריקה לגמרי: מנסים לפי שפה בלבד
export async function speak(text) {
  if (!S) return null; if (!S.getVoices().length) await ready; const v = hebrew(); if (!v && S.getVoices().length) return null;
  S.cancel(); const u = new SpeechSynthesisUtterance(speakable(text)); u.lang = v?.lang.replace('_', '-') || 'he-IL'; if (v) u.voice = v; u.rate = .9; S.speak(u); return v?.name || 'he-IL';
}
export const ear = text => { if (!S) return ''; const b = btn('<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9zM16.5 8.5a5 5 0 0 1 0 7M19 6a9 9 0 0 1 0 12"/></svg>', async () => { if (await speak(text)) return; if (!b.nextElementSibling?.classList.contains('novoice')) b.insertAdjacentHTML('afterend', '<span class="novoice">אין עדיין קול בעברית בדפדפן הזה. <a href="parents.html#voice">איך מוסיפים?</a></span>'); }, 'ear'); b.setAttribute('aria-label', 'להקריא לי'); return b; };
