// Tournaments to play: the coach's Tournaments page (the ICF calendar from icf_calendar, the coach's own, limits and
// notes, recommend to a student or a group, hide) and Games → Find tournaments for a student (recommended first, then
// the ones that fit their rating, others on request; Add to my tournaments fills in the form); the coach on a
// student's page; a parent sees it without Add; the calendar not set up; in Hebrew.
const { URL, t, addDays, stu, check, out, start, fillForm } = require('./lib.js');
const D = addDays;
const ev = (id, name, dates, extra) => Object.assign({ id, name, url: 'https://www.chess.org.il/Tournaments/TournamentPage.aspx?Id=' + id.slice(1), dates, start: dates[0], end: dates[dates.length - 1],
  rounds: {}, club: 'מועדון הפועל', clubUrl: '', sections: [], info: '', time: '', kind: '', ranges: [], open: false, age: 0, women: false, checked: t }, extra);
const list = [
  ev('t100', 'שישי מהיר פ"ת', [D(t, 3), D(t, 10), D(t, 17)], { kind: 'rapid', time: '12:30', rounds: { [D(t, 3)]: '1 - 4', [D(t, 10)]: '5 - 8', [D(t, 17)]: '9 - 12' },
    sections: [{ name: 'ארד', url: 'u1' }, { name: 'כסף', url: 'u2' }, { name: 'זהב עד 2000', url: 'u3', min: 0, max: 2000 }] }),
  ev('t200', 'תחרות החורף המשנית עד 1800', [D(t, 5)], { kind: 'classical', ranges: [{ min: 0, max: 1800 }], rounds: { [D(t, 5)]: '1 - 7' } }),
  ev('t300', 'תחרות החורף הראשית 1800+', [D(t, 5)], { kind: 'classical', ranges: [{ min: 1800, max: 9999 }] }),
  ev('t400', 'מהיר 5', [D(t, 8)], { kind: 'rapid' }),
  ev('t500', 'אירוע להסתרה', [D(t, 9)], { kind: 'blitz', open: true }),
  ev('t600', 'אתמול', [D(t, -1)], {}),
  ev('t700', 'בליץ בחיפה', [D(t, 12)], { kind: 'blitz' })];
