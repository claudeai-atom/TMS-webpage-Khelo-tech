/* Sticky nav + the 7-step journey rail (the page's scroll progress cue). */
import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { Pause, Play } from 'lucide-react'
import logo from '../assets/khelo-tech-logo.png'
import { journeySteps, navLinks, site } from '../data'
import { useMotionPrefs } from '../lib/motion'

/** Which journey step each section lights up to (index into journeySteps). */
const sectionStep: Record<string, number> = { athlete: 0, journey: 0, formats: 2, scheduling: 3, scoring: 5, reports: 6 }

export default function Nav() {
  const { reduced, paused, setPaused } = useMotionPrefs()
  const [active, setActive] = useState(-1)

  useEffect(() => {
    const ids = Object.keys(sectionStep)
    const onScroll = () => {
      let current = -1
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.45) current = sectionStep[id]
      }
      const cta = document.getElementById('demo')
      if (cta && cta.getBoundingClientRect().top < window.innerHeight * 0.45) current = 6
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const fill = active < 0 ? 0 : active / (journeySteps.length - 1)

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/85 backdrop-blur-md">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2">
        Skip to content
      </a>
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-[1200px] items-center gap-4 px-5 md:h-[72px] md:gap-7 md:px-6">
        <a href="#top" className="flex shrink-0 items-center gap-2.5" aria-label={`${site.brand} home`}>
          <img src={logo} alt="" className="h-8 w-auto md:h-9" />
          <span className="hidden text-[17px] font-bold tracking-[0.02em] text-purple-700 sm:inline">KHELO TECH</span>
        </a>
        <ul className="ml-2 hidden items-center gap-6 lg:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="text-[15px] font-medium text-ink-900 transition-colors hover:text-purple-600">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <span className="flex-1" />
        {!reduced && (
          <button
            type="button"
            onClick={() => setPaused(!paused)}
            aria-pressed={paused}
            className="inline-flex size-11 items-center justify-center rounded-lg border border-line text-ink-600 transition-colors hover:border-purple-300 hover:text-purple-700"
            title={paused ? 'Play animations' : 'Pause animations'}
          >
            {paused ? <Play className="size-4" aria-hidden="true" /> : <Pause className="size-4" aria-hidden="true" />}
            <span className="sr-only">{paused ? 'Play animations' : 'Pause animations'}</span>
          </button>
        )}
        <a href="#demo" className="inline-flex min-h-11 items-center rounded-lg bg-purple-500 px-4 text-[14px] font-bold text-white transition-colors hover:bg-purple-600 md:px-5">
          Book a demo
        </a>
      </nav>

      {/* Journey rail */}
      <div className="mx-auto hidden max-w-[1200px] px-6 pb-2 md:block" aria-label="Tournament journey progress">
        <ol className="relative grid grid-cols-7">
          <span className="absolute left-[7%] right-[7%] top-[5px] h-0.5 rounded bg-line" aria-hidden="true" />
          <motion.span
            className="absolute left-[7%] top-[5px] h-0.5 origin-left rounded bg-linear-to-r from-purple-500 to-gold-500"
            style={{ width: '86%' }}
            initial={false}
            animate={{ scaleX: fill }}
            transition={{ duration: reduced ? 0 : 0.4 }}
            aria-hidden="true"
          />
          {journeySteps.map((s, i) => {
            const on = i <= active
            return (
              <li key={s.n} className="relative flex flex-col items-center gap-1" aria-current={i === active ? 'step' : undefined}>
                <span className={`relative z-10 size-3 rounded-full border-2 transition-colors ${on ? 'border-purple-500 bg-purple-500' : 'border-line bg-white'} ${i === active ? 'ring-4 ring-gold-200' : ''}`} />
                <span className={`text-[12px] font-bold transition-colors ${on ? 'text-purple-700' : 'text-ink-600'}`}>{s.title}</span>
              </li>
            )
          })}
        </ol>
      </div>
      {/* Mobile: compact rail */}
      <div className="h-0.5 w-full bg-line md:hidden" aria-hidden="true">
        <motion.div className="h-full origin-left bg-linear-to-r from-purple-500 to-gold-500" initial={false} animate={{ scaleX: fill }} />
      </div>
    </header>
  )
}
