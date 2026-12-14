/* =========================================================================
   ALL PAGE COPY AND DEMO DATA LIVES HERE.
   Edit text in this file; the section components only lay it out.
   People, scores and schedules are fictional demo data (not client data).
   ========================================================================= */

export const site = {
  brand: 'Khelo Tech',
  product: 'Tournament Management System',
  contactEmail: 'growth@khelo.tech',
  contactPhone: '8810506576',
  demoHref: 'mailto:growth@khelo.tech?subject=TMS%20demo%20request',
  proposalHref: 'mailto:growth@khelo.tech?subject=TMS%20proposal%20request',
  privacyHref: 'https://khelo.tech/privacy-policy',
}

/* ---- Nav + journey rail ------------------------------------------------- */
export const navLinks = [
  { label: 'How it works', href: '#journey' },
  { label: 'Formats', href: '#formats' },
  { label: 'Scheduling', href: '#scheduling' },
  { label: 'Scoring', href: '#scoring' },
  { label: 'Reports', href: '#reports' },
]

/** The 7 journey steps. `section` is the id of the section that tells that step. */
export const journeySteps = [
  { n: '01', title: 'Enter', line: 'Athletes and teams enter with profiles they already have.', section: 'athlete' },
  { n: '02', title: 'Set up', line: 'Pick sport, events, age groups, venues and format.', section: 'formats' },
  { n: '03', title: 'Draw', line: 'Seeded or random draws, byes placed for you.', section: 'formats' },
  { n: '04', title: 'Schedule', line: 'Every match placed across courts, clash-free.', section: 'scheduling' },
  { n: '05', title: 'Score', line: 'Officials score at courtside. Winners advance.', section: 'scoring' },
  { n: '06', title: 'Rank', line: 'Standings, medal tally and rankings update.', section: 'scoring' },
  { n: '07', title: 'Report', line: 'Final results and reports, ready to export.', section: 'reports' },
]

/* ---- 1. Hero ------------------------------------------------------------ */
export const hero = {
  eyebrow: 'Tournament Management System · ATOM™',
  titleA: 'Run the whole tournament.',
  titleB: 'First entry to final ranking.',
  lead: 'Entries, draws, schedules, scores and rankings on one platform. Change one thing and everything else updates.',
  primaryCta: 'Book a demo',
  secondaryCta: 'See how it works',
  panelTitle: 'State Championship · Women’s Singles',
  panelBadge: 'Day 2 live',
  bracket: {
    semis: [
      { a: 'A. Sharma', b: 'M. Iyer', score: '21-17, 19-21, 21-18', winner: 'a' },
      { a: 'K. Singh', b: 'P. Das', score: '21-19, 18-21, 21-16', winner: 'a' },
    ],
    final: { a: 'A. Sharma', b: 'K. Singh', label: 'Final · Court 1 · 16:00' },
  },
  floatCards: [
    { label: 'Court 3 free in 5 min', sub: 'Next players notified' },
    { label: 'A. Sharma', sub: 'State rank ▲2 to #2' },
  ],
}

/** Keep these four metrics exactly as written (agreed copy). */
export const metrics = [
  { value: 80, prefix: '60-', suffix: '%', label: 'less manual coordination' },
  { text: 'Zero', label: 'dependence on spreadsheets' },
  { value: 3, suffix: 'x', label: 'faster tournament turnaround' },
  { value: 100, suffix: '%', label: 'data visibility' },
]

/* ---- 2. Problems: what breaks when tournaments scale -------------------- */
export const problems = {
  eyebrow: 'What breaks when tournaments scale',
  title: 'Small events survive on spreadsheets. Big ones don’t.',
  payoff: 'One system. Every match, every athlete, every ranking.',
  dashboardTitle: 'State Championship · Day 2',
  items: [
    { key: 'schedule', pain: 'Schedules clash', painLine: 'Two matches on one court. Found at 10:40, on match day.', fix: 'Clash-free schedule, checked before it is published' },
    { key: 'sheet', pain: 'Spreadsheets break', painLine: 'One wrong formula and the points table is gone.', fix: 'Standings calculated for you, every time' },
    { key: 'docs', pain: 'Three versions of the truth', painLine: 'Results_FINAL, results_FINAL(1), results_v2.', fix: 'One live results page everyone sees' },
    { key: 'rounds', pain: 'Rounds lose data', painLine: 'Winners copied by hand into the next round.', fix: 'Winners advance on their own' },
    { key: 'ranking', pain: 'Rankings go stale', painLine: 'Results never reach the ranking list.', fix: 'Rankings update the moment a result is saved' },
    { key: 'athlete', pain: 'Athletes lose their history', painLine: 'Same athlete, three records, no performance trail.', fix: 'One athlete, one record, a growing career history' },
  ],
}

