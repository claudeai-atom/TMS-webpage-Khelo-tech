/* 6. Auto-scheduling: a soft lavender section. The board plays three chapters
   once when it scrolls into view (Manual plan -> Auto-schedule -> Running late).
   Visitors can switch chapters or replay at any time. KPIs are computed from
   the demo data in data.ts by lib/schedule.ts. */
import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView } from 'motion/react'
import { BellRing, Flag, Hand, Moon, RotateCcw, Wand2, type LucideIcon } from 'lucide-react'
import { autoPlan, latePlan, manualPlan, scheduleConfig as cfg, scheduleMatches, scheduling } from '../data'
import { computeKpis, clock } from '../lib/schedule'
import { ease, useMotionPrefs } from '../lib/motion'
import AnimatedNumber from '../components/AnimatedNumber'
import { Container, Reveal, SectionHeader } from '../components/ui'

type Chapter = 'manual' | 'auto' | 'late'
const plans = { manual: manualPlan, auto: autoPlan, late: latePlan }
const featureIcons: Record<string, LucideIcon> = { moon: Moon, flag: Flag, hand: Hand }
const DAY = cfg.dayHours * 60
const ROW = 60 // px per court row

function Board({ chapter }: { chapter: Chapter }) {
  const plan = plans[chapter]
  const k = useMemo(() => computeKpis(scheduleMatches, plan, cfg.courts, cfg.minRest), [plan])
  const { still } = useMotionPrefs()
  const tr = still ? { duration: 0 } : { duration: 0.8, ease }
  // vertical offset for blocks that sit on top of each other (clashes)
  const stackIndex = plan.map((p, i) => plan.slice(0, i).filter((q) => q.court === p.court && q.start < p.start + p.dur && p.start < q.start + q.dur).length)
  const stackCount = plan.map((p) => plan.filter((q) => q.court === p.court && q.start < p.start + p.dur && p.start < q.start + q.dur).length)
  const hours = Array.from({ length: cfg.dayHours + 1 }, (_, i) => i)

  return (
    <div className="rounded-2xl border border-line bg-white p-3 shadow-e2 sm:p-5">
      <div className="grid grid-cols-[52px_1fr] sm:grid-cols-[72px_1fr]">
        <span />
        <div className="relative mb-2 h-5 font-mono text-[12px] text-ink-600">
          {hours.map((hh) => (
            <span key={hh} className={`absolute -translate-x-1/2 ${hh % 2 ? 'hidden sm:block' : ''} ${hh === 0 ? 'translate-x-0' : ''} ${hh === cfg.dayHours ? '-translate-x-full' : ''}`} style={{ left: `${(hh / cfg.dayHours) * 100}%` }}>
              {String(cfg.dayStart + hh).padStart(2, '0')}
            </span>
          ))}
        </div>
        {Array.from({ length: cfg.courts }, (_, c) => (
          <div key={c} className="contents">
            <div className="flex items-center border-t border-line text-[13px] font-bold" style={{ height: ROW }}>
              <span className="sm:hidden">C{c + 1}</span>
              <span className="hidden sm:inline">Court {c + 1}</span>
            </div>
            <div className="relative border-t border-line" style={{ height: ROW, backgroundImage: `repeating-linear-gradient(90deg, transparent 0 calc(${100 / cfg.dayHours}% - 1px), #EEEBF5 calc(${100 / cfg.dayHours}% - 1px) ${100 / cfg.dayHours}%)` }} />
          </div>
        ))}
      </div>
      {/* Blocks layer, aligned to the lanes */}
      <div className="relative ml-[52px] sm:ml-[72px]" style={{ height: ROW * cfg.courts, marginTop: -ROW * cfg.courts }}>
        {/* end of day marker + freed time */}
        <motion.div className="absolute inset-y-0 right-0 rounded-r-lg bg-[repeating-linear-gradient(135deg,#F4EEFD_0_6px,#fff_6px_12px)]" initial={false} animate={{ left: `${(k.endMinutes / DAY) * 100}%`, opacity: k.endMinutes < DAY ? 1 : 0 }} transition={tr} aria-hidden="true" />
        <motion.div className="absolute inset-y-0 w-0.5 bg-purple-500" initial={false} animate={{ left: `${(k.endMinutes / DAY) * 100}%` }} transition={tr} aria-hidden="true">
          <span className={`absolute -top-1 hidden whitespace-nowrap rounded bg-purple-500 px-1.5 py-0.5 text-[12px] font-bold text-white md:block ${k.endMinutes > DAY * 0.8 ? 'right-1.5' : 'left-1.5'}`}>
            Day ends {clock(k.endMinutes)}
          </span>
        </motion.div>
        {scheduleMatches.map((m, i) => {
          const p = plan[i]
          const clash = k.clashIdx.has(i)
          const rest = !clash && k.restIdx.has(i)
          const late = chapter === 'late' && i === cfg.lateMatchIndex
          const moved = chapter === 'late' && cfg.movedMatchIndices.includes(i)
          const tone = clash
            ? 'border-dashed border-clash-300 bg-clash-50 text-clash-700'
            : rest
              ? 'border-rest-300 bg-rest-50 text-rest-700'
              : moved
                ? 'border-gold-500 bg-purple-100 text-purple-800 ring-2 ring-gold-500/60'
                : 'border-purple-200 bg-purple-100 text-purple-800'
          return (
            <motion.div
              key={m.id}
              className={`absolute overflow-hidden rounded-md border px-1 py-1 text-[12px] leading-tight transition-colors duration-500 sm:px-2 ${tone}`}
              initial={false}
              animate={{
                left: `calc(${(p.start / DAY) * 100}% + 2px)`,
                width: `calc(${(p.dur / DAY) * 100}% - 4px)`,
                top: p.court * ROW + (stackCount[i] > 1 ? 4 + stackIndex[i] * ((ROW - 8) / stackCount[i]) : 8),
                height: stackCount[i] > 1 ? (ROW - 8) / stackCount[i] - 2 : ROW - 16,
              }}
              style={{ zIndex: 1 + stackIndex[i] }}
              transition={tr}
            >
              {late && <span className="absolute inset-y-0 right-0 bg-[repeating-linear-gradient(135deg,#FFE49A_0_5px,#FFF4DC_5px_10px)]" style={{ width: `${(25 / 85) * 100}%` }} aria-hidden="true" />}
              <span className="relative block font-bold">
                <span className="sm:hidden">{m.id.slice(1)}</span>
                <span className="hidden sm:inline">{m.id}</span>
                {stackCount[i] > 1 && <span className="ml-1 hidden font-medium sm:inline">clash</span>}
              </span>
              <span className={`relative hidden truncate ${stackCount[i] > 1 ? '' : 'sm:block'}`}>
                {m.players[0]} v {m.players[1]}
              </span>
            </motion.div>
          )
        })}
      </div>
      <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-[12px] text-ink-600" aria-label="Legend">
        <li className="flex items-center gap-1.5"><i className="size-3 rounded-sm border border-purple-200 bg-purple-100" aria-hidden="true" />Scheduled</li>
        <li className="flex items-center gap-1.5"><i className="size-3 rounded-sm border border-dashed border-clash-300 bg-clash-50" aria-hidden="true" />Court double-booked</li>
        <li className="flex items-center gap-1.5"><i className="size-3 rounded-sm border border-rest-300 bg-rest-50" aria-hidden="true" />Player without rest</li>
        <li className="flex items-center gap-1.5"><i className="size-3 rounded-sm border border-gold-500 bg-purple-100" aria-hidden="true" />Moved after delay</li>
      </ul>
    </div>
  )
}

