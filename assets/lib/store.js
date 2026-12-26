// התקדמות נשמרת רק בדפדפן של הטאבלט
const K = 'maor-lab'; let mem = {};
export const read = () => { try { return JSON.parse(localStorage.getItem(K)) || mem; } catch { return mem; } };
export const markDone = id => { mem = { ...read(), [id]: new Date().toISOString().slice(0, 10) }; try { localStorage.setItem(K, JSON.stringify(mem)); } catch { /* בלי שמירה */ } };
export const count = topics => { const d = read(); return topics.filter(t => d[t.id]).length; };
