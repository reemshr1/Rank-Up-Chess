// Moving one club class meeting to another date (not only another hour): the coach changes the date from the class
// page or the schedule; the class shows on the new date and not the old one (for the coach and the group's
// students); the class page lists it under Changed dates; it can't land on a date the class already meets; a past
// meeting's attendance moves with it; Back to the usual date and time undoes it; in Hebrew too.
const { URL, t, addDays, stu, check, out, start, fillForm } = require('./lib.js');
const D = addDays(t, 2), D1 = addDays(t, 3), P = addDays(t, -5), P1 = addDays(t, -4);
const wd = new Date(D + 'T00:00').getDay();
const club = { id: 'cl1', name: 'Diamond Class', nameHe: 'כיתת יהלום', kind: 'weekly', weekday: wd, start: addDays(D, -28), from: '16:00', to: '17:30', place: 'Haifa club', rate: 100, att: { [P]: ['st-a'] }, times: {}, skip: [] };
(async () => {
  const T = await start();
  await T.seed({ coach: 'coach', docs: {
    'data/users/coach/settings': { coachName: 'Raem', lang: 'en', club: [club] },
    'data/users/coach/st-a': stu('st-a', 'Maya Cohen', { clubOnly: true, clubIds: ['cl1'], portal: { uid: 'u-a', linkedAt: t } }),
    'portal/u-a': { code: 'A1', linked: true, role: 'student', coach: 'coach', linkedAt: t } } });
  const c = await T.open('coach', '#/club'); await c.waitForTimeout(3500);
  const clubNow = async () => (((await T.doc(c, 'data/users/coach/settings')).club || []).find(x => x.id === 'cl1')) || {};
  // the club classes on the schedule this week and the next two (D+7 can be two weeks ahead, by the day of the week): "date from" for each
  const sched = async () => { const got = [];
    for (const w of [0, 1, 2]) { await c.goto(URL + '#/schedule'); await c.waitForTimeout(600); await c.click('[data-a=wk][data-id="0"]'); await c.waitForTimeout(300); for (let k = 0; k < w; k++) { await c.click('[data-a=wk][data-id="1"]'); await c.waitForTimeout(500); }
      got.push(...await c.$$eval('[data-a=club]', bs => bs.map(b => b.dataset.id.split('|')[1] + ' ' + (b.textContent.match(/\d\d:\d\d/) || [''])[0]))); }
    await c.goto(URL + '#/club'); await c.waitForTimeout(600); return [...new Set(got)]; };
  const on = async (pg, d) => (await sched()).filter(x => x.startsWith(d + ' ')).map(x => 'cl1 ' + x.split(' ')[1]);
  // move the next class one day later, from the class page
  await c.click('[data-a=clubTime][data-id="' + D + '"]'); await c.waitForSelector('#modal[open] #f_date');
  const fv = await c.$$eval('#modal[open] input', xs => xs.map(x => x.id + '=' + x.value).join(' '));
  check(fv.includes('f_date=' + D) || fv.includes(D.split('-').reverse().join('/')), 'the form starts on the class’s date: ' + fv);
  await fillForm(c, { date: D1 }); await c.waitForTimeout(300);
  let cc = await T.eventually(async () => { const x = await clubNow(); return x.times && x.times[D] && x; }) || await clubNow();
  check(cc.times && cc.times[D] && cc.times[D].date === D1 && cc.times[D].from === '16:00' && cc.weekday === wd, 'saved as this week’s meeting moved to the next day; the class stays on its usual weekday');
  check(JSON.stringify(await on(c, D)) === '[]' && JSON.stringify(await on(c, D1)) === '["cl1 16:00"]', 'the class is on the new date and not on the old one');
  let v = await T.text(c);
  check(v.includes('Changed dates') && v.includes('→'), 'the class page lists it under Changed dates');
  // the next week still meets as usual; moving onto it is refused
  check((await on(c, addDays(D, 7))).length === 1, 'the next week is as usual');
  await c.click('[data-a=clubTime][data-id="' + D1 + '"]'); await c.waitForSelector('#modal[open] #f_date');
  await fillForm(c, { date: addDays(D, 7) }); await c.waitForTimeout(300);
  check((await c.textContent('#modal')).includes('This class already meets on that date.'), 'it can’t be moved onto a date the class already meets');
  await c.keyboard.press('Escape'); await c.waitForTimeout(200);
  // the schedule's dialog: back to the usual date
  const fromSchedule = async key => { for (const w of [0, 1]) { await c.goto(URL + '#/schedule'); await c.waitForTimeout(600); await c.click('[data-a=wk][data-id="0"]'); await c.waitForTimeout(300); if (w) { await c.click('[data-a=wk][data-id="1"]'); await c.waitForTimeout(500); }
      if (await c.$('[data-a=club][data-id="' + key + '"]')) { await c.click('[data-a=club][data-id="' + key + '"]'); return true; } } return false; };
  check(await fromSchedule('cl1|' + D1), 'the moved class opens from the schedule'); await c.waitForSelector('#modal[open] #cdUsual');
  check((await c.textContent('#modal')).includes('This class was moved from'), 'the schedule’s window says where it was moved from');
  // the student sees the new date too
  const m = await T.open('u-a', '#/home'); await m.waitForTimeout(3500);
  const coming = await m.$$eval('li', ls => ls.map(l => l.textContent).filter(x => x.includes('Diamond Class')).join(' | '));
  const day = d => ' ' + (+d.slice(8)) + ' ';
  check(coming.includes(day(D1)) && !coming.includes(day(D)), 'the student’s Coming up has the class on the new date: ' + coming);
  await m.close();
  await c.click('#cdUsual'); await c.waitForTimeout(600);
  cc = await T.eventually(async () => { const x = await clubNow(); return !(x.times || {})[D] && x; }) || await clubNow();
  check(!(cc.times || {})[D] && (await on(c, D)).length === 1 && !(await on(c, D1)).length, 'Back to the usual date and time undoes it');
  // a past meeting with attendance: the attendance moves with it
  await c.goto(URL + '#/club'); await c.waitForTimeout(800);
  await c.click('[data-a=clubTime][data-id="' + P + '"]'); await c.waitForSelector('#modal[open] #f_date');
  await fillForm(c, { date: P1, from: '17:00', to: '18:30' }); await c.waitForTimeout(300);
  cc = await T.eventually(async () => { const x = await clubNow(); return x.times && x.times[P] && x; }) || await clubNow();
  check(cc.times[P] && cc.times[P].date === P1 && cc.times[P].from === '17:00' && (cc.att[P1] || []).includes('st-a') && !cc.att[P], 'moving a past class takes its attendance with it, at its new time');
  v = await T.text(c);
  check(v.includes('Maya'), 'and it still counts for Maya');
  // Hebrew
  await c.evaluate(() => { const k = 'fdb:data/users/coach/settings', s = JSON.parse(localStorage.getItem(k)); s.lang = 'he'; localStorage.setItem(k, JSON.stringify(s)); });
  await c.reload(); await c.waitForTimeout(2500);
  await c.click('[data-a=clubTime][data-id="' + D + '"]'); await c.waitForSelector('#modal[open] #f_date');
  await fillForm(c, { date: D1 }); await c.waitForTimeout(300);
  v = await T.text(c);
  check(v.includes('תאריכים ששונו') && v.includes('שינוי תאריך או שעה'), 'in Hebrew: תאריכים ששונו, שינוי תאריך או שעה');
  await c.screenshot({ path: out('club-move'), fullPage: true });
  check(!(await T.denied(c)).length, 'nobody tried to read or write what isn’t theirs');
  await T.finish();
})();