function Kpis({ chapter }: { chapter: Chapter }) {
  const k = useMemo(() => computeKpis(scheduleMatches, plans[chapter], cfg.courts, cfg.minRest), [chapter])
  const items = [
    { label: 'Court clashes', node: <AnimatedNumber value={k.clashes} />, bad: k.clashes > 0 },
    { label: 'Players without rest', node: <AnimatedNumber value={k.restIssues} />, bad: k.restIssues > 0 },
    { label: 'Court utilisation', node: <AnimatedNumber value={k.utilisation} format={(n) => `${Math.round(n)}%`} />, bad: false },
    { label: 'Day finishes', node: <AnimatedNumber value={k.endMinutes} format={(n) => clock(Math.round(n / 5) * 5)} />, bad: false },
  ]
  return (
    <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4" aria-live="polite">
      {items.map((it) => (
        <div key={it.label} className={`rounded-xl border p-4 transition-colors duration-500 ${it.bad ? 'border-clash-300 bg-clash-50' : 'border-line bg-white'}`}>
          <dt className="text-[13px] font-medium text-ink-600">{it.label}</dt>
          <dd className={`mt-1 font-mono text-[28px] font-semibold leading-none md:text-[32px] ${it.bad ? 'text-clash-700' : 'text-purple-700'}`}>{it.node}</dd>
        </div>
      ))}
    </dl>
  )
}

