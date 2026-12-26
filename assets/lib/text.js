// תחביר קצר לטקסטים: {{3 + 4 = _}} תרגיל משמאל לימין, [[427]] מספר צבוע לפי ערך המקום, **מודגש**
const P = ['o', 't', 'h', 'k'];
export const digits = n => { const s = String(n); return [...s].map((c, i) => `<span class="d${P[s.length - 1 - i]}">${c}</span>`).join(''); };
export const math = s => `<bdi class="m" dir="ltr">${s.replace(/</g, '&lt;').replace(/_/g, '<span class="gap"></span>')}</bdi>`;
export const fmt = s => s.replace(/\[\[(\d+)\]\]/g, (_, n) => `<bdi class="m" dir="ltr">${digits(n)}</bdi>`)
  .replace(/\{\{(.+?)\}\}/g, (_, x) => math(x)).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
export const el = (html, cls) => { const d = document.createElement('div'); if (cls) d.className = cls; d.innerHTML = html; return d; };
export const btn = (label, fn, cls = 'btn') => { const b = document.createElement('button'); b.className = cls; b.type = 'button'; b.innerHTML = label; b.onclick = fn; return b; };
export const speakable = s => s.replace(/\[\[|\]\]|\{\{|\}\}|\*\*/g, '').replace(/_/g, ' כמה ').replace(/×/g, ' כפול ').replace(/(\d) : /g, '$1 לחלק ל ')
  .replace(/−/g, ' פחות ').replace(/\+/g, ' ועוד ').replace(/=/g, ' שווה ').replace(/ > /g, ' גדול מ ').replace(/ < /g, ' קטן מ ');
