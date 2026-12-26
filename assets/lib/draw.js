// ציורים כמחרוזות SVG. משמשים גם את השיעורים וגם את דפי העבודה.
const svg = (w, h, body, css = '') => `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="${css}" aria-hidden="true">${body}</svg>`;
const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const cells = (c, r, u, col) => svg(c * u + 2, r * u + 2,
  `<rect x="1" y="1" width="${c * u}" height="${r * u}" fill="var(--${col}2)" stroke="var(--${col})" stroke-width="1.6"/>` +
  `<g stroke="var(--${col})" stroke-width=".7">${rep(c - 1, i => `<path d="M${1 + (i + 1) * u} 1v${r * u}"/>`)}${rep(r - 1, i => `<path d="M1 ${1 + (i + 1) * u}h${c * u}"/>`)}</g>`);
export const flat = u => cells(10, 10, u, 'h'), rod = u => cells(1, 10, u, 't'), cube = u => cells(1, 1, u, 'o');
export const blocks = (h, t, o, u = 8) => `<div class="blocks">${h ? `<div>${rep(h, () => flat(u))}</div>` : ''}${t ? `<div>${rep(t, () => rod(u))}</div>` : ''}${o ? `<div style="max-width:${u * 5 + 30}px">${rep(o, () => cube(u))}</div>` : ''}</div>`;

export function numline({ from, to, step, label = v => v, jumps = [], dot, w = 760, h = 130 }) {
  const x = v => 34 + (v - from) / (to - from) * (w - 78), y = h - 44; let b = `<path d="M12 ${y}H${w - 8}m-11-7 11 7-11 7" fill="none" stroke="var(--ink)" stroke-width="3"/>`;
  for (let v = from; v <= to + 1e-9; v += step) { const s = label(v); b += `<path d="M${x(v)} ${y - 9}v18" stroke="var(--ink)" stroke-width="2.5"/>${s === null ? '' : `<text x="${x(v)}" y="${y + 33}" font-size="19" text-anchor="middle">${s}</text>`}`; }
  for (const [a, z, t] of jumps) { const m = (x(a) + x(z)) / 2, up = Math.min(y - 26, 30 + Math.abs(x(a) - x(z)) / 3); b += `<path d="M${x(a)} ${y - 10}Q${m} ${y - 10 - up * 1.4} ${x(z)} ${y - 10}" fill="none" stroke="var(--k)" stroke-width="3"/><path d="M${x(z) - 5} ${y - 17}l5 8 5-8" fill="none" stroke="var(--k)" stroke-width="3"/>${t ? `<text x="${m}" y="${y - 16 - up * .7}" font-size="18" text-anchor="middle" style="fill:var(--k)">${t}</text>` : ''}`; }
  if (dot !== undefined) b += `<circle cx="${x(dot)}" cy="${y}" r="10" fill="var(--tap)" stroke="var(--ink)" stroke-width="3"/>`;
  return svg(w, h, b);
}

const pt = (d, r) => [r * Math.cos(d * Math.PI / 180), -r * Math.sin(d * Math.PI / 180)];
export function angle({ deg, rot = 0, len = 90, len2 = len, name = '', corner = false, size = 210 }) {
  const c = size / 2, [ax, ay] = pt(rot, len), [bx, by] = pt(rot + deg, len2), [mx, my] = pt(rot + deg / 2, Math.max(len * .52, 46));
  // ממרכזים לפי נקודות הקצה
  const xs = [0, ax, bx, mx], ys = [0, ay, by, my], ox = c - (Math.min(...xs) + Math.max(...xs)) / 2, oy = c - (Math.min(...ys) + Math.max(...ys)) / 2;
  const [p, q] = [pt(rot, 26), pt(rot + deg, 26)], [s1, s2] = [pt(rot, 62), pt(rot + 90, 62)];
  return svg(size, size, `<g transform="translate(${ox} ${oy})">` +
    (corner ? `<path d="M0 0L${s1} ${s1[0] + s2[0]} ${s1[1] + s2[1]} ${s2}z" fill="var(--tap)" opacity=".75"/>` : '') +
    `<path d="M${ax} ${ay}L0 0 ${bx} ${by}" fill="none" stroke="var(--ink)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<path d="M${p}A26 26 0 0 0 ${q}" fill="none" stroke="var(--k)" stroke-width="3"/>` +
    `<text x="${mx}" y="${my + 7}" font-size="22" text-anchor="middle">${name}</text></g>`);
}
export const pointGrid = (line) => svg(150, 150, `<rect x="2" y="2" width="146" height="146" fill="#fff" stroke="var(--ink)" stroke-width="2"/>` +
  rep(9, i => `<circle cx="${30 + (i % 3) * 45}" cy="${30 + (i / 3 | 0) * 45}" r="4" fill="var(--ink)"/>`) + (line ? `<path d="${line}" fill="none" stroke="var(--ink)" stroke-width="3"/>` : ''));

