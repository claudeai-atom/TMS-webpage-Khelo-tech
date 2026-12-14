/* 7. Scoring: follow one result from the official's phone to the athlete's profile.
   Desktop (>=1024px, motion allowed): pinned; scrolling steps through 5 frames.
   Mobile / reduced motion: the 5 frames stacked, each animating when seen. */
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { AnimatePresence, motion, useInView, useMotionValueEvent, useScroll } from 'motion/react'
import { BadgeCheck, CheckCircle2, ShieldCheck, TrendingUp, Trophy } from 'lucide-react'
import { athlete, hero, scoring } from '../data'
import { ease, useIsDesktop, useMotionPrefs } from '../lib/motion'
import RotatingText from '../components/reactbits/RotatingText'
import { Avatar, Container, Frame, LiveBadge, Reveal, SectionHeader, Sparkline, Tag } from '../components/ui'

/** true once the element has been on screen for `delay` ms (immediately when motion is still). */
function useSettled(delay = 700) {
  const ref = useRef<HTMLDivElement>(null)
  const { still } = useMotionPrefs()
  const inView = useInView(ref, { amount: 0.4 })
  const [settled, setSettled] = useState(false)
  useEffect(() => {
    if (still || !inView) return
    const t = window.setTimeout(() => setSettled(true), delay)
    return () => clearTimeout(t)
  }, [inView, still, delay])
  return [ref, still || settled] as const
}

function PhoneEntry() {
  const [ref, done] = useSettled(900)
  const m = scoring.match
  return (
    <div ref={ref} className="mx-auto w-full max-w-[300px] rounded-[34px] border-[6px] border-night-900 bg-white p-4 shadow-e3">
      <div className="mx-auto mb-4 h-1.5 w-16 rounded-full bg-night-900/80" aria-hidden="true" />
      <p className="t-eyebrow text-purple-700">{m.label}</p>
      <div className="mt-3 space-y-2">
        {[m.a, m.b].map((name, pi) => (
          <div key={name} className="flex items-center justify-between gap-2">
            <span className={`truncate text-[15px] ${pi === 0 && done ? 'font-bold' : ''}`}>{name}</span>
            <span className="flex gap-1">
              {m.sets.map((s, si) => {
                const isLast = si === m.sets.length - 1
                const v = isLast && !done ? (pi === 0 ? 20 : 18) : s[pi]
                const won = s[pi] > s[1 - pi]
                return (
                  <span key={si} className={`grid h-9 w-9 place-items-center rounded-md font-mono text-[14px] ${won && (!isLast || done) ? 'bg-purple-500 text-white' : 'bg-mist'}`}>
                    {v}
                  </span>
                )
              })}
            </span>
          </div>
        ))}
      </div>
      <div className={`mt-5 flex min-h-12 w-full items-center justify-center gap-2 rounded-lg text-[15px] font-bold transition-colors duration-300 ${done ? 'bg-ok-50 text-ok-700' : 'bg-purple-500 text-white'}`}>
        {done ? (
          <>
            <CheckCircle2 className="size-4" aria-hidden="true" /> Result saved
          </>
        ) : (
          'Submit result'
        )}
      </div>
      <p className="mt-3 flex items-center gap-1.5 text-[12px] text-ink-600">
        <ShieldCheck className="size-4 text-purple-500" aria-hidden="true" />
        {m.official}
      </p>
    </div>
  )
}