/* ---- 3. One athlete, one record ---------------------------------------- */
export const athlete = {
  name: 'Aditi Sharma',
  meta: 'U-19 · Badminton · Dehradun',
  initials: 'AS',
  eyebrow: 'One athlete, one record',
  title: 'Athletes arrive ready. They leave with a record.',
  lead: 'Follow one athlete through a tournament. Every step adds to the same profile, so nothing is typed twice and nothing gets lost.',
  platformNote: 'Profiles come from ATOM™, Khelo Tech’s sports platform. Your athletes register once and enter any tournament with it.',
  stops: [
    { title: 'Already on the platform', line: 'Verified profile, club and date of birth.', chip: 'Profile verified' },
    { title: 'Entered', line: 'Eligibility checked automatically.', chip: 'U-19 eligible ✓' },
    { title: 'Played', line: 'Every result stamped as it happens.', chip: 'QF W · SF W · F L' },
    { title: 'Ranked', line: 'State ranking moves with the results.', chip: 'State rank #4 → #2' },
    { title: 'Tracked', line: 'Performance builds across seasons.', chip: 'Win rate 68% → 74%' },
  ],
  /** Season win-rate trend used by the sparklines (fictional). */
  trend: [52, 58, 55, 63, 68, 74],
}

/* ---- 4. Journey overview ----------------------------------------------- */
export const journey = {
  eyebrow: 'End to end',
  title: 'One tournament, seven steps, no hand-offs.',
  lead: 'Every step feeds the next. Select a step to jump to it.',
}

/* ---- 5. Formats -------------------------------------------------------- */
export type FormatKey = 'single' | 'double' | 'roundrobin' | 'league' | 'swiss' | 'groupsko' | 'hybrid' | 'heats'
export const formats = {
  eyebrow: 'Formats',
  title: 'Whatever your sport plays, we run it.',
  lead: 'Pick a format or chain stages together, such as groups followed by knockouts.',
  extras: ['Seeded or random draws', 'Automatic byes', 'Bronze medal match', 'Your own round names', 'Multi-stage qualification'],
  items: [
    { key: 'groupsko', name: 'Groups + knockout', desc: 'Group games first, then the best advance to a bracket.', best: 'Championships and Games' },
    { key: 'single', name: 'Single elimination', desc: 'Lose once and you are out. The quickest route to a winner.', best: 'Large fields, few days' },
    { key: 'double', name: 'Double elimination', desc: 'A second chance through the lower bracket.', best: 'Combat sports, esports' },
    { key: 'roundrobin', name: 'Round robin', desc: 'Everyone plays everyone in their group.', best: 'Fair comparison, small groups' },
    { key: 'league', name: 'League', desc: 'A season-long points table, home and away.', best: 'Clubs and franchise leagues' },
    { key: 'swiss', name: 'Swiss', desc: 'Players meet others on the same score. No one is knocked out.', best: 'Chess, big fields, few rounds' },
    { key: 'hybrid', name: 'Hybrid', desc: 'Chain stages your way with your own qualification rules.', best: 'Federation structures' },
    { key: 'heats', name: 'Heats and leaderboard', desc: 'Many athletes at once, ranked by time or distance.', best: 'Athletics, swimming, cycling' },
  ] as { key: FormatKey; name: string; desc: string; best: string }[],
}

