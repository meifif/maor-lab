// התקדמות נשמרת רק בדפדפן של הטאבלט
const K = 'maor-lab'; let mem = {};
export const read = () => { try { return JSON.parse(localStorage.getItem(K)) || mem; } catch { return mem; } };
export const markDone = id => { mem = { ...read(), [id]: new Date().toISOString().slice(0, 10) }; try { localStorage.setItem(K, JSON.stringify(mem)); } catch { /* בלי שמירה */ } };
// שלבים נשמרים כ-"id.1" עד "id.5". מדליה (id) מתקבלת אחרי שלב 5
export const has = (d, t, l) => !!d[`${t.id}.${l}`];
export const nextLevel = (d, t) => [1, 2, 3, 4, 5].find(l => !has(d, t, l));
export const starsOf = (d, t) => d[t.id] ? 5 : [1, 2, 3, 4, 5].filter(l => has(d, t, l)).length;
export const total = (d, topics) => topics.reduce((s, t) => s + starsOf(d, t), 0);
export const count = topics => { const d = read(); return topics.filter(t => d[t.id]).length; };
