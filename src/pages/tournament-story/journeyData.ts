/** Fictional demo clubs and results. Never presented as client or live event data. */
export type JourneyTeam = { id: string; name: string; short: string; monogram: string; group: 'A' | 'B' }
export type JourneyResult = { id: string; home: string; away: string; homeScore: number; awayScore: number; group?: 'A' | 'B'; round?: string }
export type JourneyStanding = { team: JourneyTeam; played: number; won: number; drawn: number; lost: number; for: number; against: number; difference: number; points: number }

export const teams: JourneyTeam[] = [
  { id: 'dehradun', name: 'Dehradun District', short: 'Dehradun', monogram: 'DD', group: 'A' },
  { id: 'nainital', name: 'Nainital United', short: 'Nainital', monogram: 'NU', group: 'A' },
  { id: 'haridwar', name: 'Haridwar Athletic', short: 'Haridwar', monogram: 'HA', group: 'A' },
  { id: 'tehri', name: 'Tehri Sporting', short: 'Tehri', monogram: 'TS', group: 'A' },
  { id: 'almora', name: 'Almora Rangers', short: 'Almora', monogram: 'AR', group: 'B' },
  { id: 'haldwani', name: 'Haldwani City', short: 'Haldwani', monogram: 'HC', group: 'B' },
  { id: 'rishikesh', name: 'Rishikesh Rovers', short: 'Rishikesh', monogram: 'RR', group: 'B' },
  { id: 'pauri', name: 'Pauri Valley', short: 'Pauri', monogram: 'PV', group: 'B' },
]
export const teamById = Object.fromEntries(teams.map(team => [team.id, team])) as Record<string, JourneyTeam>
export const groupResults: JourneyResult[] = [
  { id: 'GA01', group: 'A', home: 'dehradun', away: 'haridwar', homeScore: 2, awayScore: 0 },
  { id: 'GA02', group: 'A', home: 'dehradun', away: 'tehri', homeScore: 1, awayScore: 1 },
  { id: 'GA03', group: 'A', home: 'nainital', away: 'tehri', homeScore: 2, awayScore: 0 },
  { id: 'GA04', group: 'A', home: 'nainital', away: 'haridwar', homeScore: 1, awayScore: 0 },
  { id: 'GA05', group: 'A', home: 'haridwar', away: 'tehri', homeScore: 3, awayScore: 0 },
  { id: 'GB01', group: 'B', home: 'almora', away: 'haldwani', homeScore: 2, awayScore: 0 },
  { id: 'GB02', group: 'B', home: 'almora', away: 'pauri', homeScore: 1, awayScore: 0 },
  { id: 'GB03', group: 'B', home: 'almora', away: 'rishikesh', homeScore: 1, awayScore: 1 },
  { id: 'GB04', group: 'B', home: 'haldwani', away: 'pauri', homeScore: 2, awayScore: 0 },
  { id: 'GB05', group: 'B', home: 'haldwani', away: 'rishikesh', homeScore: 2, awayScore: 1 },
  { id: 'GB06', group: 'B', home: 'rishikesh', away: 'pauri', homeScore: 2, awayScore: 0 },
  { id: 'GA06', group: 'A', home: 'dehradun', away: 'nainital', homeScore: 3, awayScore: 1 },
]
export const featuredResult = groupResults[groupResults.length - 1]

export function computeStandings(group: 'A' | 'B', results: JourneyResult[] = groupResults): JourneyStanding[] {
  const rows = teams.filter(team => team.group === group).map(team => ({ team, played: 0, won: 0, drawn: 0, lost: 0, for: 0, against: 0, difference: 0, points: 0 }))
  for (const match of results.filter(match => match.group === group)) {
    for (const row of rows) {
      if (row.team.id !== match.home && row.team.id !== match.away) continue
      const home = row.team.id === match.home
      const scored = home ? match.homeScore : match.awayScore
      const conceded = home ? match.awayScore : match.homeScore
      row.played++; row.for += scored; row.against += conceded; row.difference = row.for - row.against
      if (scored > conceded) { row.won++; row.points += 3 }
      else if (scored === conceded) { row.drawn++; row.points++ }
      else row.lost++
    }
  }
  return rows.sort((a, b) => b.points - a.points || b.difference - a.difference || b.for - a.for || a.team.name.localeCompare(b.team.name))
}
export const groupStandings = { A: computeStandings('A'), B: computeStandings('B') }
export const qualifiers = [...groupStandings.A.slice(0, 2), ...groupStandings.B.slice(0, 2)].map(row => row.team)
const semi1Home = groupStandings.A[0].team.id
const semi1Away = groupStandings.B[1].team.id
const semi2Home = groupStandings.B[0].team.id
const semi2Away = groupStandings.A[1].team.id
export const winner = (result: JourneyResult) => result.homeScore > result.awayScore ? result.home : result.away
export const loser = (result: JourneyResult) => result.homeScore < result.awayScore ? result.home : result.away
const semis: JourneyResult[] = [
  { id: 'SF1', round: 'Semi-final 1', home: semi1Home, away: semi1Away, homeScore: 2, awayScore: 1 },
  { id: 'SF2', round: 'Semi-final 2', home: semi2Home, away: semi2Away, homeScore: 0, awayScore: 1 },
]
export const knockoutResults: JourneyResult[] = [
  ...semis,
  { id: 'BR', round: 'Bronze match', home: loser(semis[0]), away: loser(semis[1]), homeScore: 1, awayScore: 2 },
  { id: 'F', round: 'Final', home: winner(semis[0]), away: winner(semis[1]), homeScore: 3, awayScore: 2 },
]
export const finalResult = knockoutResults[3]
export const bronzeResult = knockoutResults[2]
export const finalPlacings = [winner(finalResult), loser(finalResult), winner(bronzeResult), loser(bronzeResult)].map((id, i) => ({ rank: i + 1, team: teamById[id], medal: ['Gold', 'Silver', 'Bronze', ''][i] }))

export const journeyScenes = [
  { label: 'Choose', title: 'The right format. A clear starting point.', line: 'Round robin first. Knockouts next. Your competition starts with its rules.', action: 'Select Round Robin' },
  { label: 'Enter', title: 'Bring your teams. Their profiles come too.', line: 'Eight approved teams become two balanced groups. No repeated data entry.', action: 'Add teams & publish draw' },
  { label: 'Score', title: 'A result entered. The whole table responds.', line: 'Publish the final group result and watch the standings find their new order.', action: 'Publish result' },
  { label: 'Qualify', title: 'Four places. Earned on the field.', line: 'Publish results and finalise the group stage. The top two in each group qualify.', action: 'Finalise stage' },
  { label: 'Draw', title: 'One new draw. The right teams, already there.', line: 'Add the elimination stage. Qualifiers take their places automatically.', action: 'Add Draw' },
  { label: 'Advance', title: 'Every result carries the next match.', line: 'Publish the knockout draw, then score the semi-finals, bronze match and final.', action: 'Publish knockout results' },
  { label: 'Award', title: 'The final whistle. A lasting result.', line: 'Gold, silver, bronze and final tournament placings follow the matches played.', action: 'Publish results' },
  { label: 'Share', title: 'Your competition. Everyone’s match centre.', line: 'Make the results public. Teams, supporters and organisers see the same story.', action: 'Make public on website' },
] as const
