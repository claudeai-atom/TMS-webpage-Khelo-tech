/* 4. Journey overview: all 7 steps visible at once (no click-to-reveal).
   Each step links to the section that shows it. */
import { motion } from 'motion/react'
import { BarChart3, CalendarClock, ClipboardCheck, FileOutput, Medal, Settings2, Shuffle, type LucideIcon } from 'lucide-react'
import { journey, journeySteps } from '../data'
import { ease, useMotionPrefs } from '../lib/motion'
import { Container, SectionHeader } from '../components/ui'

const icons: LucideIcon[] = [ClipboardCheck, Settings2, Shuffle, CalendarClock, Medal, BarChart3, FileOutput]

export default function Journey() {
  const { reduced } = useMotionPrefs()
  return (
    <section id="journey" className="bg-mist py-16 md:py-28" aria-labelledby="journey-title">
      <Container>
        <SectionHeader eyebrow={journey.eyebrow} title={journey.title} lead={journey.lead} id="journey-title" />
        <div className="relative mt-12">
          {/* connector (desktop: horizontal) */}
          <span className="absolute left-[7%] right-[7%] top-7 hidden h-1 rounded bg-line lg:block" aria-hidden="true" />
          <motion.span
            className="absolute left-[7%] top-7 hidden h-1 w-[86%] origin-left rounded bg-linear-to-r from-purple-500 via-purple-400 to-gold-500 lg:block"
            initial={reduced ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 1.4, ease }}
            aria-hidden="true"
          />
          <ol className="relative grid gap-3 sm:grid-cols-2 lg:grid-cols-7 lg:gap-4">
            {journeySteps.map((s, i) => {
              const Icon = icons[i]
              return (
                <motion.li
                  key={s.n}
                  initial={reduced ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.4, ease, delay: reduced ? 0 : i * 0.08 }}
                >
                  <a
                    href={`#${s.section}`}
                    className="group flex h-full gap-4 rounded-2xl border border-line bg-white p-4 shadow-e1 transition-shadow duration-200 hover:shadow-e2 lg:flex-col lg:items-center lg:gap-3 lg:border-0 lg:bg-transparent lg:p-0 lg:text-center lg:shadow-none lg:hover:shadow-none"
                  >
                    <span className="grid size-14 shrink-0 place-items-center rounded-2xl border border-line bg-white text-purple-500 shadow-e1 transition-colors duration-200 group-hover:border-purple-300 group-hover:bg-purple-50">
                      <Icon className="size-6" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block font-mono text-[12px] text-ink-600">{s.n}</span>
                      <span className="block text-[17px] font-bold group-hover:text-purple-700">{s.title}</span>
                      <span className="mt-1 block text-[14px] leading-snug text-ink-600">{s.line}</span>
                    </span>
                  </a>
                </motion.li>
              )
            })}
          </ol>
        </div>
      </Container>
    </section>
  )
}
