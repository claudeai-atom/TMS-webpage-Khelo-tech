/* Scheduling KPIs, computed from the demo data in data.ts (never typed in by hand). */
import type { Match, Placement } from '../data'

export type ScheduleKpis = {
  clashes: number // pairs of matches overlapping on the same court
  restIssues: number // players whose gap between matches is under the minimum rest
  utilisation: number // % of court time used between 09:00 and the last match end
  endMinutes: number // minutes after 09:00 when the last match ends
  clashIdx: Set<number>
  restIdx: Set<number>
}

const overlap = (a: Placement, b: Placement) => a.start < b.start + b.dur && b.start < a.start + a.dur

export function computeKpis(matches: Match[], plan: Placement[], courts: number, minRest: number): ScheduleKpis {
  const clashIdx = new Set<number>()
  let clashes = 0
  for (let i = 0; i < plan.length; i++)
    for (let j = i + 1; j < plan.length; j++)
      if (plan[i].court === plan[j].court && overlap(plan[i], plan[j])) {
        clashes++
        clashIdx.add(i)
        clashIdx.add(j)
      }

  const byPlayer = new Map<string, number[]>()
  matches.forEach((m, i) => m.players.forEach((p) => byPlayer.set(p, [...(byPlayer.get(p) ?? []), i])))
  const restIdx = new Set<number>()
  let restIssues = 0
  byPlayer.forEach((idx) => {
    const sorted = [...idx].sort((a, b) => plan[a].start - plan[b].start)
    let bad = false
    for (let k = 1; k < sorted.length; k++) {
      const prev = plan[sorted[k - 1]]
      const gap = plan[sorted[k]].start - (prev.start + prev.dur)
      if (gap < minRest) {
        bad = true
        restIdx.add(sorted[k])
      }
    }
    if (bad) restIssues++
  })

  const endMinutes = Math.max(...plan.map((p) => p.start + p.dur))
  // Overlapping (clashing) minutes can't both be played, so count court time used without double counting.
  let busy = 0
  for (let c = 0; c < courts; c++) {
    const iv = plan.filter((p) => p.court === c).map((p) => [p.start, p.start + p.dur]).sort((a, b) => a[0] - b[0])
    let cur: number[] | null = null
    for (const x of iv) {
      if (!cur || x[0] > cur[1]) {
        if (cur) busy += cur[1] - cur[0]
        cur = [...x]
      } else cur[1] = Math.max(cur[1], x[1])
    }
    if (cur) busy += cur[1] - cur[0]
  }
  const utilisation = Math.round((busy / (courts * endMinutes)) * 100)
  return { clashes, restIssues, utilisation, endMinutes, clashIdx, restIdx }
}

export const clock = (minutesAfter9: number) => {
  const t = 9 * 60 + minutesAfter9
  return `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`
}
