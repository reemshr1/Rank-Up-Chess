// The "tournaments" function (supabase/functions/tournaments/index.ts), run as it is in Deno against a stand-in
// Supabase and a stand-in chess.org.il. The daily job: refused without the database's secret; reads the calendar
// from today for 3 months, 20 tournament days an answer, a crowded day on its own; one entry per event with all its
// dates, rounds, club and sections; each event's page read once (start time, rounds; an announcement's text) and not
// again the next day; rating limits, age and time control guessed from the name, sections and announcement; saved
// in icf_calendar; without tournaments.sql run, says so.
// Needs Deno (DENO=/path/to/deno, or deno on the PATH), like lichess-fn.test.js.
const http = require('http'), fs = require('fs'), os = require('os'), path = require('path'), crypto = require('crypto'), { spawn } = require('child_process');
const { check, done } = require('./lib.js');
const NOW = '2027-01-01T08:00:00Z', T = '2027-01-01', D = n => new Date(Date.parse(T + 'T12:00:00Z') + n * 86400000).toISOString().slice(0, 10);
const dmy = d => d.slice(8, 10) + '/' + d.slice(5, 7) + '/' + d.slice(0, 4);
const li = (d, id, name, rounds, club, secs, content) => '<li>' + dmy(d) + '&nbsp;<a href="/' + (content ? 'ContentPages/ContentPage' : 'Tournaments/TournamentPage') + '.aspx?Id=' + id + '">' + name + '</a>&nbsp;<i>' + rounds +
  '&nbsp;&nbsp;<a href="/Clubs/Club.aspx?Id=30">' + club + '</a>&nbsp;</i>' + (secs || []).map(([sid, sn]) => '&nbsp;<a href="/Tournaments/TournamentPage.aspx?Id=' + sid + '"> ' + sn + '</a>&nbsp;').join('') + '</li>';
