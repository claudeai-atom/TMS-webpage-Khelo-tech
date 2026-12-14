/* Self-animating mini diagrams for the Formats bento (sections/Formats.tsx).
   Each loops through a few steps while on screen (useLoopStep) and shows its
   final, readable state when motion is reduced or paused. */
import { useRef, type ReactNode } from 'react'
import { motion } from 'motion/react'
import { Trophy } from 'lucide-react'
import type { FormatKey } from '../data'
import { ease, useLoopStep } from '../lib/motion'

const t = { duration: 0.45, ease }

function Slot({ children, tone = 'idle', className = '' }: { children: ReactNode; tone?: 'idle' | 'win' | 'gold' | 'muted' | 'drop'; className?: string }) {
  const tones = {
    idle: 'border-line bg-white text-ink-900',
    win: 'border-purple-300 bg-purple-50 text-purple-800 font-bold',
    gold: 'border-gold-500 bg-gold-50 text-ink-900 font-bold',
    muted: 'border-line bg-mist text-ink-600',
    drop: 'border-dashed border-clash-300 bg-clash-50 text-clash-700',
  }
  return (
    <div className={`flex h-7 items-center justify-between gap-1 rounded-md border px-2 text-[12px] transition-colors duration-300 ${tones[tone]} ${className}`}>
      {children}
    </div>
  )
}

/** Generic knockout bracket. rounds[0] = entrants, rounds[last] = champion. */
function Bracket({ rounds, step }: { rounds: string[][]; step: number }) {
  const last = rounds.length - 1
  return (
    <div className="grid h-full items-stretch gap-1.5" style={{ gridTemplateColumns: `repeat(${rounds.length}, minmax(0,1fr))` }}>
      {rounds.map((r, ri) => (
        <div key={ri} className="flex flex-col justify-around gap-1.5">
          {r.map((name, i) => {
            const shown = step >= ri
            const advanced = ri < last && step > ri && rounds[ri + 1].includes(name)
            const tone = ri === last && step >= last ? 'gold' : advanced ? 'win' : step > ri ? 'muted' : 'idle'
            return (
              <motion.div key={`${ri}-${i}`} initial={false} animate={{ opacity: shown ? 1 : 0.25 }} transition={t}>
                <Slot tone={shown ? tone : 'muted'} className="relative">
                  <span className="truncate">{shown ? name : '—'}</span>
                  {ri === last && step >= last && (
                    <span className="absolute -right-1.5 -top-2.5 grid size-5 place-items-center rounded-full bg-gold-500" aria-hidden="true">
                      <Trophy className="size-3 text-ink-900" />
                    </span>
                  )}
                </Slot>
              </motion.div>
            )
          })}
        </div>
      ))}
    </div>
  )
}

function SingleElim() {
  const ref = useRef<HTMLDivElement>(null)
  const step = useLoopStep(3, 1300, ref)
  return (
    <div ref={ref} className="h-[150px]">
      <Bracket rounds={[['Sharma', 'Nair', 'Singh', 'Das'], ['Sharma', 'Singh'], ['Sharma']]} step={step} />
    </div>
  )
}

function DoubleElim() {
  const ref = useRef<HTMLDivElement>(null)
  const step = useLoopStep(4, 1300, ref)
  const row = 'flex items-center gap-1.5'
  return (
    <div ref={ref} className="space-y-2 text-[12px]">
      <p className="font-bold text-ink-600">Upper bracket</p>
      <div className={row}>
        <Slot tone="win">Team A</Slot>
        <Slot tone={step >= 1 ? 'muted' : 'idle'}>Team B</Slot>
        <span className="text-ink-600" aria-hidden="true">→</span>
        <Slot tone={step >= 3 ? 'gold' : 'win'}>A</Slot>
      </div>
      <p className="font-bold text-ink-600">Lower bracket</p>
      <div className={row}>
        <motion.div initial={false} animate={{ y: step >= 1 ? 0 : -24, opacity: step >= 1 ? 1 : 0 }} transition={t}>
          <Slot tone="drop">B · 2nd chance</Slot>
        </motion.div>
        <span className="text-ink-600" aria-hidden="true">→</span>
        <motion.div initial={false} animate={{ opacity: step >= 2 ? 1 : 0.2 }} transition={t}>
          <Slot tone={step >= 2 ? 'win' : 'muted'}>B wins</Slot>
        </motion.div>
      </div>
      <motion.div initial={false} animate={{ opacity: step >= 3 ? 1 : 0.25 }} transition={t}>
        <Slot tone={step >= 3 ? 'gold' : 'muted'}>
          Grand final · A v B {step >= 3 && <Trophy className="size-3.5 text-gold-800" aria-hidden="true" />}
        </Slot>
      </motion.div>
    </div>
  )
}