function BracketMove() {
  const [ref, done] = useSettled(500)
  const box = 'rounded-lg border px-3 py-2 text-[14px]'
  return (
    <div ref={ref}>
      <Frame title="Women’s Singles · Knockout">
        <div className="grid grid-cols-[1fr_48px_1fr] items-center p-5">
          <div className="space-y-6">
            <div className="space-y-1.5">
              <p className="t-eyebrow text-ink-600">Semi-final 1</p>
              <div className={`${box} border-purple-300 bg-purple-50 font-bold`}>{scoring.match.a}</div>
              <div className={`${box} border-line text-ink-600`}>{scoring.match.b}</div>
            </div>
            <div className="space-y-1.5">
              <p className="t-eyebrow text-ink-600">Semi-final 2</p>
              <div className={`${box} border-purple-300 bg-purple-50 font-bold`}>{hero.bracket.semis[1].a}</div>
              <div className={`${box} border-line text-ink-600`}>{hero.bracket.semis[1].b}</div>
            </div>
          </div>
          <svg viewBox="0 0 48 200" preserveAspectRatio="none" className="h-full w-full" aria-hidden="true">
            <path d="M0 150 H24 V100 H48" fill="none" stroke="#BD98F1" strokeWidth={2} vectorEffect="non-scaling-stroke" />
            <motion.path d="M0 50 H24 V100 H48" fill="none" stroke="#753FC9" strokeWidth={3} vectorEffect="non-scaling-stroke" initial={false} animate={{ pathLength: done ? 1 : 0 }} transition={{ duration: 0.7, ease }} />
          </svg>
          <div className="space-y-1.5">
            <p className="t-eyebrow text-ink-600">Final</p>
            <motion.div className={`${box} font-bold`} initial={false} animate={{ backgroundColor: done ? '#FFF8E8' : '#FFFFFF', borderColor: done ? '#FEBD3D' : '#E2DFEB' }}>
              {done ? scoring.match.a : 'Winner SF1'}
            </motion.div>
            <div className={`${box} border-purple-300 bg-purple-50 font-bold`}>{hero.bracket.semis[1].a}</div>
            <p className="pt-1 text-[12px] text-ink-600">Final · Court 1 · 16:00</p>
          </div>
        </div>
        <p className="flex items-center gap-1.5 border-t border-line px-5 py-3 text-[13px] font-bold text-ok-700">
          <CheckCircle2 className="size-4" aria-hidden="true" /> Advanced automatically. Final scheduled.
        </p>
      </Frame>
    </div>
  )
}

function Standings() {
  const [ref, done] = useSettled(700)
  const rows = done ? scoring.standingsAfter : scoring.standingsBefore
  return (
    <div ref={ref}>
      <Frame title={scoring.standingsTitle} right={<LiveBadge />}>
        <table className="w-full text-[14px]">
          <thead>
            <tr className="text-left text-[12px] uppercase tracking-[0.06em] text-ink-600">
              <th className="px-4 py-2.5 font-bold">#</th>
              <th className="py-2.5 font-bold">District</th>
              <th className="py-2.5 text-right font-bold">P</th>
              <th className="py-2.5 text-right font-bold">W</th>
              <th className="px-4 py-2.5 text-right font-bold">Pts</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <motion.tr layout key={r.team} transition={{ duration: 0.5, ease }} className={`border-t border-line ${done && i === 0 ? 'bg-purple-50' : ''}`}>
                <td className="px-4 py-2.5 font-mono">{i + 1}</td>
                <td className="py-2.5 font-bold">{r.team}</td>
                <td className="py-2.5 text-right font-mono">{r.p}</td>
                <td className="py-2.5 text-right font-mono">{r.w}</td>
                <td className="px-4 py-2.5 text-right font-mono font-semibold">{r.pts}</td>
              </motion.tr>
            ))}
          </tbody>
        </table>
        <motion.p className="border-t border-line px-4 py-3 text-[13px] text-ink-600" initial={false} animate={{ opacity: done ? 1 : 0 }}>
          {scoring.tieNote}
        </motion.p>
      </Frame>
    </div>
  )
}

