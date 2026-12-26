# Rank Up — app guide

What the app does, page by page, for each of its three views: the **coach**
(Raem), the **student** and the **parent**. The last part explains how the
views connect. Keep this file up to date when a feature changes.

Rank Up (עולים בדרגה) is one web app at
https://reemshr1.github.io/Rank-Up-Chess/. Everyone signs in with an email and
a password. What a person sees depends on their account:

| Account | How it gets there | What it sees |
|---|---|---|
| Coach | The first account on a fresh install chooses "I'm the coach". | Everything. |
| Student | Signs up, then enters the invite code from the coach. | Their own board. |
| Parent | Signs up, then enters the family invite code from the coach. | Their children's boards, one at a time, plus payments. |

The app works in English and Hebrew. The coach chooses the language in
Settings; students and parents use the עברית / English button at the top.
In Hebrew, students and parents see the coach's name instead of "your coach".
On a phone the app can be installed from the browser ("Add to Home Screen").

Dates are always day first (dd/mm/yyyy) and times are always 24-hour (17:00),
whatever language the phone or computer is set to. Date and time fields are typed
(e.g. 5/10/2026, 1730) or chosen with the 📅 / clock button; an impossible date or
time is shown in red and the form is not saved until it is fixed.

---

## 1. Coach view

Menu: **Today · Students · Schedule · Assignments · Payments · Settings**, and
**My chess** if the coach keeps a profile for their own chess. A search box at
the top finds students, lessons, games, openings, assignments, tournaments
and books.

### Today

The daily overview.

