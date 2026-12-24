// The week grid with short lessons and leftover free time: a 45-minute (and 30-minute) lesson's name and time fit
// in its box on one line; free time is drawn around the lessons, each part labelled with its own hours; parts of
// 30 minutes or less aren't drawn. The student's week too.
const { URL, t, addDays, stu, les, check, out, start } = require('./lib.js');
const D = addDays(t, 1), E = addDays(t, 2);
(async () => {
  const T = await start({ viewport: { width: 1280, height: 900 } });
  await T.seed({ coach: 'coach', docs: {
    'data/users/coach/settings': { coachName: 'Raem', lang: 'en', weekStart: new Date(t + 'T00:00').getDay(),
      free: [{ id: 'f1', kind: 'once', date: D, from: '16:00', to: '19:00' }, { id: 'f2', kind: 'once', date: E, from: '16:00', to: '18:00' }] },
    'data/users/coach/st-a': stu('st-a', 'Maya Cohen', { sessions: [les('a1', D, '16:00', 'Endgames', { duration: 45 }), les('a2', E, '16:00', 'Tactics', { duration: 90 })], portal: { uid: 'u-a', linkedAt: t } }),
    'data/users/coach/st-b': stu('st-b', 'Yoni Levi', { sessions: [les('b1', D, '16:45', 'Openings', { duration: 30 })] }),
    'portal/u-a': { code: 'A1', linked: true, role: 'student', coach: 'coach', linkedAt: t } } });
  const c = await T.open('coach', '#/schedule'); await c.waitForTimeout(3500);
  // every line of text inside an event box is inside the box
  const fits = pg => pg.$$eval('.wk-day .ev', es => es.map(e => { const r = e.getBoundingClientRect(); const ok = e.scrollHeight <= e.clientHeight + 1 && [...e.children].every(x => { const q = x.getBoundingClientRect(); return x.scrollHeight <= x.clientHeight + 1 && q.bottom <= r.bottom + 0.5 && q.top >= r.top - 0.5; }); return [e.textContent.trim(), Math.round(r.height), ok]; }));
  let f = await fits(c);
  check(f.length >= 3 && f.every(x => x[2]), 'every lesson’s name and time fit in its box: ' + JSON.stringify(f));
  const free = async pg => pg.$$eval('.wk-day[data-date] .wk-free', fs => fs.map(x => x.closest('.wk-day').dataset.date + ' ' + x.textContent.replace(/\s+/g, ' ').trim()));
  let fr = await free(c);
  check(fr.some(x => x.startsWith(D) && x.includes('17:15–19:00')) && !fr.some(x => x.startsWith(D) && x.includes('16:00–19:00')), 'free time is drawn around the lessons, labelled with what is left (17:15–19:00): ' + fr.join(' | '));
  check(!fr.some(x => x.startsWith(E)), 'a free part of 30 minutes (17:30–18:00) isn’t drawn');
  await c.screenshot({ path: out('schedule-short'), clip: await c.$eval('.wk-wrap', e => { const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, width: r.width, height: Math.min(r.height, 700) }; }) });
  // on a phone (fewer, narrower days)
  await c.setViewportSize({ width: 390, height: 844 }); await c.reload(); await c.waitForTimeout(2500);
  f = await fits(c);
  check(f.length >= 2 && f.every(x => x[2]), 'on a phone too: ' + JSON.stringify(f));
  await (await c.$('.wk-wrap')).screenshot({ path: out('schedule-short-phone') });
  // the student's week
  const m = await T.open('u-a', '#/schedule'); await m.waitForTimeout(3500);
  f = await fits(m);
  check(f.length >= 1 && f.every(x => x[2]), 'the student’s 45-minute lesson fits too: ' + JSON.stringify(f));
  await T.finish();
})();