// the calendar: a weekly event on 3 Fridays, an announcement with levels, sections with limits, a crowded day (25 events), one after 3 months
const rows = [];
[0, 7, 14].forEach((n, i) => rows.push([D(n), li(D(n), 500, 'שישי מהיר פ&quot;ת', 'סיבובים ' + (i * 4 + 1) + ' - ' + (i * 4 + 4), 'הפועל פתח תקוה', [[500, 'ארד'], [501, 'כסף'], [502, 'זהב עד 2000']])]));
rows.push([D(0), '<li>' + dmy(D(0)) + '&nbsp;<a href="/Tournaments/SearchLeagues.aspx?LeagueType=2">ליגת נוער</a>&nbsp;<i>סיבובים 15 - 16</i></li>']); // a league: not an event to sign up for (and the answer has fewer than 20 events, not the last)
rows.push([D(1), li(D(1), 6400, 'סבב החורף ימי שישי', 'סיבוב 2', 'שחמט לכל', [], true)]);
rows.push([D(2), li(D(2), 600, 'תחרות החורף המשנית הרצליה עד 1800', 'סיבובים 1 - 7', 'הרצליה')]);
rows.push([D(2), li(D(2), 601, 'תחרות למדכושר זרקור לשחקנים 1200-1700', 'סיבובים 1 - 5', 'זרקור')]);
rows.push([D(3), li(D(3), 602, 'אליפות ילדים עד גיל 12 - בזק', 'סיבובים 1 - 9', 'אשדוד')]);
for (let k = 0; k < 25; k++) rows.push([D(20), li(D(20), 700 + k, 'אירוע ' + k, 'סיבוב 1', 'מועדון')]);
rows.push([D(40), li(D(40), 800, 'קצב מלא - סבב האביב', 'סיבובים 1 - 3', 'ירושלים')]);
rows.push([D(100), li(D(100), 900, 'רחוק מדי', 'סיבוב 1', 'חיפה')]);
const asked = [], pages = [];
const icf = http.createServer((req, res) => { let b = ''; req.on('data', c => b += c); req.on('end', () => {
  const u = new URL(req.url, 'http://x');
  if (u.pathname === '/Tournaments/Tournaments.aspx/ShowTournaments') { const q = JSON.parse(b), day = q.Year + '-' + String(q.Month).padStart(2, '0') + '-' + String(q.Day).padStart(2, '0');
    asked.push(day + (q.strictDay ? '!' : '')); const list = rows.filter(r => q.strictDay ? r[0] === day : r[0] >= day).sort((x, y) => x[0] < y[0] ? -1 : 1).slice(0, q.strictDay ? 99 : 20);
    res.writeHead(200, { 'Content-Type': 'application/json' }); return res.end(JSON.stringify({ d: '<div class="h-list clearfix"><ul>' + list.map(r => r[1]).join('') + '</ul></div>' })); }
  pages.push(u.pathname + u.search);
  if (u.pathname === '/Tournaments/TournamentPage.aspx') { res.writeHead(200, { 'Content-Type': 'text/html' });
    return res.end('<div id="ctl00_ContentPlaceHolder1_UpdatePanel1"><h3>x</h3><p>התחרות עדיין לא החלה</p><p>תחרות רגילה, 4 סיבובים: התייצבות 12:30, הפעלת שעונים 12:45, סיום משוער 15:30</p></div>'); }
  if (u.pathname === '/ContentPages/ContentPage.aspx') { res.writeHead(200, { 'Content-Type': 'text/html' });
    return res.end('<div id="ctl00_ContentPlaceHolder1_ViewModePanel"><h2>סבב החורף ימי שישי</h2><p>בימי שישי מהשעה 13:30.</p><p>5 רמות שונות – מבלתי מדורגים ועד מעל מד כושר 1600 בקצב 50+10.</p><p>5.2 – תחרות בזק חגיגית! קצב 3+2</p><p>Tweet</p></div>'); }
  res.writeHead(404); res.end('');
}); });
const db = { secret: 's3cret', cal: [{ one: true, list: [], updated_at: null }] }, writes = [];
const supa = http.createServer((req, res) => { let b = ''; req.on('data', c => b += c); req.on('end', () => {
  const u = new URL(req.url, 'http://x'), send = (code, body) => { res.writeHead(code, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(body)); };
  if (req.headers.apikey !== 'svc') return send(401, {});
  if (u.pathname === '/rest/v1/lichess_job') return send(200, [{ secret: db.secret }]);
  if (u.pathname === '/rest/v1/icf_calendar') { if (!db.cal) return send(404, { message: 'relation "public.icf_calendar" does not exist' });
    if (req.method === 'GET') return send(200, db.cal);
    if (req.method === 'PATCH') { const r = JSON.parse(b); writes.push(r); Object.assign(db.cal[0], r); res.writeHead(204); return res.end(); } }
  send(404, {});
}); });
const call = body => fetch('http://localhost:8002/', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }).then(async r => ({ status: r.status, body: await r.json() }));
const wait = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  await new Promise(r => supa.listen(54341, r)); await new Promise(r => icf.listen(54342, r));
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tournamentsfn-'));
  fs.writeFileSync(path.join(dir, 'run.ts'), fs.readFileSync(path.resolve(__dirname, '../supabase/functions/tournaments/index.ts'), 'utf8').replace('Deno.serve(async', 'Deno.serve({ port: 8002 }, async'));
  const env = Object.assign({}, process.env, { SUPABASE_URL: 'http://localhost:54341', SUPABASE_SERVICE_ROLE_KEY: 'svc', ICF_URL: 'http://localhost:54342', ICF_PAUSE_MS: '5', NO_PROXY: 'localhost,127.0.0.1', no_proxy: 'localhost,127.0.0.1' });
  const fn = spawn(process.env.DENO || 'deno', ['run', '--allow-net', '--allow-env', '--allow-read', '--allow-sys', path.join(dir, 'run.ts')], { cwd: dir, env, stdio: ['ignore', 'pipe', 'pipe'] });
  let log = ''; fn.stdout.on('data', d => log += d); fn.stderr.on('data', d => log += d);
  let up = false; for (let i = 0; i < 240 && !up; i++) { try { await fetch('http://localhost:8002/', { method: 'OPTIONS' }); up = true; } catch (e) { await wait(500); } }
  try {
    check(up, 'the function starts in Deno' + (up ? '' : ': ' + log.slice(-400)));
    const secret = crypto.createHash('sha256').update(db.secret).digest('hex');
    const bad = await call({ action: 'sync', secret: 'nope', now: NOW });
    check(bad.status === 403 && !asked.length && !writes.length, 'without the database’s secret: refused, chess.org.il not asked, nothing written');
    const r1 = await call({ action: 'sync', secret, now: NOW });
    check(r1.status === 200 && !r1.body.errors.length, 'one run ' + JSON.stringify(r1.body));
    const L = db.cal[0].list, ev = id => L.find(e => e.id === id) || {};
    check(asked[0] === T && asked.includes(D(20) + '!') && asked.includes(D(21)), 'the calendar is read from today, 20 lines an answer (one a league, not kept); a day with more than 20 events on its own: ' + asked.join(' '));
    check(L.length === 1 + 1 + 3 + 25 + 1 && !L.some(e => e.id === 't900'), 'one entry per event, up to 3 months ahead (' + L.length + ')');
    const w = ev('t500');
    check(w.dates.join() === [D(0), D(7), D(14)].join() && w.start === D(0) && w.end === D(14) && w.rounds[D(7)] === '5 - 8' && w.club === 'הפועל פתח תקוה' && w.name === 'שישי מהיר פ"ת', 'a weekly event: one entry with its 3 dates, the rounds of each, the club');
    check(w.sections.map(s => s.name).join('/') === 'ארד/כסף/זהב עד 2000' && w.sections[2].max === 2000 && w.sections[0].max === undefined, 'its sections, with a section’s own limit (זהב עד 2000)');
    check(w.time === '12:30' && /4 סיבובים/.test(w.info) && w.kind === 'rapid', 'from its page: start time and rounds; rapid from the name (מהיר)');
    check(ev('t600').ranges.some(r => r.max === 1800 && r.min === 0) && ev('t601').ranges.some(r => r.min === 1200 && r.max === 1700), 'limits from the name: עד 1800, 1200-1700');
    check(ev('t602').age === 12 && ev('t602').kind === 'blitz', 'age and time control: עד גיל 12, בזק');
    const c = ev('c6400');
    check(c.open === true && c.time === '13:30' && c.kind === 'classical' && /50\+10/.test(c.about || ''), 'an announcement: open (from unrated), its time, classical from 50+10 (not the side blitz event) ' + JSON.stringify({ open: c.open, time: c.time, kind: c.kind }));
    const n1 = pages.length;
    check(n1 === L.length, 'each event’s page read once: ' + n1);
    const r2 = await call({ action: 'sync', secret, now: '2027-01-02T08:00:00Z' });
    check(r2.status === 200 && r2.body.read === 0 && pages.length === n1 && !db.cal[0].list.some(e => e.id === 'c6400' && e.dates.length && e.end < '2027-01-02'), 'the next day: pages not read again; yesterday’s events gone ' + JSON.stringify(r2.body));
    check(db.cal[0].list.find(e => e.id === 'c6400') === undefined || db.cal[0].list.find(e => e.id === 'c6400').open, 'and what was read is kept');
    db.cal = null;
    check((await call({ action: 'sync', secret, now: NOW })).status === 500, 'without tournaments.sql run: says so');
  } catch (e) { check(false, 'the run stopped: ' + (e && e.stack || e) + '\n' + log.slice(-600)); }
  fn.kill(); supa.close(); icf.close(); fs.rmSync(dir, { recursive: true, force: true });
  done();
})();