function Phone({ show }: { show: boolean }) {
  const n = scheduling.notification
  return (
    <div className="mx-auto w-full max-w-[260px] rounded-[32px] border-[6px] border-night-900 bg-linear-to-b from-purple-100 to-purple-50 p-3 shadow-e3">
      <div className="mx-auto mb-4 h-1.5 w-16 rounded-full bg-night-900/80" aria-hidden="true" />
      <p className="text-center font-mono text-[28px] font-semibold text-purple-900">11:25</p>
      <p className="mb-4 text-center text-[12px] text-ink-600">Saturday · Day 2</p>
      <div className="min-h-[132px]" aria-live="polite">
        <AnimatePresence>
          {show && (
            <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.4, ease }} className="rounded-2xl bg-white p-3 shadow-e2">
              <p className="flex items-center gap-1.5 text-[12px] font-bold text-ink-600">
                <BellRing className="size-3.5 text-purple-500" aria-hidden="true" />
                {n.app}
              </p>
              <p className="mt-1 text-[14px] font-bold">{n.title}</p>
              <p className="text-[13px] leading-snug text-ink-600">{n.body}</p>
            </motion.div>
          )}
        </AnimatePresence>
        {!show && <p className="px-2 text-center text-[12px] text-ink-600">Reminders and changes arrive here for players and officials.</p>}
      </div>
    </div>
  )
}

export default function Scheduling() {
  const { reduced, still } = useMotionPrefs()
  const [chapter, setChapter] = useState<Chapter>(reduced ? 'auto' : 'manual')
  const [run, setRun] = useState(0) // bump to replay
  const [touched, setTouched] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.45, once: true })

  useEffect(() => {
    if (!inView || touched || still) return
    setChapter('manual')
    const a = window.setTimeout(() => setChapter('auto'), 2200)
    const b = window.setTimeout(() => setChapter('late'), 5600)
    return () => {
      clearTimeout(a)
      clearTimeout(b)
    }
  }, [inView, run, touched, still])

  const caption = scheduling.chapters.find((c) => c.key === chapter)!.caption

  return (
    <section id="scheduling" className="bg-linear-to-b from-purple-50 via-[#F8F4FE] to-white py-16 md:py-28" aria-labelledby="scheduling-title">
      <Container>
        <SectionHeader eyebrow={scheduling.eyebrow} title={scheduling.title} lead={scheduling.lead} id="scheduling-title" />
        <div ref={ref} className="mt-10">
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <div className="inline-flex flex-wrap rounded-xl border border-line bg-white p-1 shadow-e1" role="group" aria-label="Schedule view">
              {scheduling.chapters.map((c) => (
                <button
                  key={c.key}
                  type="button"
                  aria-pressed={chapter === c.key}
                  onClick={() => {
                    setTouched(true)
                    setChapter(c.key)
                  }}
                  className={`inline-flex min-h-11 items-center gap-1.5 rounded-lg px-3 text-[14px] font-bold transition-colors duration-150 sm:px-4 ${
                    chapter === c.key ? 'bg-purple-500 text-white' : 'text-ink-900 hover:bg-purple-50'
                  }`}
                >
                  {c.key === 'auto' && <Wand2 className="size-4" aria-hidden="true" />}
                  {c.label}
                </button>
              ))}
            </div>
            {!still && (
              <button
                type="button"
                onClick={() => {
                  setTouched(false)
                  setRun((r) => r + 1)
                }}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-lg px-3 text-[14px] font-bold text-purple-700 hover:bg-purple-50"
              >
                <RotateCcw className="size-4" aria-hidden="true" /> Replay
              </button>
            )}
          </div>
          <p className="mb-5 min-h-12 max-w-[760px] text-[16px] text-ink-900" aria-live="polite">
            {caption}
          </p>
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_260px] lg:items-start">
            <div className="min-w-0 space-y-4">
              <Board chapter={chapter} />
              <Kpis chapter={chapter} />
              <p className="text-[13px] text-ink-600">{scheduling.legendNote}</p>
            </div>
            <Phone show={chapter === 'late'} />
          </div>
        </div>
        <ul className="mt-14 grid gap-4 md:grid-cols-3">
          {scheduling.features.map((f, i) => {
            const Icon = featureIcons[f.icon]
            return (
              <li key={f.title}>
                <Reveal delay={i * 0.06} className="flex h-full gap-4 rounded-2xl border border-line bg-white p-5 shadow-e1">
                  <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-purple-50 text-purple-500">
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block font-bold">{f.title}</span>
                    <span className="mt-1 block text-[15px] text-ink-600">{f.line}</span>
                  </span>
                </Reveal>
              </li>
            )
          })}
        </ul>
      </Container>
    </section>
  )
}
