// Rank Up — the Israel Chess Federation's tournament calendar for the next 3 months, read once a day and kept in
// public.icf_calendar, which every signed-in account can read: the coach's Tournaments page and the students' and
// players' "Find tournaments" (in Games) show it. Called by the database's daily job (supabase/tournaments.sql) with
// the same secret as the Lichess job (public.lichess_job), so run supabase/lichess-sync.sql first (already done if
// Lichess puzzles come in by themselves).
//
// chess.org.il shows its calendar with a page method (Tournaments.aspx/ShowTournaments): from a date, the next 20
// tournament days, each an <li> with the date, the tournament (a TournamentPage or an announcement, ContentPage), the
// rounds that day, the club and the other sections (e.g. בית הארד / הכסף / הזהב). One event is listed on each of its
// dates; here it becomes one entry with all its dates. Each event's own page is read once a week for what it adds:
// the start time and rounds ("תחרות רגילה, 4 סיבובים: התייצבות 12:30 ...") or the announcement's text, from which
// the rating limits are guessed (best effort: "עד 1600", "מעל 1800", "1400-1800", "U12", "מבלתי מדורגים" = open).
// The coach can correct the limits in the app; nothing here is relied on for more than a hint.
//
// Set up: Supabase → Edge Functions → new function "tournaments", paste this file, Deploy, switch Verify JWT off
// (the call carries the secret instead); then run supabase/tournaments.sql once in the SQL Editor.

const CORS = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type", "Access-Control-Allow-Methods": "POST, OPTIONS" };
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...CORS, "Content-Type": "application/json" } });
const URL_ = Deno.env.get("SUPABASE_URL")!, KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const ICF = Deno.env.get("ICF_URL") || "https://www.chess.org.il"; // another address only for tests
const PAUSE = +(Deno.env.get("ICF_PAUSE_MS") || 400); // between requests, to be gentle with the federation's site
const DAYS = 92, RECHECK = 7; // how far ahead; how often an event's own page is read again (days)
const H = { apikey: KEY, Authorization: "Bearer " + KEY, "Content-Type": "application/json" };
const UA = { "User-Agent": "RankUp (chess coaching app; https://reemshr1.github.io/Rank-Up-Chess/)" };
const rest = (path: string, init: RequestInit = {}) => fetch(URL_ + "/rest/v1/" + path, { ...init, headers: { ...H, ...(init.headers || {}) } });
const wait = (ms: number) => new Promise(r => setTimeout(r, ms));
const addDays = (d: string, n: number) => new Date(Date.parse(d + "T12:00:00Z") + n * 86400000).toISOString().slice(0, 10);
const israelDay = (ms: number) => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Jerusalem", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(ms));
async function sha256hex(s: string) { const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join(""); }