export function thing(kind, a, b, u, y) { // עצם מעל הסרגל
  const x = a * u, w = (b - a) * u;
  if (kind === 'key') return `<g fill="var(--ink)"><circle cx="${x + 24}" cy="${y}" r="18" fill="none" stroke="var(--ink)" stroke-width="12"/><path d="M${x + 44} ${y - 6}H${x + w}v28h-9v-10h-7v10h-9v-16H${x + 44}z"/></g>`;
  if (kind === 'line') return `<path d="M${x} ${y}h${w}" stroke="var(--ink)" stroke-width="5"/>`;
  return `<path d="M${x} ${y - 13}h${w - 30}l30 13-30 13H${x}z" fill="var(--tap)" stroke="var(--ink)" stroke-width="2.5" stroke-linejoin="round"/><path d="M${x + w - 11} ${y - 5}l11 5-11 5z" fill="var(--ink)"/>`;
}
export function ruler({ cm = 12, a, b, kind = 'pencil', u = 56, hops = 0, real = false, guides = true }) {
  const W = (cm + 1) * u, k = u / 2, X = v => v * u;
  let s = `<g transform="translate(${k} 0)">` + (a === undefined ? '' : thing(kind, a, b, u, 62));
  if (guides && a !== undefined) s += `<path d="M${X(a)} 32v66M${X(b)} 32v66" stroke="var(--k)" stroke-width="2" stroke-dasharray="5 5"/>`;
  for (let i = 0; i < hops; i++) s += `<path d="M${X(a + i)} 34q${u / 2} -34 ${u} 0" fill="none" stroke="var(--k)" stroke-width="3"/><text x="${X(a + i + .5)}" y="14" font-size="16" text-anchor="middle">${i + 1}</text>`;
  s += `<rect x="${-k + 2}" y="96" width="${W - 4}" height="70" fill="#fff" stroke="var(--ink)" stroke-width="2.5"/>`;
  for (let i = 0; i <= cm * 2; i++) s += `<path d="M${X(i / 2)} 96v${i % 2 ? 13 : 24}" stroke="var(--ink)" stroke-width="2"/>${i % 2 ? '' : `<text x="${X(i / 2)}" y="146" font-size="20" text-anchor="middle">${i / 2}</text>`}`;
  return svg(W, 170, s + '</g>', real ? `width:${cm + 1}cm;height:auto;max-width:none` : '');
}

export const plates = (n, k, r = 46) => `<div class="blocks" style="gap:12px">${rep(n, () => svg(r * 2, r * 2, `<circle cx="${r}" cy="${r}" r="${r - 2}" fill="var(--t2)" stroke="var(--t)" stroke-width="2.5"/>` + rep(k, i => { const c = Math.ceil(Math.sqrt(k)), rows = Math.ceil(k / c), g = r * 1.15 / Math.max(c, 2); return `<circle cx="${r + (i % c - (c - 1) / 2) * g}" cy="${r + ((i / c | 0) - (rows - 1) / 2) * g}" r="${g * .33}" fill="var(--ink)"/>`; })))}</div>`;
export const array = (r, c, split = 0, u = 34) => svg(c * u + (split ? 24 : 0), r * u, rep(r * c, i => { const x = i % c, y = i / c | 0, right = split && x >= split; return `<circle cx="${x * u + u / 2 + (right ? 24 : 0)}" cy="${y * u + u / 2}" r="${u * .36}" fill="var(--${right ? 'o' : 't'})"/>`; }));

export function bar({ total, parts, w = 640 }) { // parts: [[ערך לרוחב, כיתוב, צבע]]
  const sum = parts.reduce((s, p) => s + p[0], 0), min = 74, free = w - 8 - min * parts.length; let x = 4;
  return svg(w, 128, `<path d="M4 44V30H${w - 4}v14" fill="none" stroke="var(--ink)" stroke-width="2.5"/><rect x="${w / 2 - 74}" y="8" width="148" height="34" fill="#fff"/><text x="${w / 2}" y="34" font-size="25" text-anchor="middle">${total}</text>` +
    parts.map(([v, t, c = 't']) => { const pw = min + free * v / sum, r = `<rect x="${x}" y="56" width="${pw}" height="62" fill="${c === '?' ? '#fff' : `var(--${c}2)`}" stroke="var(--ink)" stroke-width="2.5" ${c === '?' ? 'stroke-dasharray="8 6"' : ''}/><text x="${x + pw / 2}" y="95" font-size="23" text-anchor="middle">${t}</text>`; x += pw; return r; }).join(''));
}
export const poster = { svg, rep };