/* ---- 6. Auto-scheduling ------------------------------------------------ */
export const scheduling = {
  eyebrow: 'Auto-scheduling',
  title: 'A full day’s schedule in one click.',
  lead: 'Same 16 matches, same 4 courts. Watch the clashes disappear, the day get shorter, and a late match handled without a phone call.',
  chapters: [
    { key: 'manual', label: 'Manual plan', caption: 'Planned by hand: double-booked courts, players called back with no rest, empty courts mid-day.' },
    { key: 'auto', label: 'Auto-schedule', caption: 'One click: no clashes, rest built in, every court used, the day ends hours earlier.' },
    { key: 'late', label: 'Running late', caption: 'M6 overruns by 25 minutes. Court 2 re-flows and the affected players are told.' },
  ] as { key: 'manual' | 'auto' | 'late'; label: string; caption: string }[],
  legendNote: 'Demo day: 16 matches (M1 to M16), 16 players (A to P), 60-minute matches, minimum 30 minutes rest between a player’s matches.',
  notification: {
    app: 'Khelo Tech · TMS',
    title: 'Court 2: clear the court',
    body: 'M6 is running 25 min late. M10 (E v G) now 11:30, M14 (M v O) now 12:30. Players and officials notified.',
  },
  features: [
    { icon: 'moon', title: 'Rest built in', line: 'Set a minimum recovery time. No one is called back too early.' },
    { icon: 'flag', title: 'Officials covered', line: 'Assign officials match by match without double-booking anyone.' },
    { icon: 'hand', title: 'You stay in control', line: 'Move any match by hand. Conflicts are flagged the moment you drop it.' },
  ],
}

/** Demo matches. Times are minutes after 09:00. Players are single letters. */
export type Match = { id: string; players: [string, string] }
export type Placement = { court: number; start: number; dur: number }

export const scheduleMatches: Match[] = [
  { id: 'M1', players: ['A', 'B'] }, { id: 'M2', players: ['C', 'D'] }, { id: 'M3', players: ['E', 'F'] }, { id: 'M4', players: ['G', 'H'] },
  { id: 'M5', players: ['I', 'J'] }, { id: 'M6', players: ['K', 'L'] }, { id: 'M7', players: ['M', 'N'] }, { id: 'M8', players: ['O', 'P'] },
  { id: 'M9', players: ['A', 'C'] }, { id: 'M10', players: ['E', 'G'] }, { id: 'M11', players: ['B', 'D'] }, { id: 'M12', players: ['F', 'H'] },
  { id: 'M13', players: ['I', 'K'] }, { id: 'M14', players: ['M', 'O'] }, { id: 'M15', players: ['J', 'L'] }, { id: 'M16', players: ['N', 'P'] },
]
const h = (court: number, hour: number, dur = 60): Placement => ({ court, start: hour * 60, dur })

/** Hand-made plan: deliberately has clashes, back-to-back players and gaps. */
export const manualPlan: Placement[] = [
  h(0, 0), h(0, 0), h(1, 1), h(2, 0), h(1, 3), h(3, 2), h(0, 3), h(2, 4),
  h(0, 1), h(1, 4), h(3, 4), h(2, 6), h(0, 5), h(0, 5), h(3, 7), h(1, 7),
]
/** Auto plan: round 1 in the first two hours, round 2 after a full hour's rest. */
export const autoPlan: Placement[] = [
  h(0, 0), h(1, 0), h(2, 0), h(3, 0), h(0, 1), h(1, 1), h(2, 1), h(3, 1),
  h(0, 2), h(1, 2), h(2, 2), h(3, 2), h(0, 3), h(1, 3), h(2, 3), h(3, 3),
]
/** Auto plan after M6 (Court 2) overruns by 25 min; Court 2 re-flows. */
export const latePlan: Placement[] = autoPlan.map((p, i) => {
  if (i === 5) return { ...p, dur: 85 } // M6 runs to 11:25
  if (i === 9) return { ...p, start: 150 } // M10 moves to 11:30 (5 min to clear the court)
  if (i === 13) return { ...p, start: 210 } // M14 moves to 12:30
  return p
})
export const scheduleConfig = { courts: 4, dayStart: 9, dayHours: 8, minRest: 30, lateMatchIndex: 5, movedMatchIndices: [9, 13] }