function PublicScreen() {
  const [ref, done] = useSettled(700)
  return (
    <div ref={ref} className="rounded-2xl border-[6px] border-night-900 bg-night-950 p-5 text-white shadow-e3">
      <div className="flex items-center justify-between">
        <p className="text-[14px] font-bold">State Championship · Results</p>
        <LiveBadge night />
      </div>
      <div className="mt-4 overflow-hidden rounded-lg bg-night-700 px-4 py-3">
        <AnimatePresence mode="wait" initial={false}>
          <motion.p key={done ? 'new' : 'old'} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35 }} className="text-[15px]">
            {done ? (
              <>
                <b className="text-gold-400">Just in:</b> A. Sharma bt M. Iyer <span className="font-mono">21-17, 19-21, 21-18</span>
              </>
            ) : (
              <>QF4 · K. Singh bt R. Nair <span className="font-mono">21-12, 21-16</span></>
            )}
          </motion.p>
        </AnimatePresence>
      </div>
      <p className="mt-5 text-[12px] font-bold uppercase tracking-[0.06em] text-night-text">Medal tally</p>
      <table className="mt-2 w-full text-[14px]">
        <thead>
          <tr className="text-night-text">
            <th className="py-1 text-left font-medium">District</th>
            <th className="py-1 text-right font-medium">Gold</th>
            <th className="py-1 text-right font-medium">Silver</th>
            <th className="py-1 text-right font-medium">Bronze</th>
          </tr>
        </thead>
        <tbody>
          {scoring.medals.map((r) => (
            <tr key={r.district} className="border-t border-white/10">
              <td className="py-2">{r.district}</td>
              <td className="py-2 text-right font-mono">{r.g}</td>
              <td className="py-2 text-right font-mono">{r.s}</td>
              <td className="py-2 text-right font-mono">{r.b}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <motion.p className="mt-3 text-[13px] text-gold-400" initial={false} animate={{ opacity: done ? 1 : 0 }}>
        Dehradun assured of a medal in Women’s Singles
      </motion.p>
    </div>
  )
}

function ProfileGain() {
  const [ref, done] = useSettled(600)
  return (
    <div ref={ref} className="rounded-2xl border border-line bg-white p-5 shadow-e3">
      <div className="flex items-center gap-3">
        <Avatar initials={athlete.initials} />
        <div>
          <p className="flex items-center gap-1 text-[17px] font-bold">
            {athlete.name} <BadgeCheck className="size-4 text-purple-500" aria-label="Verified profile" />
          </p>
          <p className="text-[13px] text-ink-600">{athlete.meta}</p>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-mist p-3">
          <p className="text-[12px] font-bold text-ink-600">State rank</p>
          <p className="mt-1 flex items-center gap-2 font-mono text-[28px] font-semibold leading-none">
            #{done ? 2 : 4}
            {done && (
              <span className="flex items-center gap-0.5 rounded-full bg-gold-500 px-2 py-0.5 text-[12px] text-ink-900">
                <TrendingUp className="size-3.5" aria-hidden="true" />2
              </span>
            )}
          </p>
        </div>
        <div className="rounded-xl bg-mist p-3">
          <p className="text-[12px] font-bold text-ink-600">Season trend</p>
          <Sparkline data={athlete.trend} progress={done ? 1 : 0.8} className="mt-1 h-9 w-full" />
        </div>
      </div>
      <p className="mt-4 text-[12px] font-bold uppercase tracking-[0.06em] text-ink-600">Latest results</p>
      <ul className="mt-2 space-y-1.5 text-[14px]">
        <AnimatePresence initial={false}>
          {done && (
            <motion.li key="new" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} transition={{ duration: 0.4, ease }} className="flex items-center justify-between gap-2 rounded-lg bg-gold-50 px-3 py-2">
              <span>
                <b>SF</b> bt M. Iyer
              </span>
              <Tag tone="gold">New</Tag>
            </motion.li>
          )}
        </AnimatePresence>
        <li className="flex items-center justify-between rounded-lg px-3 py-2">
          <span>
            <b>QF</b> bt R. Nair
          </span>
          <span className="font-mono text-[12px] text-ink-600">21-15, 21-18</span>
        </li>
      </ul>
    </div>
  )
}

const frames: (() => ReactNode)[] = [PhoneEntry, BracketMove, Standings, PublicScreen, ProfileGain]