function RoundRobin() {
  const ref = useRef<HTMLDivElement>(null)
  const step = useLoopStep(6, 650, ref) // 0..5, two fixtures per step
  const pts: [number, number][] = [[60, 14], [106, 48], [88, 102], [32, 102], [14, 48]]
  const edges: [number, number][] = []
  pts.forEach((_, i) => pts.slice(i + 1).forEach((_, j) => edges.push([i, i + j + 1])))
  const played = Math.min(10, step * 2)
  const perTeam = pts.map((_, i) => edges.slice(0, played).filter(([a, b]) => a === i || b === i).length)
  return (
    <div ref={ref} className="flex items-center gap-4">
      <svg viewBox="0 0 120 118" className="h-[130px] w-[130px] shrink-0" aria-hidden="true">
        {edges.map(([a, b], i) => (
          <motion.line key={i} x1={pts[a][0]} y1={pts[a][1]} x2={pts[b][0]} y2={pts[b][1]} stroke="#753FC9" strokeWidth={1.6} initial={false} animate={{ pathLength: i < played ? 1 : 0, opacity: i < played ? 1 : 0 }} transition={t} />
        ))}
        {pts.map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r={11} fill={perTeam[i] === 4 ? '#FEBD3D' : '#F4EEFD'} stroke="#753FC9" strokeWidth={1.5} />
            <text x={x} y={y + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill="#20202D">
              {'ABCDE'[i]}
            </text>
          </g>
        ))}
      </svg>
      <div className="min-w-0 flex-1 space-y-1 text-[12px]">
        <p className="font-bold text-ink-600">Played</p>
        {perTeam.map((n, i) => (
          <div key={i} className="flex items-center gap-2">
            <span className="w-3 font-bold">{'ABCDE'[i]}</span>
            <span className="h-1.5 flex-1 overflow-hidden rounded bg-purple-50">
              <motion.span className="block h-full origin-left rounded bg-purple-500" initial={false} animate={{ scaleX: n / 4 }} transition={t} />
            </span>
            <span className="w-6 text-right font-mono">{n}/4</span>
          </div>
        ))}
      </div>
    </div>
  )
}

const leagueWeeks = [
  { Falcons: 18, Titans: 19, Warriors: 15, Royals: 12, Strikers: 10 },
  { Falcons: 21, Titans: 19, Warriors: 18, Royals: 12, Strikers: 11 },
  { Falcons: 21, Titans: 22, Warriors: 21, Royals: 13, Strikers: 14 },
  { Falcons: 24, Titans: 22, Warriors: 21, Royals: 16, Strikers: 14 },
]
function League() {
  const ref = useRef<HTMLDivElement>(null)
  const step = useLoopStep(4, 1300, ref)
  const table = Object.entries(leagueWeeks[step]).sort((a, b) => b[1] - a[1])
  return (
    <div ref={ref} className="text-[12px]">
      <p className="mb-1.5 font-bold text-ink-600">Matchday {step + 9}</p>
      <ol className="space-y-1">
        {table.map(([team, pts], i) => (
          <motion.li layout key={team} transition={t}>
            <Slot tone={i === 0 ? (step === 3 ? 'gold' : 'win') : 'idle'}>
              <span>
                <span className="mr-2 font-mono text-ink-600">{i + 1}</span>
                {team}
              </span>
              <span className="font-mono">{pts} pts</span>
            </Slot>
          </motion.li>
        ))}
      </ol>
    </div>
  )
}

function Swiss() {
  const ref = useRef<HTMLDivElement>(null)
  const step = useLoopStep(3, 1400, ref)
  const rounds = [
    { title: 'Round 1', rows: ['A v E', 'B v F', 'C v G', 'D v H'] },
    { title: 'Round 2', rows: ['1-0 v 1-0', '1-0 v 1-0', '0-1 v 0-1', '0-1 v 0-1'] },
    { title: 'Round 3', rows: ['2-0 v 2-0', '1-1 v 1-1', '1-1 v 1-1', '0-2 v 0-2'] },
  ]
  return (
    <div ref={ref} className="grid grid-cols-3 gap-2 text-[12px]">
      {rounds.map((r, ri) => (
        <motion.div key={r.title} initial={false} animate={{ opacity: step >= ri ? 1 : 0.25 }} transition={t} className="space-y-1">
          <p className="font-bold text-ink-600">{r.title}</p>
          {r.rows.map((row, i) => (
            <Slot key={i} tone={step >= ri && ri === step && i === 0 ? 'win' : 'idle'} className="justify-center font-mono">
              {row}
            </Slot>
          ))}
        </motion.div>
      ))}
    </div>
  )
}

function GroupsKO() {
  const ref = useRef<HTMLDivElement>(null)
  const step = useLoopStep(5, 1300, ref) // 0 groups · 1 qualifiers ticked · 2 semis · 3 final · 4 champion
  const groups = [
    { name: 'Group A', rows: [['Dehradun', 9], ['Haridwar', 6], ['Nainital', 3], ['Almora', 0]] },
    { name: 'Group B', rows: [['Udham S. Nagar', 7], ['Pauri', 6], ['Tehri', 4], ['Chamoli', 0]] },
  ] as const
  return (
    <div ref={ref} className="grid gap-4 sm:grid-cols-[1fr_1.1fr]">
      <div className="grid grid-cols-2 gap-2 text-[12px] sm:grid-cols-1">
        {groups.map((g) => (
          <div key={g.name} className="space-y-1">
            <p className="font-bold text-ink-600">{g.name}</p>
            {g.rows.map(([team, pts], i) => (
              <Slot key={team} tone={step >= 1 && i < 2 ? 'win' : step >= 1 ? 'muted' : 'idle'}>
                <span className="truncate">{team}</span>
                <span className="shrink-0 font-mono">
                  {pts}
                  {step >= 1 && i < 2 ? ' · Q' : ''}
                </span>
              </Slot>
            ))}
          </div>
        ))}
      </div>
      <div className="h-[180px] sm:h-auto">
        <Bracket rounds={[['Dehradun', 'Pauri', 'Udham S. Nagar', 'Haridwar'], ['Dehradun', 'Haridwar'], ['Dehradun']]} step={step - 2 < 0 ? -1 : step - 2} />
      </div>
    </div>
  )
}

