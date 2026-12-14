/* 3. One athlete, one record (replaces "Connected to ATOM").
   Desktop: as you scroll, the athlete's card travels along a gold track and
   collects a chip at each stop. Mobile / reduced motion: vertical timeline
   with the finished card. */
import { useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from 'motion/react'
import { BadgeCheck, Database } from 'lucide-react'
import { athlete } from '../data'
import { ease, useIsDesktop, useMotionPrefs } from '../lib/motion'
import { Avatar, Container, Reveal, SectionHeader, Sparkline } from '../components/ui'

function AthleteCard({ reached }: { reached: number }) {
  return (
    <div className="rounded-2xl border border-line bg-white p-4 shadow-e3">
      <div className="flex items-center gap-3">
        <Avatar initials={athlete.initials} />
        <div className="min-w-0">
          <p className="flex items-center gap-1 font-bold">
            {athlete.name}
            <BadgeCheck className="size-4 shrink-0 text-purple-500" aria-label="Verified profile" />
          </p>
          <p className="truncate text-[13px] text-ink-600">{athlete.meta}</p>
        </div>
      </div>
      <ul className="mt-3 flex min-h-[58px] flex-wrap content-start gap-1.5" aria-label="Record so far">
        <AnimatePresence initial={false}>
          {athlete.stops.slice(0, reached + 1).map((s, i) => (
            <motion.li
              key={s.chip}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.25, ease }}
              className={`rounded-full px-2.5 py-0.5 text-[12px] font-bold ${i === 3 ? 'bg-gold-500 text-ink-900' : 'bg-purple-50 text-purple-700'}`}
            >
              {s.chip}
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
      <div className="mt-2 flex items-end justify-between gap-2 border-t border-line pt-2">
        <span className="text-[12px] font-bold text-ink-600">Season trend</span>
        <Sparkline data={athlete.trend} className="h-8 w-28" progress={reached >= 4 ? 1 : reached >= 2 ? 0.6 : 0.15} />
      </div>
    </div>
  )
}

function TravellingTrack() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.7', 'end 0.55'] })
  const p = useTransform(scrollYProgress, [0, 1], [0, 1], { clamp: true })
  const x = useTransform(p, [0, 1], ['0%', '400%'])
  const [reached, setReached] = useState(0)
  useMotionValueEvent(p, 'change', (v) => setReached(Math.min(4, Math.floor(v * 4 + 0.15))))
  const n = athlete.stops.length

  return (
    <div ref={ref} className="mt-14">
      <ol className="relative grid grid-cols-5">
        <span className="absolute left-[10%] right-[10%] top-[9px] h-1 rounded bg-line" aria-hidden="true" />
        <motion.span className="absolute left-[10%] top-[9px] h-1 w-[80%] origin-left rounded bg-gold-500" style={{ scaleX: p }} aria-hidden="true" />
        {athlete.stops.map((s, i) => (
          <li key={s.title} className="relative flex flex-col items-center px-2 text-center">
            <span className={`relative z-10 size-[22px] rounded-full border-4 transition-colors duration-300 ${i <= reached ? 'border-gold-500 bg-white' : 'border-line bg-white'}`} />
            <p className="mt-3 font-mono text-[12px] text-ink-600">0{i + 1}</p>
            <p className="font-bold">{s.title}</p>
            <p className="mt-1 max-w-[200px] text-[14px] text-ink-600">{s.line}</p>
          </li>
        ))}
      </ol>
      <div className="relative mt-8 h-[220px]">
        <motion.div style={{ x, width: `${100 / n}%` }} className="absolute left-0 top-0 px-1.5">
          <AthleteCard reached={reached} />
        </motion.div>
      </div>
    </div>
  )
}

function StaticTrack() {
  return (
    <div className="mt-10 grid gap-10 md:grid-cols-[1fr_320px] md:items-start">
      <ol className="relative space-y-6 border-l-4 border-gold-500 pl-6">
        {athlete.stops.map((s, i) => (
          <li key={s.title} className="relative">
            <span className="absolute -left-[37px] top-0.5 size-[22px] rounded-full border-4 border-gold-500 bg-white" aria-hidden="true" />
            <Reveal>
              <p className="font-mono text-[12px] text-ink-600">0{i + 1}</p>
              <p className="font-bold">{s.title}</p>
              <p className="text-[15px] text-ink-600">{s.line}</p>
            </Reveal>
          </li>
        ))}
      </ol>
      <Reveal className="md:sticky md:top-32">
        <AthleteCard reached={4} />
      </Reveal>
    </div>
  )
}

export default function AthleteRecord() {
  const desktop = useIsDesktop()
  const { reduced } = useMotionPrefs()
  return (
    <section id="athlete" className="overflow-hidden bg-white py-16 md:py-28" aria-labelledby="athlete-title">
      <Container>
        <SectionHeader eyebrow={athlete.eyebrow} title={athlete.title} lead={athlete.lead} id="athlete-title" />
        {desktop && !reduced ? <TravellingTrack /> : <StaticTrack />}
        <Reveal>
          <p className="mt-10 flex max-w-[720px] items-start gap-3 rounded-xl border border-line bg-mist p-4 text-[15px] text-ink-600">
            <Database className="mt-0.5 size-5 shrink-0 text-purple-500" aria-hidden="true" />
            {athlete.platformNote}
          </p>
        </Reveal>
      </Container>
    </section>
  )
}