function UnitsLine() {
  const { still } = useMotionPrefs()
  return (
    <p className="mt-5 flex flex-wrap items-center gap-2 text-[15px] text-ink-600">
      <Trophy className="size-4 text-purple-500" aria-hidden="true" />
      {scoring.unitsLabel}
      {still ? (
        <span className="font-mono font-semibold text-purple-700">{scoring.units.join(' / ')}</span>
      ) : (
        <span aria-label={scoring.units.join(', ')}>
          <RotatingText texts={scoring.units} rotationInterval={2200} auto mainClassName="font-mono font-semibold text-purple-700 rounded-md bg-purple-50 px-2 py-0.5" splitBy="words" staggerDuration={0.02} />
        </span>
      )}
    </p>
  )
}

function PinnedScoring() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const [active, setActive] = useState(0)
  useMotionValueEvent(scrollYProgress, 'change', (v) => setActive(Math.min(4, Math.max(0, Math.floor(v * 5.2 - 0.1)))))
  const Active = frames[active]
  return (
    <div ref={ref} className="relative h-[380vh]">
      <div className="sticky top-0 flex h-screen items-center pt-[104px] pb-4">
        <Container className="grid grid-cols-[minmax(0,480px)_minmax(0,1fr)] items-center gap-12">
          <div>
            <p className="t-eyebrow mb-3 text-purple-700">{scoring.eyebrow}</p>
            <h2 id="scoring-title" className="text-[34px] font-bold leading-[1.15] tracking-[-0.015em] xl:text-[40px] [@media(max-height:760px)]:text-[30px]">
              {scoring.title}
            </h2>
            <ol className="mt-5 space-y-0.5">
              {scoring.steps.map((s, i) => (
                <li key={s.title} aria-current={i === active ? 'step' : undefined} className={`relative rounded-xl py-2 pl-12 pr-3 transition-colors duration-300 ${i === active ? 'bg-purple-50' : ''}`}>
                  <span className={`absolute left-3 top-2 grid size-7 place-items-center rounded-full font-mono text-[12px] font-semibold transition-colors duration-300 ${i < active ? 'bg-purple-500 text-white' : i === active ? 'bg-gold-500 text-ink-900' : 'bg-mist text-ink-600'}`}>
                    {i + 1}
                  </span>
                  <p className={`font-bold ${i === active ? 'text-purple-800' : i < active ? 'text-ink-900' : 'text-ink-600'}`}>{s.title}</p>
                  {i === active && <p className="text-[14px] text-ink-600">{s.line}</p>}
                </li>
              ))}
            </ol>
            <UnitsLine />
          </div>
          <div className="relative grid min-h-[420px] items-center [@media(max-height:760px)]:scale-90" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.div key={active} initial={{ opacity: 0, y: 24, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -16, scale: 0.98 }} transition={{ duration: 0.35, ease }} className="mx-auto w-full max-w-[520px]">
                <Active />
              </motion.div>
            </AnimatePresence>
          </div>
        </Container>
      </div>
    </div>
  )
}

function StackedScoring() {
  return (
    <Container>
      <SectionHeader eyebrow={scoring.eyebrow} title={scoring.title} lead={scoring.lead} id="scoring-title" />
      <UnitsLine />
      <ol className="mt-10 space-y-12">
        {scoring.steps.map((s, i) => {
          const F = frames[i]
          return (
            <li key={s.title} className="grid gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] md:items-center md:gap-10">
              <Reveal>
                <span className="grid size-8 place-items-center rounded-full bg-gold-500 font-mono text-[13px] font-semibold text-ink-900">{i + 1}</span>
                <h3 className="t-h3 mt-3">{s.title}</h3>
                <p className="mt-1 text-[16px] text-ink-600">{s.line}</p>
              </Reveal>
              <div className="min-w-0">
                <F />
              </div>
            </li>
          )
        })}
      </ol>
    </Container>
  )
}

export default function Scoring() {
  const desktop = useIsDesktop()
  const { reduced } = useMotionPrefs()
  const pinned = desktop && !reduced
  return (
    <section id="scoring" className={`bg-white ${pinned ? '' : 'py-16 md:py-28'}`} aria-labelledby="scoring-title">
      {pinned ? <PinnedScoring /> : <StackedScoring />}
    </section>
  )
}