(async () => {
  const T = await start();
  await T.seed({ coach: 'coach', docs: {
    'data/users/coach/settings': { coachName: 'Raem', lang: 'en', families: [{ id: 'fam', name: 'Cohen family', studentIds: ['st-a'], portal: { uid: 'u-par', linkedAt: t } }], club: [{ id: 'g1', name: 'Diamond', kind: 'weekly', weekday: 2, start: D(t, -30), from: '16:00', to: '17:00', att: {}, times: {}, skip: [] }] },
    'data/users/coach/st-a': stu('st-a', 'Maya Cohen', { rating: '1500', ratingType: 'ICF', ratings: [{ id: 'r1', source: 'ICF', value: 1500, date: D(t, -20) }], portal: { uid: 'u-a', linkedAt: t } }),
    'data/users/coach/st-b': stu('st-b', 'Yoni Levi', { rating: '1900', ratingType: 'FIDE', clubIds: ['g1'] }),
    'portal/u-a': { code: 'A1', linked: true, role: 'student', coach: 'coach', linkedAt: t }, 'portal/u-par': { code: 'F1', linked: true, role: 'parent', coach: 'coach', linkedAt: t } },
    ls: { ficf: { list, updated_at: t + 'T03:20:00Z' } } });
  const c = await T.open('coach', '#/tournaments'); await c.waitForTimeout(3500);
  let v = await T.text(c);
  check(/December|January/.test(v) && v.includes('שישי מהיר פ"ת') && !v.includes('אתמול'), 'the coach’s Tournaments page: the ICF calendar by month, nothing past');
  check(/Tue 29 Dec – Tue 12 Jan · 3 dates|3 dates/.test(v) && v.includes('12:30') && v.includes('Rapid'), 'a weekly event: its dates, time and time control');
  check(v.includes('Up to 1800') && v.includes('From 1800') && v.includes('Rating limits not listed') && v.includes('Open to all ratings'), 'the limits read from the calendar, or “not listed”');
  { const row = await c.locator('li', { hasText: 'המשנית עד 1800' }).first().textContent(); check(/Fits:\s*Maya Cohen/.test(row) && !row.includes('Yoni'), 'which students fit: Maya (1500, Israeli rating) fits up to 1800, Yoni (1900) doesn’t'); }
  check(v.includes('updated') && v.includes('chess.org.il'), 'where the list comes from, and when');
  // filters
  await c.click('[data-a=tKind][data-id=blitz]'); await c.waitForTimeout(300); v = await T.text(c);
  check(v.includes('אירוע להסתרה') && !v.includes('מהיר 5'), 'filter by time control');
  await c.click('[data-a=tKind][data-id=""]'); await c.fill('#tourQ', 'הראשית'); await c.waitForTimeout(700); v = await T.text(c);
  check(v.includes('הראשית') && !v.includes('המשנית'), 'search by name'); await c.fill('#tourQ', ''); await c.waitForTimeout(700);
  // limits & note on "מהיר 5" (not listed)
  await c.locator('li', { hasText: 'מהיר 5' }).locator('[data-a=tSet]').click(); await c.waitForSelector('#modal[open]');
  await fillForm(c, { min: '1400', max: '1700', note: 'Good practice for Maya' }); await c.waitForTimeout(400);
  { const row = await c.locator('li', { hasText: 'מהיר 5' }).first().textContent(); check(row.includes('1400–1700'.replace('1400', '\u20661400').replace('1700', '1700\u2069')) && row.includes('Good practice for Maya') && /Fits:\s*Maya Cohen/.test(row), 'the coach sets limits and a note: shown, and who fits follows them'); }
  await c.locator('li', { hasText: 'אירוע להסתרה' }).locator('[data-a=tHide]').click(); await c.waitForTimeout(300); v = await T.text(c);
  check(!v.includes('אירוע להסתרה') && v.includes('Show hidden (1)'), 'hide one: gone from the list, “Show hidden” brings it back');
  // recommend t200 to the club group (Yoni) and Maya
  await c.locator('li', { hasText: 'המשנית עד 1800' }).locator('[data-a=tRec]').click(); await c.waitForSelector('#modal[open]');
  await c.click('#modal [data-checks=groups] input[value="g:g1"]'); await c.click('#modal summary[data-multi-sum=kids]'); await c.click('#modal [data-checks=kids] input[value="st-a"]');
  await c.click('#modal button[type=submit]'); await c.waitForTimeout(400);
  check((await c.locator('li', { hasText: 'המשנית עד 1800' }).first().textContent()).includes('Recommend… (2)'), 'recommend to a club group and a student');
  // own tournament
  await c.click('[data-a=tNew]'); await c.waitForSelector('#modal[open]');
  await fillForm(c, { name: 'Haifa Youth Open', start: D(t, 20), end: D(t, 22), place: 'Haifa', max: '1600', url: 'example.com/haifa' }); await c.waitForTimeout(400); v = await T.text(c);
  { const row = await c.locator('li', { hasText: 'Haifa Youth Open' }).first(); const tx = await row.textContent();
    check(tx.includes('Yours') && tx.includes('Up to 1600') && tx.includes('Haifa') && /Fits:\s*Maya Cohen/.test(tx) && (await row.locator('a[href="https://example.com/haifa"]').count()) === 1, 'the coach adds their own tournament: shown with its limits, place and link'); }
  await c.locator('li', { hasText: 'Haifa Youth Open' }).locator('[data-a=tEdit]').click(); await c.waitForSelector('#modal[open]');
  await fillForm(c, { end: D(t, 10) }); await c.waitForTimeout(300);
  check((await c.textContent('#modal')).includes('can’t be before the start'), 'the end date can’t be before the start'); await c.keyboard.press('Escape'); await c.waitForTimeout(300);
  check(await T.eventually(async () => { const st = await T.doc(c, 'data/users/coach/settings'); const x = st && st.tours; return x && x.own.length === 1 && x.adj.t400.max === 1700 && x.adj.t500.hide && x.rec.t200.join() === 'g:g1,st-a'; }), 'saved with the coach’s settings');
  // on a student's page
  await c.goto(URL + '#/student/st-b/find'); await c.waitForTimeout(1200); v = await T.text(c);
  check(v.includes('Recommended to Yoni') && v.includes('Fits Yoni’s rating (1900)') && v.includes('הראשית'), 'the coach on Yoni’s Games → Find tournaments: recommended (by his group), what fits his 1900');
  await c.click('[data-a=tRecOne][data-id=t300]'); await c.waitForTimeout(300);
  check((await T.text(c)).match(/Recommended to Yoni[\s\S]*הראשית/), 'recommend one to him from his page');
  await c.waitForTimeout(2500); await c.close();
  // the student
  const s = await T.open('u-a', '#/student/st-a/find'); await s.waitForTimeout(3500); v = await T.text(s);
  const rec = v.indexOf('Recommended by Raem'), fit = v.indexOf('Fits your rating (1500)'), unk = v.indexOf('Rating limits not listed');
  check(rec >= 0 && fit > rec && unk > fit, 'the student: recommended first, then what fits their rating, then limits not listed ' + [rec, fit, unk]);
  check(v.slice(rec, fit).includes('המשנית עד 1800') && v.slice(fit, unk).includes('Haifa Youth Open') && v.slice(fit, unk).includes('Good practice for Maya') && v.includes('Added by Raem'), 'recommended to them; the coach’s own tournament and note');
  check(!v.includes('אירוע להסתרה') && !v.slice(0, v.indexOf('Show the ones') > 0 ? v.indexOf('Show the ones') : v.length).includes('הראשית'), 'what the coach hid isn’t there; tournaments for other ratings aren’t shown at first');
  await s.click('[data-a=tShowAll]'); await s.waitForTimeout(300); check((await T.text(s)).includes('הראשית'), '“Show the ones for other ratings” shows them');
  check(await s.locator('nav a[aria-current=page]', { hasText: 'Games' }).count() + await s.locator('#nav a[aria-current=page]').filter({ hasText: 'Games' }).count() > 0, 'it’s in Games');
  // add to my tournaments: the weekly one
  await s.locator('li', { hasText: 'שישי מהיר פ"ת' }).locator('[data-a=tAdd]').click(); await s.waitForSelector('#modal[open]');
  check((await s.inputValue('#f_name')) === 'שישי מהיר פ"ת' && (await s.inputValue('#f_location')) === 'מועדון הפועל' && String(await s.inputValue('#f_rounds')) === '12', 'Add to my tournaments: the form filled in (name, club, rounds)');
  await s.click('#modal button[type=submit]'); await s.waitForTimeout(500);
  check(await T.eventually(async () => (await T.docs(s, 'portal/u-a/inbox/')).some(o => JSON.stringify(o).includes('"tour":"t100"') && JSON.stringify(o).includes('Rapid') && JSON.stringify(o).includes(D(t, 17)))), 'added to their tournaments with its 3 dates and Rapid');
  await s.goto(URL + '#/student/st-a/find'); await s.waitForTimeout(800);
  check((await s.locator('li', { hasText: 'שישי מהיר פ"ת' }).first().textContent()).includes('In your tournaments ✓'), 'then marked as in their tournaments');
  // Hebrew
  await s.locator('[data-lang]:visible').first().click(); await s.waitForTimeout(600); v = await T.text(s);
  check(v.includes('מציאת טורנירים') && v.includes('מומלצים ע״י') && v.includes('מתאימים לדירוג שלך (1500)'), 'in Hebrew: the tab and its parts');
  const en = v.match(/\b(Recommended|Fits|Rating limits|Show the|Add to|Search by|Classical|Rapid|Blitz|From the Israel|updated|Up to|dates|Sections|Note from)\b/g);
  check(!en, 'in Hebrew: no English left ' + (en || []).join(', '));
  await s.screenshot({ path: out('tournaments-he'), fullPage: true });
  await s.close();
  // a parent: sees it, without Add
  const par = await T.open('u-par', '#/student/st-a/find'); await par.waitForTimeout(3500); v = await T.text(par);
  check(v.includes('Recommended by Raem') && v.includes('Fits Maya’s rating (1500)') && !(await par.locator('[data-a=tAdd]').count()), 'a parent: sees Maya’s list, without “Add”');
  await par.close();
  // a player without a coach: the ICF calendar by their rating
  await T.seed({ coaches: ['tom'], players: ['tom'], docs: { 'data/users/tom/settings': { coachName: 'Tom', lang: 'en' }, 'data/users/tom/st-me': stu('st-me', 'Tom Levi', { self: true, setup: 'self', sessions: [], rate: 0, rating: '1750', ratingType: 'FIDE' }) },
    ls: { ficf: { list, updated_at: t + 'T03:20:00Z' } } });
  const pl = await T.open('tom', '#/student/st-me/find'); await pl.waitForTimeout(3500); v = await T.text(pl);
  check(v.includes('Fits your rating (1750)') && v.includes('המשנית עד 1800') && !v.includes('Recommended') && (await pl.locator('[data-a=tAdd]').count()) > 0, 'a player without a coach: the calendar by their own rating, and Add');
  await pl.close();
  // not set up yet
  await T.seed({ coach: 'coach', docs: { 'data/users/coach/settings': { coachName: 'Raem', lang: 'en' }, 'data/users/coach/st-a': stu('st-a', 'Maya Cohen') } });
  const c2 = await T.open('coach', '#/tournaments'); await c2.waitForTimeout(3000); v = await T.text(c2);
  check(v.includes('isn’t set up yet') && v.includes('No tournaments coming up yet'), 'without the calendar set up: says so, and the coach can still add their own');
  await T.finish();
})();
