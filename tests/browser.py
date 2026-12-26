"""פותר כל שיעור מהתחלה ועד הסוף בדפדפן, ובודק שכל דף עבודה נכנס לעמוד A4.
הרצה: npm start בחלון אחד, ואז python3 tests/browser.py (צריך playwright)"""
import re, sys
from playwright.sync_api import sync_playwright
U = sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:8000/'
VIEWS = [(1180, 760), (800, 1230), (390, 780)]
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
            pg.goto(f'{U}lesson.html?t={id}'); pg.wait_for_selector('.nav button', state='attached')
            for i in range(n):
                r = pg.evaluate(SOLVE, [id, i])
                if r: bad += 1; print(w, id, i, r)
                if r and r != 'רחב מהמסך': break
        pg.goto(U); done = pg.locator('li.done').count(); print(f'{w}x{h}: {done}/{len(ids)} שיעורים הושלמו', errs or ''); bad += len(errs) + (done != len(ids))
    pg = b.new_page()
    for a in ('', '&answers'):
        pg.goto(f'{U}sheet.html?t=all{a}'); pg.wait_for_selector('.page')
        for i, t, y, x in pg.evaluate("[...document.querySelectorAll('.page')].map((p, i) => [i + 1, p.querySelector('h2').textContent, p.scrollHeight - p.clientHeight, p.scrollWidth - p.clientWidth])"):
            if y > 0 or x > 0: bad += 1; print('דף גולש', i, t, y, x)
    b.close()
print('תקין' if not bad else f'{bad} בעיות'); sys.exit(bool(bad))