- **Top buttons:** 🔔 Notifications, Record payment, Plan session.
- **Tiles** (title on top, number below): active students; **Sessions this
  week** split into **Total** (this week's lessons, not cancelled) and **Left**
  (planned lessons that haven't ended yet); money outstanding; money received
  this month.
- **Backup reminder** if no backup has been saved for over a week. When a backup folder is set and Chrome
  asks for permission again, a **Save backup** button instead (one click saves today's file).
- **Problems with the student and parent app:** a change sent by a student or
  parent that couldn't be taken in. It can be retried or discarded; nothing
  is lost.
- **Lesson requests:** new lessons, cancellations and moves that students or
  parents asked for. Approve or decline each one. When the coach declines a
  move, the student answers (keep the lesson, cancel it, or ask for another
  time) and the answer shows under **Answers to declined moves**.
- **New lesson times:** lessons the coach moved with **Ask the student (or parent) to confirm the
  new time** ticked: **Waiting**, **Confirmed**, or **Can't make it** with their note and a
  **Propose another time** button. Answers stay listed for 3 days.
- **Payments reported in the app:** a parent (or a student the coach shows
  their payments to) pressed "I've paid", marked "by the parent" or "by the
  student", with the lesson(s) it's for. Confirm it (it becomes a real payment; for several lessons, one payment
  per lesson, oldest first, and anything more towards the balance) or mark it as not received.
- **Needs attention**, in three columns:
  - lessons in the past still marked as planned (marking them done adds the
    fee to the balance);
  - students with no lesson planned;
  - students with no practice logged for 2+ days, with their check-in answer
    if they gave one and a **Nudge** button that prepares a friendly message.
- **Coming up this week**, **Who owes you**, **Tournaments ahead** (students
  playing the same tournament are grouped) and **Assignments due** (due
  within 3 days, or done and waiting for review).

**Notifications window** (🔔 on Today):
- Write a message. `{name}` becomes the child's name, and `[boy|girl]` picks
  the right word using the student's Boy/Girl field (useful in Hebrew).
- Choose who gets it: each child has a **Student** and a **Parent** checkbox.
  Quick buttons pick everyone, no one, private students, or a club group,
  for parents, students or both.
- Earlier notifications show **Read X of Y**, and a counter shows new reads
  since the coach last looked.
- Each sent notification has **Edit** (fix the text; each child keeps their
  own name, read marks stay, students see "Edited") and **Delete** (removes
  it for everyone).
- Notifications disappear from the app **7 days** after they're sent.

### Students

The list of students, with search and an Active / Archived / All filter.
Each row shows rating and its last change, the next lesson, and the balance
(or a "Club" tag for club-only students). Private students come first, then
one section per club group, with the group's monthly workout challenge. A
student in both appears in both. **Add student** opens the profile form. The
page also says when FIDE and Israeli Chess Federation ratings were last
checked: they are fetched automatically once a month, or on demand.

**Student profile form:** full name, first name in Hebrew, boy or girl,
FIDE and ICF ids, main rating, level (and level in Hebrew, shown instead when
the app is in Hebrew), birth year, phone or email, parent or
guardian, lessons (private or club only) and club groups (tick every class
the student is in; a private student can be in several), fee per
session, active or archived, goals, and coach notes (and whether the student
sees them). "Who is this?" marks the coach's own profile (My chess).

**Updated marker:** each student on the app shows when they (or their parent)
last added something from the app, on their card and under their name:
"Updated today · practice", "Updated 10 days ago · workout" (practice, workouts,
sleep, games, tournaments, books, training plans, openings, homework, check-ins).
The dot is green within 3 days, yellow within 2 weeks, grey after that. "No
updates from the app yet" until the first one. Not shown for students who aren't
on the app, and never sent to the student.

### A student's page

The header shows name, rating, title and level, what they owe, links to their
FIDE and ICF pages, **👁 Student view** and **Edit profile**.

**Student view** opens the student's app over the page, built from exactly what
their app receives, at computer or phone size. Nothing in it is saved or sent
(anything that would send shows "Preview — nothing was sent"); **Exit student
view** or Escape closes it.

Six tabs:

**Overview**
- Five tiles, each linking to its tab: next lesson, balance, open
  assignments, opening lines to review, last practice.
- **Rating history** chart, with a switch between rating lists (FIDE,
  FIDE Rapid, FIDE Blitz, ICF, Online), plus Add rating and Official ratings.
- **Goals & notes:** goals are always visible to the student; coach notes
  are private unless the coach presses "Show to student".
- **Student app** panel: create an invite code, send the invite message,
  see whether the student is connected, disconnect.
- **Parent app** panel: the same for the family (a parent account can follow
  several children; add a child to an existing family or start a new one).
  Not shown for club-only students.
- **Details:** lessons done and hours, last lesson, next tournament, books
  being read, contact.

**Lessons**
- **Weekly slots:** a recurring lesson time (e.g. every Tuesday 17:00). The
  app plans lessons from slots 8 weeks ahead automatically.
- **Planned** and **History** lists. Each lesson shows Done / Planned /
  Cancelled / Not marked, and Paid when it's covered. Buttons:
  - **Mark done** adds the fee to the balance;
  - **Send summary** prepares a lesson summary message (English or Hebrew,
    with or without notes);
  - **Edit** changes date, time, length, in person or online, topics, notes,
    and whether the notes are shown to the student.
- The student's **own training plan** for the last two weeks, if they plan
  training in their app.

**Practice** (three sub-tabs)
- **Daily work:** minutes per day over the last week, the days-in-a-row
  streak, every practice entry (tactics with site and score, game analysis,
  reading, openings, ChessBase files…), and **Tactics statistics** for 7 / 30
  / 90 days / all time. Entries the student logged are tagged "by student".
  **Endgame types:** logging **Endgames**, the **Which endgames** box opens a list to tick (optional, one or more):
  pawn, rook, bishop, knight, bishop vs knight, rook vs minor piece, queen, basic checkmates, theoretical
  positions (Lucena, Philidor…), mixed / other. The entry reads e.g. "Endgames · Pawn, Rook · *book*",
  **Endgames by type** (last 90 days) splits the minutes by type (a session with several types counts evenly
  for each), and the Progress page shows the same split. A player who ticks types gets a tip when rook or pawn
  endgames have been left alone for 3 weeks.
  **Where** for Endgames: a book, a ChessBase file, **Lichess** or **ChessTempo** (with an optional **Positions
  done**); the entry reads e.g. "Endgames · Rook · Lichess · 12 positions". Strategy and Calculation stay book or
  ChessBase file.
- **Fitness:** workouts this week against the **weekly goal** (the coach
  sets it in workouts per week, minutes per week, or both; with both, a week
  counts when both are reached), the last 8 weeks as bars, the weeks-in-a-row streak, quick-log
  buttons, the list of workouts, the club group's monthly challenge, and
  **Sleep before tournaments** (hours slept the night before each tournament
  day, and how the scores compare after 8 h or more vs less).
- **Books:** each book with its status (Reading / Want to read / Finished),
  a bar showing which page ranges were read, the percentage, and when it was
  last read.

**Games** (five sub-tabs)
- **Tournaments:** upcoming and past tournaments, rounds and dates, the
  expected score and the actual score (worked out from the games once the
  tournament is over, or once every round has a game), rating change ("Add to
  rating history" adds it to the last rating from before the first round),
  performance (FIDE's table), the games
  played there, and **tournament assistance** (charged per tournament day,
  by default half the lesson fee; the price can be changed with a reason).
- **Guy's games** (the student sees **My games**): the student's own games, imported from PGN or added by
  hand, with a score summary (overall, as White, as Black) and an analysis
  status (Not analysed / In analysis / Reviewed). Games open on a board, also
  in Lichess.
- **Model games:** games by other players that the student studies, with
  themes and hours of analysis.
- **Repertoire:** opening lines with a status: Developing, Learning,
  Studied, or Needs review (automatic after a while without review). On top,
  **Openings in games** shows which openings opponents played against the
  student, the score in each, and which ones have no prepared line yet.
  Pressing an opening (or its number of games) opens those games.

**Assignments:** the student's assignments (see Assignments below).

**Payments** (hidden for club-only students and for My chess)
- Balance, the oldest unpaid charge if overdue, and a **ledger** with every
  charge (lessons done, tournament assistance, extra charges) and payment,
  with a running balance.
- Buttons: Send reminder, Add charge, Record payment. Payments can be edited.
- **Show payments in Guy's app:** gives the student a Payments tab (balance,
  statement, how to pay) and lets them report payments, for students who
  manage their own payments. **Hide** takes it away again.

### Schedule

The week, or the next 4 weeks as a list. On a phone it shows a few days at a
time.
- Lessons, club classes, tournaments, assignment due dates and students' own
  training, with clashes flagged.
- A lesson on a day the student plays a tournament is flagged. If it's already
  taken care of (e.g. the lesson is before the game), **Mark as handled** (in the
  lesson's popup, or **Mark tournament as handled** in the clash list) stops
  flagging it; the popup then shows "✓ Handled" with **Undo**. Moving the lesson
  to another date clears it.
- **Past sessions still marked as planned**, to mark done.
- **Free time for lessons:** the hours when students may ask for a lesson.
  Students see these hours, minus what's already booked.
  Each slot can have a **Where**: not set (students choose in person or online),
  **At home**, **Online**, **At \<club\>** (from the club classes' places; "At the
  club" when there are none) or another place typed in. A slot can also have a second
  place (**Also**), e.g. at the club and online: one green band shows both, and
  students choose which one when they ask; a booked lesson takes the time at both. The place is written
  under the time on the calendar (same green), and on the student's start times.
  On the week view the green is drawn around the lessons, club classes and requests in it,
  each part labelled with its own hours (e.g. "Free 17:15–19:00" after a lesson until 17:15);
  parts of 30 minutes or less aren't drawn. Short lessons fit their box: 40–55 minutes on
  two tight lines, 30 minutes or less on one line with the name and start time (the full
  time shows on hover).
  Club class hours are left out of free time. An Online slot books an online
  lesson, any other place an in-person one, and the lesson keeps the place
  everywhere it's listed. Approving a request or editing a lesson has an
  optional **Place**.
- **Club classes** show on the schedule and block lesson requests at those
  times. Clicking one lets you change the date or time of just that meeting
  (e.g. Wednesday instead of Tuesday this week, or 19:00 instead of 18:00;
  moving the start keeps the class length; the other weeks stay as usual;
  "Back to the usual date and time" undoes it), cancel just that date, or edit
  the class. A moved class shows on its new date for the coach and the group's
  students, can't be moved onto a date the class already meets, and a past
  meeting's attendance moves with it. They
  are added and managed on the **Club classes** page.
- Click a lesson to mark it done, cancel it, move it (including switching
  in person / online) or edit it. When the student or a parent has the app, **Move** has
  **Ask the student (or parent) to confirm the new time**, ticked by default: the lesson stays
  where it is, marked **New time proposed**, until they confirm (then it moves) or say they
  can't make it (then it stays, and Today shows it). The lesson window has **Withdraw proposal**.
  Untick it to move the lesson straight away, as when you already agreed by phone. **Add weekly slot** and **Plan session**
  add lessons.

### Club classes

Everything about the classes taught at the club (menu item between Schedule
and Assignments; coach only).
- **Your classes:** every class (weekly or one-off), with when, where, pay per
  hour and how many students, an **Edit** button each, and **Add club class**.
  A class can also have a **Name in Hebrew** (optional), used everywhere in
  Hebrew: this page, the schedule, the Students page and the student app.
  Below the list: this month's club hours and pay so far and for the whole
  month (also counted on the Payments page). Click a class name to show it.
- **The class shown:** since/until, pay, next class (with **change date or
  time**), changed dates (e.g. "26 Dec → Sun 27 Dec 16:00–17:30"), cancelled dates, the
  group's monthly workout challenge, and the students in the group (added
  from a student's profile, Club group).
- **Attendance:** today's class (or the last one) with a button per student:
  one tap marks them here (green ✓), another tap takes it back.
  **Everyone's here** marks the whole group. The dates of the last 4 weeks
  are listed (✓ = taken) to fill in one that was missed.
- **Month:** a row per student and a column per class: ✓ came, ✗ didn't
  come, – not taken; each student's total, how many came to each class, and
  the classes, hours and pay for that class that month. Tap a box to change
  it; arrows change the month.
- In Hebrew, children's Hebrew names are used; two with the same first name
  show by full name.
- Attendance is kept in the coach's settings (`club[].att`, date → who came)
  and is never sent to students or parents.

### Tournaments
Tournaments coming up in the next 3 months, by month: the Israel Chess Federation's calendar (chess.org.il, read
every night) and the coach's own. Each shows its dates (a weekly event is one entry with all its dates), start time,
club, time control, sections, its rating limits and which students fit them. The limits are read from the
tournament's name, its sections and its announcement, so they are a best guess: when nothing is found it says
"Rating limits not listed — see the link". The name opens the federation's page.
- **Limits & note:** the coach sets the lowest and highest rating (these replace what was read) and a note for students.
- **Recommend…:** to club groups and students (✓ marks those it fits). On a student's Games → Find tournaments the
  coach can also recommend one to that student.
- **Hide:** students don't see it; **Show hidden** lists them again.
- **Add tournament:** the coach's own (name, dates, place, time control, limits, link, note).
- Search by name or club, and filter by time control.
- Kept in the coach's settings (`tours`: `own`, `adj` for limits, notes and hidden, `rec` for recommendations);
  each student gets their coach's own tournaments, the limits and notes, and the ones recommended to them.

### Assignments

Tasks for students: Analyse your game, Study model games, Tactics,
Calculation, Endgames, Opening preparation, Strategy, Reading, Other.
- Filters: Assigned · Done (to review) · Reviewed · All.
- An assignment has a title, type, due date, instructions, optional **PGN
  games** (upload, paste or drop a file; big files are split), a note per
  game, and **Coach feedback**.
- An assignment can go to one student or to a whole club group (each
  student gets their own copy, reviewed separately).
- The **Assignment library** keeps reusable assignments.
- Status: the coach assigns; the student marks it done; the coach reviews.

### Payments

All the money in one place.
- **Outstanding**, students overdue, received this month.
- **Balances:** charged, paid, balance and last payment for each student;
  overdue is anything older than the number of days set in Settings.
- **Income** by month for a chosen year (lessons, charged, received), with
  CSV downloads by month and of all payments.
- **Recent payments**, editable. **Record payment** picks the student.
- A payment that isn't linked to a lesson counts toward the oldest unpaid
  lessons.

### Settings

- **Coaching details:** name (and in Hebrew), currency, default fee, days
  before a balance counts as overdue, language, **How to pay** (shown to
  parents), the app link used in invite messages, the first day of the week.
- **Phone alerts:** turn alerts on for this device and **Send a test alert**
  (see Phone alerts below).
- **Account:** which email is signed in, Sign out.
- The sign-in screen has a **What is Rank Up?** link to the public page.
- **Running Rank Up** (the admin only — the first coach): a link to the **admin page** (`admin/`), where
  running the app is kept apart from the coach's own work. See "Admin page" below.
- **Useful links:** the sites shown to students and parents on their Practice
  page (suggested: Chess.com, Lichess, Lichess puzzles, ChessTempo, Chessable,
  Chess-Results, Israel Chess Federation). Add, edit, remove, or restore the
  suggested list.
- **Backup:** download all records as a file, or restore from one.
  - **Every night:** Supabase saves a copy of each coach's records at 00:00 UTC and keeps 30 days
    (table `backups`, set up by `supabase/schema.sql` with pg_cron). Settings lists the copies, newest first
    (5, then "Show all"), each with **Download**. A downloaded copy is the same kind of file as
    "Download backup", so "Restore from backup" reads it. Each coach can read only their own copies.
  - **Folder on this computer** (Chrome or Edge on a computer): **Choose a folder**, and the app saves
    `rank-up-backup-<date>.json` into it once a day, when the app is opened on that computer. The folder is
    remembered by that browser only. **Save now**, **Change folder**, **Stop**. Other browsers and phones
    see a line saying this needs Chrome or Edge on a computer.

### My chess

The coach's own profile, if there is one: the same tabs as a student,
without payments, for the coach's own rating, games and openings.

---

### Hiding bubbles
Every bubble in the coach's view has a **Hide** button on its title line. A hidden
bubble folds to its title line and stays where it is, with a **Show** button that
opens it again. The number tiles (Today, Payments, a student's overview and
payments) can be hidden too: the eye appears when the mouse is over a tile, and a
hidden tile keeps its title with **Show**. The main lists that make up a page
(Students, Assignments, Games, Model games, Books) can't be hidden.
What's hidden is saved in the settings, so it's the same on all the coach's
devices. Bubbles that need action (lesson requests, problems updating a student's
board, answers to declined moves) can't be hidden. Students and parents don't
have this.

### Accounts and codes
Only the coach sees which email a student or parent connected with. A code works
once; if a
second account tries a code that was already used, it says "This code was already
used" and explains to sign in with the email used on the other device, or ask for a
new code (a wrong code still says it wasn't recognised). The coach's Student app /
Parent app box shows the account's email ("Account: …"); for accounts connected
earlier it fills in the next time they open the app.

### Several coaches
Each coach has their own board: students, families, payments, settings, assignments, games, library, book
PDFs and nightly backups. No coach can see or change another coach's.
- A new account starts on the "Enter the code your coach gave you" screen. A coach taps **I'm a coach and
  have a coach code** under it and enters the coach code from the admin; their account then opens an empty
  coach board. A wrong or already-used coach code says so.
- Students and parents connect exactly as before, with the invite code from their own coach. The database
  works out which coach a code belongs to and gives the account to that coach only; a code no coach has is
  answered "not recognised" right away.
- Phone alerts: a coach can only send alerts to their own students and parents.
- The first coach (the admin) is the coach from before there were several; all their students and backups
  stayed theirs.

Deleting a connected student also disconnects their app (as **Disconnect** does). A connected account whose
student or family is no longer on the coach's board is disconnected by the coach's app a minute after it opens.

### Book PDFs
On a student's Books tab the coach can **Attach PDF** to a book (up to 50 MB). The
book then shows the file with **Open PDF**, **Replace** and **Remove**; the student
(and their parent) see **Open PDF** only. Files live in Supabase Storage (private
"books" folder, set up by `supabase/schema.sql`) as `<student id>/<book id>.pdf`;
only the coach and that student or parent can open them, through a link that works
for an hour. A student's own book changes never touch the PDF. Deleting the book
deletes its PDF.

A **player without a coach** attaches PDFs to their own books the same way (**Attach PDF**, **Open PDF**,
**Replace**, **Remove** on their Books tab); on a parent's board the parent attaches and the child opens. When the
player connects to a coach, the coach's app copies each book's PDF into the coach's own files, so the book opens as
before (and is the coach's to replace or remove from then on). If a PDF can't be copied, the book says which one,
so the coach can attach it again. The admin's **Delete the copy** also deletes the PDFs of their old player board.

### Book library
On the Students page, the **Book library** bubble keeps the coach's own books: title,
author, topic, pages, notes and a PDF (stored as `library/<id>.pdf`). **Give to…** adds a
book to one student or a whole club group, and a student's **Add book** form has **From
your library**. Either way the student gets the book's details and their own copy of
the PDF (`<student id>/<book id>.pdf`), so it opens like any book PDF. A student who
already has the book isn't given it twice. Deleting a book from the library keeps the
students' books and PDFs. Students never see the library.

## Admin page (`admin/`)

Only the admin account sees anything here (the database rules make sure of it); it uses the app's sign-in,
so open the app first. Hebrew or English, as in the app. Three tabs:

- **Access requests:** everyone who sent the form on the public page (`welcome/`): a coach, a player, or a
  player's parent. Each shows name, phone, email, city, date, (for coaches) what they teach and how many
  students, and their note. The admin sets a **status** (New, Contacted, Code sent, Joined, Not interested)
  and writes **notes**; filters show Open (not joined or not interested), All, or one status. **WhatsApp**
  opens a chat. **Send coach code** (coaches) makes a coach code for them, marks the request **Code sent**
  and shows the message to send; once the code is used the request turns **Joined** by itself. **Remove**
  deletes the request.
- **Codes:** coach codes. **Make a coach code** (with an optional note of who it's for) shows a ready
  message to send: open the app, create an account, tap **I'm a coach and have a coach code** and enter the
  code. Each code works once, even if the account that used it is deleted later. A code is **Not used yet**
  (with **Copy message** and **Remove**), **Used by** an account's email and date, or used by an account
  that was since deleted (**account removed**, with **Remove**). See "Several coaches" below.
- **Coaches:** every coach who joined, with name, email, join date and number of students (your own row is
  marked **Your account**). **Remove** on another coach asks what happens to their data: **Keep them** takes
  away only their coach access (their students and records stay, and a new coach code brings them back), or
  **Delete their account and everything in it** (after a second confirmation) deletes their account,
  students, lessons, payments and backups and disconnects their students and parents.

## Players (without a coach)

A player follows their own chess with no coach. They get a **player code** from the admin (Admin page →
**Codes** → **Make a player code**, or **Send player code** on a player's request), create an account and tap
**I'm a player and have a player code** on the sign-in screen.

- The first time, **Welcome to Rank Up** asks for their name (and optionally a Hebrew name, year of birth,
  FIDE and Israel Chess Federation numbers). **My profile** on Home changes it later; with a player number
  the rating fills in by itself (and is checked once a month).
- **Phone alerts:** **📱 Alerts** on Home turns them on for that phone. With no coach's app to send reminders, the
  database sends them every hour through the `push` function (`supabase/player-alerts.sql`): at 17:00 a practice
  reminder after 2 days without practice (then every 2 days), and at 19:00 the evening before a tournament or a task
  due (Israel time). On a parent's board the parent hears about the child ("Maya hasn't practiced for 2 days") and the
  child gets their own; practice the child sent counts even before the parent's app takes it in. Each reminder is
  sent once (remembered on the board as `alerts`).
- **Rating:** with a FIDE or ICF number the rating is fetched when the profile is saved and once a month after
  ("Rating updated — 1650 FIDE"; a number that can't be read says so). On **Progress**, the Rating card says where
  it comes from, with **Check now**; without a number, **Add rating** records one by hand (FIDE, FIDE Rapid, FIDE
  Blitz, ICF, Online, or one of the Lichess / Chess.com lists), and the first one sets which list is theirs.
- **Online ratings, by themselves:** with a Lichess or Chess.com username in Useful links, Supabase adds the
  Lichess Rapid, Blitz and Classical and Chess.com Rapid and Blitz ratings every morning (06:35 Israel time, and at
  once for a new username), one entry per list a month, from the sites' public data. Provisional or unplayed lists
  are skipped. A player with no FIDE or ICF rating sees the latest online one on Home's rating tile. This works for
  coaches' students too: the ratings go into the coach's records and show in the student's rating history.
- **When do you play best?** Each morning Supabase also reads the player's Lichess and Chess.com games of the last 3
  months (bullet, blitz, rapid; classical counts as rapid) and keeps only the totals: games and points for each hour
  of the day they started, Israel time. The games themselves are not imported. The Games tab shows a bar per hour
  (score %, number of games), the best and worst hour among hours with 5 games or more, and a switch between All,
  Rapid, Blitz and Bullet. The coach sees it on the student's Games tab ("When does Maya play best?"), the student and
  parent on theirs; with no online games it doesn't show. A player's Progress shows practice sessions
  instead of lessons, and no coach goals or recent lessons.
- They use the student app: Home, **Tasks**, Practice (practice, fitness, sleep, books), Games (games and
  tournaments) and Progress. There's no Schedule, no lesson requests, no payments and nothing from a coach.
  Home's first tile is their **next tournament**.
- **Tasks:** **New task** (title, type, due date, details); **Mark done** finishes it (no coach to review).
- Everything they log is saved straight away in their own records (kept like a coach's, with one student:
  themselves), so it has nightly backups too. The admin page lists them under **Accounts** as **Player**.
- **Young players — the parent first.** The parent gets the player code (on the admin page, **Send player code**
  on a parent's request sends a message about setting it up for their child), signs up, and in **Who is this
  account for?** chooses **My child**. Home then reads "<child>’s board" with **The player's own sign-in**:
  **Send an invite** makes a code and a message for the child. The child creates their own account and enters
  the code (the welcome screen says "the code your coach (or your parent) gave you"). The child uses the student
  app with no coach parts (no Schedule, lesson requests, updates or coach names); their practice, games and
  tasks reach the parent's board when the parent's app is open, like a coach's. The parent sets the tasks; when
  the child marks one done it shows Done, and the parent's board finishes it.
- **More than one child.** On a parent's board, Home has **Another child playing chess? → Add a child** (name,
  Hebrew name, year of birth, FIDE/ICF numbers). Each child gets their own board on the same account — their own
  practice, games, tasks, tournaments, books, rating and tips — and their own sign-in code (**Send an invite** on
  their board). With two or more, the menu has a child picker (the choice is remembered on that device) and Home
  has **Your children**, with each child's sign-in and a link to switch. **Profile → Remove this child** deletes
  that child's board and disconnects their sign-in (only while another child is left). Phone alerts come for each
  child (marks kept per child as `alerts.kids`). **Connect to a coach** with several children sends every child's
  history; the coach's family should have all of them (the coach's app matches each by name).
- **Your data** (bottom of **Progress**): **Download a backup** saves everything on the board as one file (on a
  parent's board, every child) — the same file as a coach's backup, without book PDFs — and says when it was last
  downloaded. Under **Every night** are the nightly copies (players get them like coaches, kept 30 days), each
  with **Download**.
  **Close my account** (same card) deletes the account for good after they type **DELETE** (or **מחיקה**): the
  board (every child's on a parent's board), book PDFs, nightly copies and phone alerts. Children's own sign-ins
  are disconnected (their app says access was closed); the player lands on the sign-in screen with "Your account
  and everything on it were deleted." Runs `public.close_player()` (`supabase/close-player.sql`, once); only a
  player's account can close itself this way, not a coach's or a student's.
- **Tips:** Home has a **Tips** card (up to 3, the most pressing first), worked out from what they log, no AI:
  a gap in practice, a tournament within a week, games not analysed yet, tasks past their date, an area left
  alone for 2+ weeks (endgames, tactics, calculation), a month spent almost all on one topic, puzzle accuracy
  (too low → easier puzzles, very high → harder ones) and practice streaks. The child and the parent both see it;
  coach boards don't. On a parent's board they talk about the child by name ("Maya hasn't practiced for 5 days").
- **Connect to a coach.** When a player starts with a coach, the coach adds them like any student (Students →
  New student → **Invite to the app**) and gives them the code. On Home, **Have a coach?** → **Connect to a coach**
  → enter the code. Everything they logged (practice, workouts, sleep, books, tournaments, games, tasks, ratings,
  FIDE/ICF numbers) moves to the coach's records, and their app becomes the coach's student app. On the coach's
  side it arrives when the coach's app is open; the student's page says **From their own board**. Whatever the
  coach had already entered stays as it was. A wrong code changes nothing.
  - **A parent's board:** the coach adds the child (or children) and makes a **family** for the parent, as today. The parent
    enters the **family code** ("Maya's coach" on Home) and becomes the parent account with the coach; the child
    enters their own student code in their app (**Have a coach?** shows there too). Both can send the history —
    the coach's records take each entry once.
  - The old player board stays in the database as a **hidden copy**. On the admin page, **Accounts** shows them as
    **Moved to a coach**, with **Delete the copy** (their account and link to the coach stay).

## 2. Student view

Menu: **Home · Tasks · Practice · Games · Progress · Schedule**. At the top:
**Request a lesson** and **🔔 Notifications**. Menu items show a count of
new things.

### Home
- Greeting, and when the coach's app last updated the board (if changes are
  still waiting, it says so).
- Tiles: next lesson, assignments to do, practice minutes this week, rating.
- **Answer needed:** when the coach declined a lesson move, the student
  chooses: keep the lesson, cancel it, or ask for another time.
- **New lesson time:** when the coach proposes a new time, the student (or a parent) sees the old
  and new time with **Confirm** and **Can't make it** (with an optional note). The lesson in
  Coming up shows **New time proposed** with **Answer**.
- **Practice check-in:** after 2 days without practice: "What's going on?".
  The student logs practice, or answers (busy with school, sick, short
  break, something else). It asks again every 2 days without practice.
- **Medals:** the current practice and fitness medal, with a warning inside
  the badge when a streak is in danger ("Practice today to keep your
  streak", "N more workouts this week to keep your streak").
- On a tournament day: a reminder to log last night's sleep.
- **Updates:** what changed in the last 2 days (new assignments, feedback,
  lessons, notifications…), marked **New**.
- **Coming up:** lessons (with "Can't make it?"), club classes, tournaments,
  and requests waiting for the coach.
- **Assignments** to do.

### Tasks
Assignments split into **To do** and **Done**. Opening one shows the
instructions, the games on a board and the coach's feedback; the student
marks it done.

### Practice
- **Daily practice:** log practice (tactics, game analysis, openings,
  reading…), see the week and the streak.
- **Fitness:** log workouts (quick log for the usual ones), see the weekly
  goal, the group challenge and sleep before tournaments.
- **Reading:** books, logged by page range ("pages 40–55"), with the bar of
  read sections.
- **Useful links** (under Daily practice): the coach's list of sites, each with
  the student's username there. The student adds or changes their username;
  on Chess.com and Lichess it links to their profile. The coach sees and edits
  the same cards on the student's Practice tab; parents see them read-only.
  **Change order** lets the student put the sites they use most at the top
  (↑ ↓ on each card); each student keeps their own order.
- **Lichess puzzles, added by themselves:** with a Lichess username in Useful links, the student's (or player's)
  app reads Lichess's public activity when it opens and every 30 minutes, and adds one practice entry per day and
  kind for the last 7 days: rated puzzles (tried, solved, puzzle rating after), Puzzle Storm, Racer and Streak (runs
  and best score). Minutes are estimated (about 1 a puzzle, 5 at least; Storm 3, Racer 2, Streak 5 a run) and shown
  as "≈ 25 min" until edited. Each entry is marked **auto**; the coach gets it like anything else the student logs.
  Today's entry grows as they keep solving, unless they edited it; one they delete isn't added back (remembered on
  the record as `liGone`, so not by another device or the hourly job either); a day they logged Lichess puzzles by
  hand is left alone. Daily practice says which username it reads and when, with **Check now**; without a username
  it offers **Add Lichess username**. **Every hour, also with no app open** (once set up: `supabase/lichess-sync.sql`
  and the `lichess` Edge Function), Supabase does the same for every active record with a Lichess username: a
  student with the app gets the entries in their outbox, as if their app had sent them (they see them at once; the
  coach's app takes them in when it opens); a player's board, or a student without the app, gets them straight in
  the record. Both make the same entries, so nothing is added twice. Chess.com doesn't publish a puzzle history, so
  its puzzles still need logging by hand.
- **Medals** (Pawn → Knight → Bishop → Rook → Queen → King):
  - practice: days in a row with practice (3 / 7 / 14 / 30 / 60 / 100), up to
    today, or up to yesterday while today has none yet; a missed day ends the
    streak. A practice entry with 0 minutes doesn't count (nor for the check-in,
    Needs attention or reminders);
  - fitness: weeks in a row at the weekly goal, in workouts and/or minutes
    (2 / 4 / 8 / 12 / 20 / 30). Each week is judged by the goal it had: a new
    goal counts from this week on (kept as `fitGoals` with the week it starts);
  - Home shows the streak now; **My medals** (on Progress) keeps every medal
    earned (the best streak ever), with "Now", "Best" and how far the next is.

### Games
- **Tournaments:** add tournaments, rounds, results.
- **Find tournaments:** what the coach recommended first, then the tournaments that fit their rating (the Israeli
  rating when they have one, otherwise their main rating), then the ones whose limits aren't listed; the rest under
  "Show the ones for other ratings". **Add to my tournaments** opens the tournament form filled in (name, club,
  dates — a weekly event's dates as its rounds — rounds and time control). A parent sees the list without Add;
  a player without a coach sees the federation's calendar by their own rating.
- **My games:** add games or import PGN, mark analysis progress.
- **Model games** and **Openings** (the opening lines, shown first, and how
  they score in the student's games; pressing an opening opens its games).

### Progress
Rating chart, practice per week, what the practice went on, tactics and
puzzle bests, recent lessons, goals, assignments and reading.

### Schedule
The student's lessons, club classes, tournaments, assignment due dates and
own training. **Plan training** adds the student's own training sessions.

### Payments (only if the coach turns it on)
The same page parents get: balance, statement, how to pay, and "I've made a
payment" to report a payment for the coach to confirm.

### Request a lesson
Pick a day and a start time inside the coach's free time (times already
booked by others are hidden), the length, in person or online, and a note.
Times with a place say so ("18:00 · At the club", "20:00 · Online"); for those
there's no in person / online choice. Clicking inside the calendar's free time
opens the request at that time.
For an existing lesson: cancel it, move it to another time, or switch it
between in person and online. Every request waits for the coach's approval.

### Notifications
The 🔔 button shows a count of unread notifications. The window lists them;
**Mark read** removes one, and the coach sees that it was read. Below the
list, **Turn on phone alerts** (see Phone alerts below).

---

### A student with two coaches
A student can work with more than one coach (up to 5) in one app. The other coach adds them as a student and
gives them an invite code; on Home, **Working with another coach too? → Add a coach** (or **Your coaches → Add a
coach**) takes the code, with **Send them what you logged so far** (their own practice, games, tournaments,
fitness, sleep and books, never another coach's entries, tasks or book PDFs).
- One app: Home, Schedule and Tasks show every coach's lessons, requests and tasks, each marked "with Raem" /
  "from Dana". **Request a lesson** asks which coach first; **Payments** has one tab per coach; Progress shows
  each coach's goals with their name.
- What the student logs (practice, games, tournaments, fitness, sleep, books, training, openings) goes to every
  coach they share with; **Your coaches** has a **Share** tick per coach to stop it. A lesson, task, request or
  notification goes back only to its own coach.
- Each coach keeps their own record of the student, as before, and sees only the other coach's name: the student's
  Student app box says **Also works with: Dana Cohen**. No coach sees another's lessons, tasks, notes or payments.
- **Parents too:** a parent whose child has another coach asks that coach for a **family code**; on Home, **Does your
  child have another coach too? → Add a coach**. The parent app then shows each child once (a child with two coaches
  is matched by name), with every coach's lessons, requests and payments, each marked with its coach; a brother or
  sister who only has one of the coaches appears too. Requests, answers and payment reports go to the right coach,
  for the child as that coach knows them. The Home balance says whose it is; Payments has a tab per coach. Each
  coach's Parent app box shows **Also works with** the other coach.
- Technical: each coach is one link (`portal/<account>` for the first, `portal/<account>.2` … `.5` for more),
  each with its own board and messages; run `supabase/two-coaches.sql` once, and update the `push` function so
  phone alerts from a second coach reach the student.

## 3. Parent view

The same pages as the student, for one child at a time; a family with
several children picks the child at the top. Differences:

- Home is titled "*Name*'s board" and has a **Balance** panel: amount to pay
  or in credit, overdue days, charges not made yet (e.g. booked tournament
  assistance), last payment, **How to pay**, and **I've paid** to report a
  payment to the coach: they tick every lesson it covers (the amount adds itself up; none ticked is towards the
  balance). Ticked lessons show **Waiting for** the coach until confirmed, and aren't offered again meanwhile.
- An extra **Payments** page: the statement for the last two years, how to
  pay, what's coming up.
- **Read only**, except for: requesting, cancelling or moving lessons,
  answering a declined move or a new lesson time, reporting a payment, and marking notifications
  read. Parents don't log practice, workouts, games or books, and get no
  practice check-in.
- Club-only students have no parent app.

---

## Phone alerts

Alerts on the phone (push notifications), even when Rank Up is closed.

- **Who turns them on:** each student and parent, on each device, from the
  🔔 window (**Turn on phone alerts**). The coach can turn them on in
  Settings to send a test alert. Signing out turns them off on that device.
- **iPhone:** alerts work only from the Home Screen app (Share → Add to Home
  Screen, then open Rank Up from there). Android and computers work in the
  browser.
- **What sends an alert** (to the student and/or the parent, in the language
  their app is in, titled with the coach's name):
  - a new notification from the coach (not an edit);
  - an answer to a lesson request: approved, declined, a move that doesn't
    work (asks them to choose), a cancellation;
  - a new time the coach proposed for a lesson ("Open Rank Up to confirm");
  - a lesson the coach moved (time, day, or in person/online), cancelled, or
    added in the next 2 weeks. Lessons planned automatically by a weekly
    slot don't alert. More than 2 changes at once become one alert;
  - students only: the practice check-in, when they reach 2 days without
    practice, then every 2 days, between 8:00 and 21:00.
- **How:** alerts are sent by the coach's app when it updates the boards
  (like everything else students see), through the Supabase function `push`.
  If the coach's app isn't open, alerts go out the next time it is.

---

## 4. How the views connect

**The coach's records are the source of truth.** Students and parents never
change them directly.

1. **Coach → student/parent.** The coach's app writes a copy of each linked
   student's board (and each family's) to the student's account: lessons,
   assignments, games, ratings, goals, shared notes, free time, club classes,
   notifications, and for parents the balance and statement. It is updated
   when something changes and every 30 minutes while the coach's app is open.
   Private things stay out: coach notes (unless shared), lesson notes (unless
   shared), the tournament assistance price, other students.
2. **Student/parent → coach.** What a student or parent does (log practice,
   add a game, request a lesson, report a payment, mark a notification read…)
   is sent as a message to the coach's app. Their own screen shows it right
   away. The coach's app takes it in **the next time the coach opens Rank
   Up**, checks it is allowed, and adds it to the records; until then the
   student sees "N changes waiting for your coach's app".
3. **What each side may change:**

| | Coach | Student | Parent |
|---|---|---|---|
| Lessons | Plan, move, cancel, mark done | Request, cancel, move (needs approval) | Same as student |
| Practice, fitness, sleep, books, own training | Yes | Yes (deletes only their own) | No |
| Games, tournaments, openings | Yes | Yes | No |
| Assignments | Create, review, feedback | Mark done | No |
| Payments | Record, edit, charge, show to a student | Report "I've paid", if shown their payments | Report "I've paid" |
| Notifications | Send | Read | Read |
| Goals, notes, profile | Yes | No | No |

4. **Linking.** The coach creates an invite code on the student's page
   (Student app or Parent app panel) and sends the invite message. The
   student or parent signs up at the app link and enters the code; the
   coach's app links that account and deletes the code. **A code works
   once:** another device must sign in with the same email and password.
   Disconnecting stops access; the records stay with the coach.
5. **Ratings** from FIDE and the Israeli Chess Federation are fetched by the
   coach's app once a month, and appear for the student too.

---

## 5. Where things live (technical)

- The whole app is `index.html`. Data is in Supabase (one `docs` table with
  access rules, see `supabase/schema.sql`).
- Coach records: `data/users/<coach>/…`. Each student or parent account:
  `portal/<account>` (link status, language, read marks, and `coach` — whose account it is, set by the
  database from the invite code, never by the app), `…/view/*` (the copy
  of the board), `…/inbox/*` (changes waiting for the coach's app).
- Student changes are applied by `applyOp`; the lists a student may edit are
  `PORTAL_KEYS`, and a parent's allowed changes are `PARENT_OPS`. What a
  student's copy contains is built by `studentView` (and `familyDocs` for
  parents).
- Phone alerts: `supabase/functions/push` sends them; it keeps its own
  signing keys (`push_keys`) and each device's address (`push_subs`), tables
  the app itself can't read. The coach's app decides what to send
  (`boardAlerts`, comparing each board before and after it's written, and
  `checkinAlerts`). `sw.js` shows the alert and opens the app when tapped.
- Coaches and players: table `coaches` (`is_admin` marks the first coach; `kind` is `coach` or `player`, from
  the code they joined with — `coach_codes.kind`; run `supabase/player-accounts.sql` once to turn this on), coach codes in `coach_codes`, joining
  through `become_coach(code)`. The admin lists them with `coach_list()` and removes one with
  `remove_coach(id, wipe)` (run `supabase/remove-coach.sql` once to turn this on). The access rules give each coach only `data/users/<their id>/…` and the
  portal accounts marked with their id.
- Publishing: work happens on a branch; merging into the `live` branch
  publishes to GitHub Pages.