/* ---- 7. Scoring -------------------------------------------------------- */
export const scoring = {
  eyebrow: 'Scoring',
  title: 'Scored once at courtside. Updated everywhere.',
  lead: 'Follow one result from the official’s phone to the athlete’s profile.',
  unitsLabel: 'Scores any sport:',
  units: ['21-18 · sets and points', '2-1 · goals', '10.42 s · time', '6.45 m · distance', '8.7 · judges’ marks'],
  steps: [
    { title: 'Entered at courtside', line: 'The official scores from their own phone. Every entry is signed and timed.' },
    { title: 'The bracket moves on', line: 'The winner is placed in the final. Nobody copies a name by hand.' },
    { title: 'Standings recalculate', line: 'Points, game difference and your tie-break rules, applied instantly.' },
    { title: 'The public sees it live', line: 'Results screen and medal tally update for teams, fans and media.' },
    { title: 'The athlete keeps it', line: 'The result, ranking change and trend land on the athlete’s profile.' },
  ],
  match: { label: 'Semi-final 1 · Court 1', a: 'A. Sharma', b: 'M. Iyer', sets: [[21, 17], [19, 21], [21, 18]], official: 'Entered by R. Mehta (umpire) · 11:42' },
  standingsTitle: 'Team event · Group A standings',
  standingsBefore: [
    { team: 'Dehradun', p: 3, w: 2, pts: 6 },
    { team: 'Haridwar', p: 3, w: 2, pts: 6 },
    { team: 'Nainital', p: 3, w: 1, pts: 3 },
    { team: 'Almora', p: 3, w: 1, pts: 3 },
  ],
  standingsAfter: [
    { team: 'Haridwar', p: 4, w: 3, pts: 9 },
    { team: 'Dehradun', p: 4, w: 2, pts: 6 },
    { team: 'Almora', p: 4, w: 2, pts: 6 },
    { team: 'Nainital', p: 4, w: 1, pts: 3 },
  ],
  tieNote: 'Dehradun and Almora level on 6 pts. Decided by head-to-head.',
  medals: [
    { district: 'Dehradun', g: 12, s: 9, b: 10 },
    { district: 'Haridwar', g: 9, s: 11, b: 7 },
    { district: 'Nainital', g: 7, s: 6, b: 6 },
  ],
}

/* ---- 8. Rankings and reports ------------------------------------------ */
export const reports = {
  eyebrow: 'Rankings and reports',
  title: 'Answer the hard questions before anyone asks.',
  lead: 'Standings, rankings and reports build themselves while the tournament runs. Export them for your federation, sponsors or ministry.',
  ranking: {
    title: 'Season ranking · Women’s Singles U-19',
    rows: [
      { rank: 1, name: 'K. Singh', events: 7, pts: 4820, move: 0 },
      { rank: 2, name: 'A. Sharma', events: 6, pts: 4715, move: 2 },
      { rank: 3, name: 'M. Iyer', events: 5, pts: 3990, move: -1 },
      { rank: 4, name: 'P. Das', events: 6, pts: 3640, move: -1 },
    ],
    loopNote: 'Rankings seed your next draw',
  },
  participation: { title: 'Who took part?', sub: 'Entries by age group', rows: [{ label: 'Under 14', v: 82 }, { label: 'Under 17', v: 64 }, { label: 'Under 19', v: 57 }, { label: 'Senior', v: 41 }] },
  venues: { title: 'Were venues used well?', sub: 'Court hours used vs available', rows: [{ label: 'Indoor hall', v: 92 }, { label: 'Outdoor courts', v: 74 }, { label: 'Practice arena', v: 38 }] },
  exports: { title: 'Ready to send', items: ['Final results', 'Medal tally', 'Participation report', 'Venue usage'] },
}

/* ---- 9. Final CTA ----------------------------------------------------- */
export const cta = {
  titleA: 'Your next tournament,',
  titleB: 'without the chaos.',
  lead: 'Tell us your sport, format and number of entries. We’ll show you your tournament on TMS.',
  primary: 'Book a demo',
  secondary: 'Request a proposal',
}