const ENT: Record<string, string> = { nbsp: " ", amp: "&", quot: "\"", lt: "<", gt: ">", "#39": "'", apos: "'" };
const unent = (s: string) => s.replace(/&(#\d+|#x[0-9a-f]+|[a-z]+);/gi, (m, e) => e[0] === "#" ? String.fromCodePoint(e[1] === "x" || e[1] === "X" ? parseInt(e.slice(2), 16) : +e.slice(1)) : (ENT[e.toLowerCase()] ?? m));
const text = (h: string) => unent(h.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
const abs = (href: string) => href.startsWith("http") ? href : ICF + (href.startsWith("/") ? "" : "/") + href.replace(/^\.\.\//, "");
const idOf = (href: string) => { const m = href.match(/(TournamentPage|ContentPage)\.aspx\?Id=(\d+)/i); return m ? (m[1].toLowerCase().startsWith("t") ? "t" : "c") + m[2] : ""; };

// ---- reading the calendar ----
type Row = { date: string; id: string; name: string; url: string; rounds: string; club: string; clubUrl: string; sections: { name: string; url: string }[] };
// The <li> rows of one answer of ShowTournaments.
export function parseList(html: string): Row[] {
  return [...html.matchAll(/<li>([\s\S]*?)<\/li>/g)].map(m => {
    const li = m[1], dm = li.match(/^\s*(\d\d)\/(\d\d)\/(\d{4})/); if (!dm) return null;
    const links = [...li.matchAll(/<a href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)].map(a => ({ href: unent(a[1]), name: text(a[2]) }));
    const main = links.find(a => idOf(a.href)); if (!main) return null;
    const it = li.match(/<i>([\s\S]*?)<\/i>/), club = links.find(a => /Club\.aspx/i.test(a.href));
    const rounds = it ? text(it[1].replace(/<a[\s\S]*?<\/a>/g, "")).replace(/^סיבוב(ים)?\s*/, "") : "";
    const after = li.slice(it ? li.indexOf(it[0]) + it[0].length : 0);
    const sections = [...after.matchAll(/<a href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)].map(a => ({ name: text(a[2]), url: abs(unent(a[1])) })).filter(x => x.name && idOf(x.url));
    return { date: dm[3] + "-" + dm[2] + "-" + dm[1], id: idOf(main.href), name: main.name, url: abs(main.href), rounds, club: club ? club.name : "", clubUrl: club ? abs(club.href) : "", sections };
  }).filter(Boolean) as Row[];
}
async function page(day: string, strict: boolean) {
  const [y, m, d] = day.split("-").map(Number);
  const r = await fetch(ICF + "/Tournaments/Tournaments.aspx/ShowTournaments", { method: "POST", headers: { ...UA, "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ Day: d, Month: m, Year: y, strictDay: strict, UserId: "0" }) });
  if (!r.ok) throw new Error("chess.org.il answered " + r.status);
  return parseList(((await r.json()) || {}).d || "");
}
// Every row from `from` to `to`: 20 tournament days an answer, the next answer from the last date given; a date with
// more than 20 is read on its own (strictDay) and the next answer starts the day after.
export async function calendar(from: string, to: string, get = page) {
  const out: Row[] = [], seen = new Set<string>(); let day = from;
  for (let n = 0; n < 60 && day <= to; n++) {
    const rows = await get(day, false); await wait(PAUSE); let added = 0;
    rows.forEach(r => { const k = r.date + "|" + r.id; if (!seen.has(k) && r.date >= from && r.date <= to) { seen.add(k); out.push(r); added++; } });
    // the end: nothing new (an answer can have fewer than 20 events and not be the last: a league line isn't one)
    if (!rows.length || (!added && rows[rows.length - 1].date > day)) break;
    const last = rows[rows.length - 1].date;
    if (last <= day) { (await get(day, true)).forEach(r => { const k = r.date + "|" + r.id; if (!seen.has(k)) { seen.add(k); out.push(r); } }); await wait(PAUSE); day = addDays(day, 1); }
    else day = last;
  }
  return out;
}

// ---- what an event's own page says ----
const linesOf = (html: string, from: string) => { const i = html.indexOf(from); if (i < 0) return [];
  return unent(html.slice(i).replace(/<script[\s\S]*?<\/script>/g, "").replace(/<br\s*\/?>/gi, "\n").replace(/<[^>]+>/g, "\n")).split("\n").map(l => l.replace(/\s+/g, " ").trim()).filter(Boolean); };
export function details(id: string, html: string) {
  if (id[0] === "t") { const L = linesOf(html, "ctl00_ContentPlaceHolder1_UpdatePanel1"); const info = L.find(l => /^תחרות/.test(l) && /סיבוב|התייצבות|שעונים/.test(l)) || "";
    const tm = info.match(/(?:הפעלת שעונים|התייצבות)\s*(\d{1,2}:\d\d)/); return { info, time: tm ? tm[1].padStart(5, "0") : "", about: "" }; }
  const L = linesOf(html, "ctl00_ContentPlaceHolder1_ViewModePanel"); const end = L.findIndex(l => l === "Tweet" || l === "ראשי");
  const about = L.slice(1, end < 0 ? 40 : end).join("\n").slice(0, 1500), tm = about.match(/(?:בשעה|מהשעה|שעה)\s*(\d{1,2}:\d\d)/);
  return { info: "", time: tm ? tm[1].padStart(5, "0") : "", about };
}

// ---- best-effort guesses from the name, the sections and the announcement ----
const okR = (n: number) => n >= 600 && n <= 2900;
export function limitsFrom(s: string) {
  const t = " " + s.replace(/מד[- ]?כושר|מ"כ|דירוג|ELO|FIDE|פיד"ה/gi, " ").replace(/[״”“]/g, "\"") + " ", ranges: { min: number; max: number }[] = [];
  let open = /בלתי[- ]?מדורג|לא[- ]?מדורג|ללא הגבל|פתוח(ה)? לכולם|פתוחה לכל|לכל הרמות|\bopen\b/i.test(t);
  for (const m of t.matchAll(/(?<![\d.\/])(\d{3,4})\s*[-–]\s*(\d{3,4})(?![\d.\/])/g)) { const a = +m[1], b = +m[2]; if (okR(a) && okR(b) && a < b && !(a >= 1990 && b - a <= 2)) ranges.push({ min: a, max: b }); }
  for (const m of t.matchAll(/(?:עד|מתחת ל[-־]?|U|u)\s?(\d{3,4})(?![\d.\/+])/g)) { const n = +m[1]; if (okR(n) && !ranges.some(r => r.max === n)) ranges.push({ min: 0, max: n }); }
  for (const m of t.matchAll(/(?:מעל|מ[-־]?\s?ומעלה|החל מ[-־]?)\s?ל?[-־]?\s?(\d{3,4})(?![\d.\/])|(?<![\d.\/])(\d{3,4})\s?(?:\+|ומעלה)/g)) { const n = +(m[1] || m[2]); if (okR(n) && !ranges.some(r => r.min === n)) ranges.push({ min: n, max: 9999 }); }
  const ag = t.match(/עד גיל\s?(\d{1,2})|\bU(\d{1,2})\b|גילאי?\s?(\d{1,2})\s?ומטה/i), age = ag ? +(ag[1] || ag[2] || ag[3]) : 0;
  return { ranges, open, age: age >= 5 && age <= 20 ? age : 0, women: /אלופות|נשים|בנות/.test(t) };
}
export function kindFrom(s: string) {
  // a time control written out (the first one: an announcement may mention a side event after it)
  const tc = s.match(/(?<![\d.])(\d{1,3})\s?\+\s?(\d{1,2})(?!\d|\.\d)/); if (tc && +tc[1] >= 1 && +tc[1] <= 180) return +tc[1] <= 5 ? "blitz" : +tc[1] <= 30 ? "rapid" : "classical";
  if (/בזק|בליץ|blitz|\b[1-5]\s?\+\s?[0-3]\b/i.test(s)) return "blitz";
  if (/מהיר|אקטיבי|רפיד|rapid|\b(1[0-9]|2[0-9]|30)\s?\+\s?\d{1,2}\b/i.test(s)) return "rapid";
  if (/קלאסי|שיפור מד כושר|ליגה|אליפות ישראל|\b(4[0-9]|[5-9][0-9]|1[0-2][0-9])\s?\+\s?\d{1,2}\b|\b90\s?דק/i.test(s)) return "classical";
  return "";
}

// ---- the daily run ----
type Ev = { id: string; name: string; url: string; dates: string[]; start: string; end: string; rounds: Record<string, string>; club: string; clubUrl: string;
  sections: { name: string; url: string; min?: number; max?: number }[]; info: string; time: string; kind: string; ranges: { min: number; max: number }[]; open: boolean; age: number; women: boolean; checked: string };
export function group(rows: Row[], old: Record<string, Ev>, today: string): Ev[] {
  const by: Record<string, Ev> = {};
  rows.forEach(r => { const o = old[r.id];
    const e = by[r.id] = by[r.id] || { id: r.id, name: r.name, url: r.url, dates: [], start: "", end: "", rounds: {}, club: r.club, clubUrl: r.clubUrl, sections: [],
      info: o && o.checked >= addDays(today, -RECHECK) ? o.info : "", time: o && o.checked >= addDays(today, -RECHECK) ? o.time : "", kind: "", ranges: [], open: false, age: 0, women: false,
      checked: o && o.checked >= addDays(today, -RECHECK) ? o.checked : "" };
    if (!e.dates.includes(r.date)) e.dates.push(r.date);
    if (r.rounds) e.rounds[r.date] = r.rounds;
    r.sections.forEach(x => { if (!e.sections.some(y => y.url === x.url)) e.sections.push({ ...x }); }); });
  return Object.values(by).map(e => { e.dates.sort(); e.start = e.dates[0]; e.end = e.dates[e.dates.length - 1]; return e; }).sort((a, b) => a.start < b.start ? -1 : a.start > b.start ? 1 : a.name < b.name ? -1 : 1);
}
export function guess(e: Ev, about: string) {
  const L = limitsFrom([e.name, e.info, about].join(" \n "));
  e.sections.forEach(x => { const l = limitsFrom(x.name); if (l.ranges.length === 1) { x.min = l.ranges[0].min; x.max = l.ranges[0].max; } else { delete x.min; delete x.max; } });
  e.ranges = L.ranges; e.open = L.open; e.age = L.age; e.women = L.women;
  e.kind = kindFrom(e.name + " " + e.info) || kindFrom(about) || kindFrom(e.sections.map(x => x.name).join(" ")); // the name first: an announcement often mentions a side event
  return e;
}
async function run(now: Date) {
  const today = israelDay(now.getTime()), to = addDays(today, DAYS);
  const cur = await rest("icf_calendar?select=list&one=eq.true"); if (!cur.ok) throw new Error("Run supabase/tournaments.sql first (" + cur.status + ")");
  const oldList: Ev[] = ((await cur.json())[0] || {}).list || [], old: Record<string, Ev> = {}, abouts: Record<string, string> = {};
  oldList.forEach(e => { old[e.id] = e; abouts[e.id] = (e as any).about || ""; });
  const rows = await calendar(today, to), list = group(rows, old, today);
  let read = 0; const errors: string[] = [];
  for (const e of list) {
    if (!e.checked) {
      try { const r = await fetch(e.url, { headers: UA }); if (r.ok) { const d = details(e.id, await r.text()); e.info = d.info; e.time = d.time; abouts[e.id] = d.about; e.checked = today; read++; } else errors.push(e.id + ": " + r.status); }
      catch (err) { errors.push(e.id + ": " + String((err as Error).message || err)); }
      await wait(PAUSE);
    }
    guess(e, abouts[e.id] || "");
    if (abouts[e.id]) (e as any).about = abouts[e.id].slice(0, 600);
  }
  const w = await rest("icf_calendar?one=eq.true", { method: "PATCH", headers: { Prefer: "return=minimal" }, body: JSON.stringify({ list, updated_at: now.toISOString() }) });
  if (!w.ok) throw new Error("Couldn't save the list (" + w.status + ")");
  return { events: list.length, rows: rows.length, read, errors };
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return json({ error: "POST only" }, 405);
  try {
    const body = await req.json().catch(() => ({}));
    const sr = await rest("lichess_job?select=secret");
    const rows = sr.ok ? await sr.json() : [];
    if (!rows.length) return json({ error: "Run supabase/lichess-sync.sql first" }, 500);
    if (typeof body.secret !== "string" || body.secret !== await sha256hex(rows[0].secret)) return json({ error: "Not allowed" }, 403);
    return json(await run(typeof body.now === "string" ? new Date(body.now) : new Date()));
  } catch (e) {
    return json({ error: String(e && (e as Error).message || e) }, 500);
  }
});