function Hybrid() {
  const ref = useRef<HTMLDivElement>(null)
  const step = useLoopStep(4, 1200, ref)
  const stages = [
    ['Qualifiers', '32 athletes'],
    ['Super league', 'Top 8'],
    ['Finals', 'Top 4'],
  ]
  return (
    <div ref={ref} className="flex flex-col gap-2 text-[12px]">
      {stages.map(([name, sub], i) => (
        <div key={name} className="flex items-center gap-2">
          <motion.span className="size-3 shrink-0 rounded-full" initial={false} animate={{ backgroundColor: step > i ? '#753FC9' : step === i ? '#FEBD3D' : '#E2DFEB', scale: step === i ? 1.3 : 1 }} transition={t} aria-hidden="true" />
          <Slot tone={step > i ? 'win' : step === i ? 'gold' : 'idle'} className="h-9 flex-1">
            <span className="font-bold">{name}</span>
            <span className="font-mono">{sub}</span>
          </Slot>
        </div>
      ))}
      <p className="text-ink-600">Your qualification rules between each stage</p>
    </div>
  )
}

const heat = [
  { lane: 1, name: 'R. Bisht', time: 10.51 },
  { lane: 2, name: 'S. Rawat', time: 10.42 },
  { lane: 3, name: 'K. Negi', time: 10.77 },
  { lane: 4, name: 'D. Joshi', time: 10.49 },
]
function Heats() {
  const ref = useRef<HTMLDivElement>(null)
  const step = useLoopStep(3, 1500, ref) // 0 start · 1 race · 2 leaderboard
  const sorted = [...heat].sort((a, b) => a.time - b.time)
  return (
    <div ref={ref} className="grid gap-4 sm:grid-cols-2">
      <div className="space-y-1.5 text-[12px]">
        <p className="font-bold text-ink-600">Heat 1 · 100 m</p>
        {heat.map((h) => (
          <div key={h.lane} className="flex items-center gap-2">
            <span className="w-4 font-mono text-ink-600">{h.lane}</span>
            <span className="relative h-6 flex-1 overflow-hidden rounded bg-purple-50">
              <motion.span
                className="absolute inset-y-0 left-0 w-full origin-left rounded bg-purple-200"
                initial={false}
                animate={{ scaleX: step >= 1 ? 10.3 / h.time : 0.02 }}
                transition={{ duration: step >= 1 ? 1.1 : 0.3, ease: 'easeOut' }}
              />
              <span className="relative px-2 leading-6">{h.name}</span>
            </span>
          </div>
        ))}
      </div>
      <div className="text-[12px]">
        <p className="mb-1.5 font-bold text-ink-600">Leaderboard</p>
        <ol className="space-y-1">
          {(step >= 2 ? sorted : heat).map((h, i) => (
            <motion.li layout key={h.lane} transition={t}>
              <Slot tone={step >= 2 && i < 2 ? (i === 0 ? 'gold' : 'win') : 'idle'}>
                <span>
                  {step >= 2 ? `${i + 1}. ` : ''}
                  {h.name}
                </span>
                <span className="font-mono">
                  {step >= 1 ? `${h.time.toFixed(2)} s` : '--.--'}
                  {step >= 2 && i < 2 ? ' · Q' : ''}
                </span>
              </Slot>
            </motion.li>
          ))}
        </ol>
      </div>
    </div>
  )
}

export const formatDiagrams: Record<FormatKey, () => ReactNode> = {
  single: SingleElim,
  double: DoubleElim,
  roundrobin: RoundRobin,
  league: League,
  swiss: Swiss,
  groupsko: GroupsKO,
  hybrid: Hybrid,
  heats: Heats,
}

/** Plain-language summary of each diagram for screen readers. */
export const formatAlt: Record<FormatKey, string> = {
  single: 'Four players, winners advance to a final and one champion.',
  double: 'A team that loses in the upper bracket gets a second chance in the lower bracket and meets the upper winner in the grand final.',
  roundrobin: 'Five teams, each plays the other four.',
  league: 'A points table that reorders each matchday.',
  swiss: 'Three rounds where players with the same score meet each other.',
  groupsko: 'Top two from each group qualify for semi-finals, then a final.',
  hybrid: 'Qualifiers, then a super league, then finals.',
  heats: 'A 100 m heat; times are ranked and the top two qualify.',
}
