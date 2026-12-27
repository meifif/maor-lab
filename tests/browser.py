"""עובר את כל 5 השלבים בכל נושא בדפדפן, ובודק שכל דף עבודה נכנס לעמוד A4.
הרצה: npm start בחלון אחד, ואז python3 tests/browser.py (צריך playwright)"""
import re, sys
from playwright.sync_api import sync_playwright
U = sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:8000/'
VIEWS = [(1180, 760), (800, 1230), (390, 780)]
DRILL = r"""async wrong => { // עונה על שאלת אימון אחת. wrong: קודם טועה
 const q = x => [...document.querySelectorAll(x)], s = document.getElementById('app').step, next = () => q('.nav button')[1]; if (!next()) return 'end';
 const type = n => { for (const c of String(n)) q('.pad button').find(b => b.textContent === c).click(); q('.pad .ok')[0].click(); };
 if (s.ask) { if (wrong) type(s.answer + 1), type(s.answer + 2); type(s.answer); } else if (s.pick) { if (wrong) q('.opts button')[s.answer ? 0 : 1].click(); q('.opts button')[s.answer].click(); }
 else if (s.use) { if (wrong) for (let i = 0; i < 3; i++) { const l = q('.ctl>.btn').find(b => /לפרוט/.test(b.textContent) && !b.hidden); if (l) l.click(); type(77); } for (let k = 0; k < 9 && next().disabled; k++) { const l = q('.ctl>.btn').find(b => /לפרוט/.test(b.textContent) && !b.hidden); if (l) l.click(); type(eval(q('.ctl .say .m')[0].textContent.replace('−', '-'))); } }
 if (next().disabled) return 'לא נפתר: ' + (s.ask || s.pick || s.do); const wide = document.documentElement.scrollWidth > innerWidth ? 'רחב: ' + (s.ask || s.pick || s.do) : ''; next().click(); return wide;
}"""
SOLVE = r"""async ([id, i]) => {
 const t = (await import(new URL('topics/index.js', document.baseURI))).default.find(x => x.id === id), s = t.steps[i], q = x => [...document.querySelectorAll(x)], tap = b => b.click();
 const by = r => q('.stage button,.ctl button').find(b => r.test(b.textContent) && !b.disabled && !b.hidden), type = n => { for (const c of String(n)) tap(q('.pad button').find(b => b.textContent === c)); tap(q('.pad .ok')[0]); };
 const next = () => q('.nav button')[1], done = () => !next().disabled, wait = ms => new Promise(r => setTimeout(r, ms));
 if (s.ask) { type(s.answer + 1); if (done()) return 'טעות התקבלה'; type(s.answer); }
 if (s.pick) { const w = s.answer ? 0 : 1; tap(q('.opts button')[w]); if (done()) return 'טעות התקבלה'; tap(q('.opts button')[s.answer]); }
 for (let k = 0; k < 90 && !done(); k++) {
  if (q('.cols').length) { const b = by(/להחליף/); if (b) tap(b); else { const g = s.do.match(/\d+/)[0]; q('.cols>div').forEach((c, j) => { for (let n = 0; n < +g[j]; n++) tap([...q('.cols>div')[j].querySelectorAll('button')].at(-1)); }); } }
  else if (q('.vert').length) { const b = by(/לפרוט/); if (b && !b.hidden) tap(b); else { const e = q('.ctl .say .m')[0].textContent.replace('−', '-'); type(eval(e)); } }
  else if (q('.exp').length) q('.exp button').forEach(tap);
  else if (q('.grid10').length) tap(q('.grid10 button').find(b => +b.textContent % 8 === 0 && !b.classList.contains('hit')));
  else if (q('.digs').length) tap(q('.digs button')[k]);
  else if (q('.slot').length) { const p = [[0,1,2],[0,2,1],[2,0,1],[2,1,0],[1,0,2],[1,2,0]][k % 6]; for (const c of p) { tap(q('.ctl .card')[c]); } await wait(400); }
  else if (by(/^צלח/) || q('.sq').length) { const v = q('.stage .mid')[0].innerHTML.match(/(\d) × (\d)/); tap(q('.sq')[+v[1] < 4 ? 1 : 3]); }
  else if (by(/^\+100/) && by(/^\+1$/)) { const r = 329 - +q('.stage .big')[0].textContent.split('= ')[1]; tap(by(r >= 100 ? /^\+100/ : r >= 10 ? /^\+10$/ : /^\+1$/)); }
  else if (by(/^[+−]/)) { const v = +q('.stage .big')[0].textContent, g = +s.do.match(/(?:אל \[\[|עד )(\d+)/)[1]; tap(by(g > v ? /^\+/ : v - g >= 2 && by(/^−2/) ? /^−2/ : /^−/)); }
  else if (by(/לפתוח/)) tap(by(/לפתוח/)); else if (by(/עובר/)) tap(by(/^1 עובר שמאלה|^100 עובר ימינה/)); else if (by(/החיתוך/)) tap(by(/ימינה/)); else if (by(/להזיז/)) tap(by(/שמאלה/)); else if (by(/^עוד/)) tap(by(/^עוד/)); else return 'אין פותר לצעד';
 }
 const wide = document.documentElement.scrollWidth > innerWidth; if (!done()) return 'לא נפתר'; tap(next()); return wide ? 'רחב מהמסך' : '';
}"""
bad = 0
with sync_playwright() as p:
    b = p.chromium.launch()
    for w, h in VIEWS:
        pg = b.new_page(viewport={'width': w, 'height': h}); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.goto(U); ids = pg.evaluate("import('./topics/index.js').then(m => m.default.map(t => [t.id, t.steps.length]))")
        for id, n in ids:
            for l in (1, 2, 3, 4):
                for wrong in ((True, False) if w == 1180 else (False,)):
                    pg.goto(f'{U}lesson.html?t={id}&l={l}'); pg.click('.go'); k = 0
                    while pg.locator('.nav button').count() and k < 25:
                        r = pg.evaluate(DRILL, wrong); k += 1
                        if r and r != 'end': bad += 1; print(w, id, l, r)
                        if r and r.startswith('לא'): break
                    title = pg.locator('.hall h2').text_content(timeout=2000) if pg.locator('.hall h2').count() else '?'
                    if ('הושלם' in title) == wrong: bad += 1; print(w, id, l, 'סיום לא צפוי', wrong, title)
            pg.goto(f'{U}lesson.html?t={id}&l=5'); pg.click('.go')
            for i in range(n):
                r = pg.evaluate(SOLVE, [id, i])
                if r: bad += 1; print(w, id, i, r)
                if r and r != 'רחב מהמסך': break
        pg.goto(U); done = pg.locator('.win.lit').count(); print(f'{w}x{h}: {done}/{len(ids)} שיעורים הושלמו', errs or ''); bad += len(errs) + (done != len(ids))
    pg = b.new_page()
    for id, _ in ids:
        for x in ['&l=all&s=%d%s' % (s, a) for s in (1, 2, 3, 4) for a in ('', '&answers')] + ['&l=5&p=2']:
            pg.goto(f'{U}sheet.html?t={id}{x}'); pg.wait_for_selector('.page')
            for i, y, z in pg.evaluate("[...document.querySelectorAll('.page')].map((p, i) => [i + 1, p.scrollHeight - p.clientHeight, p.scrollWidth - p.clientWidth])"):
                if y > 0 or z > 0: bad += 1; print('דף גולש', id, x, i, y, z)
    b.close()
print('תקין' if not bad else f'{bad} בעיות'); sys.exit(bool(bad))
