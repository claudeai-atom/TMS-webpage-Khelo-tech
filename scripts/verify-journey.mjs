import assert from 'node:assert/strict'
import {
  teams, groupResults, computeStandings, groupStandings, qualifiers,
  knockoutResults, finalResult, bronzeResult, finalPlacings,
} from '../src/pages/tournament-story/journeyData.ts'

// Independent tournament invariants: the visuals must share one coherent event.
assert.equal(teams.length, 8, 'The demo has eight approved teams')
assert.equal(new Set(teams.map(team => team.id)).size, 8, 'Team identities are unique')
assert.equal(groupResults.length, 12, 'Two groups of four require twelve round-robin matches')
assert.equal(new Set(groupResults.map(match => match.id)).size, 12, 'Match identities are unique')

for (const group of ['A', 'B']) {
  const entrants = teams.filter(team => team.group === group)
  const results = groupResults.filter(match => match.group === group)
  assert.equal(entrants.length, 4)
  assert.equal(results.length, 6)
  const expectedPairs = entrants.flatMap((team, i) => entrants.slice(i + 1).map(opponent => [team.id, opponent.id].sort().join('|'))).sort()
  assert.deepEqual(results.map(match => [match.home, match.away].sort().join('|')).sort(), expectedPairs, 'Every opponent is played exactly once within the group')

  for (const team of entrants) {
    const played = results.filter(match => match.home === team.id || match.away === team.id)
    const goals = played.map(match => match.home === team.id ? [match.homeScore, match.awayScore] : [match.awayScore, match.homeScore])
    const expected = {
      played: goals.length,
      won: goals.filter(([scored, conceded]) => scored > conceded).length,
      drawn: goals.filter(([scored, conceded]) => scored === conceded).length,
      lost: goals.filter(([scored, conceded]) => scored < conceded).length,
      for: goals.reduce((sum, [scored]) => sum + scored, 0),
      against: goals.reduce((sum, [, conceded]) => sum + conceded, 0),
      points: goals.reduce((sum, [scored, conceded]) => sum + (scored > conceded ? 3 : scored === conceded ? 1 : 0), 0),
    }
    const row = groupStandings[group].find(standing => standing.team.id === team.id)
    assert.ok(row)
    for (const [key, value] of Object.entries(expected)) assert.equal(row[key], value, `${team.id}: ${key} follows published scores`)
    assert.equal(row.difference, expected.for - expected.against)
    assert.equal(row.played, 3)
  }
  assert.equal(groupStandings[group].reduce((total, row) => total + row.for, 0), groupStandings[group].reduce((total, row) => total + row.against, 0))
  const empty = computeStandings(group, [])
  assert.ok(empty.every(row => row.played === 0 && row.points === 0), 'Unpublished/absent results cannot award points')
}

const beforeFinalGroupResult = computeStandings('A', groupResults.slice(0, -1))
assert.equal(beforeFinalGroupResult[0].team.id, 'nainital', 'The featured result has a meaningful standings consequence')
assert.equal(groupStandings.A[0].team.id, 'dehradun')
assert.deepEqual(qualifiers.map(team => team.id), ['dehradun', 'nainital', 'almora', 'haldwani'])
const semis = knockoutResults.filter(match => match.id.startsWith('SF'))
assert.equal(semis.length, 2)
assert.deepEqual(semis.flatMap(match => [match.home, match.away]).sort(), qualifiers.map(team => team.id).sort(), 'Only earned qualifiers enter the elimination draw')
assert.equal(semis[0].home, groupStandings.A[0].team.id)
assert.equal(semis[0].away, groupStandings.B[1].team.id)
assert.equal(semis[1].home, groupStandings.B[0].team.id)
assert.equal(semis[1].away, groupStandings.A[1].team.id)

const won = match => match.homeScore > match.awayScore ? match.home : match.away
const lost = match => match.homeScore < match.awayScore ? match.home : match.away
assert.ok(knockoutResults.every(match => match.homeScore !== match.awayScore), 'Knockout outcomes must be resolved')
assert.deepEqual([finalResult.home, finalResult.away].sort(), semis.map(won).sort(), 'The final is played by semi-final winners')
assert.deepEqual([bronzeResult.home, bronzeResult.away].sort(), semis.map(lost).sort(), 'Bronze is played by semi-final losers')
assert.deepEqual(finalPlacings.map(place => place.team.id), [won(finalResult), lost(finalResult), won(bronzeResult), lost(bronzeResult)])
assert.deepEqual(finalPlacings.map(place => place.rank), [1, 2, 3, 4])
assert.deepEqual(finalPlacings.map(place => place.medal), ['Gold', 'Silver', 'Bronze', ''])
console.log('Journey verified: 12 RR matches, computed standings, four earned qualifiers, valid semi-finals/final/bronze, and consistent medal placings.')
