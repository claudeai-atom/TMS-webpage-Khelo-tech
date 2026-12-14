/* 1. Hero: headline, CTAs, live bracket panel, the 4 agreed metrics. */
import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { ArrowDown, Bell, TrendingUp, Trophy } from 'lucide-react'
import { hero, metrics, site } from '../data'
import { ease, useMotionPrefs } from '../lib/motion'
import CountUp from '../components/reactbits/CountUp'
import { ButtonLink, Container, LiveBadge } from '../components/ui'

function useOneShot(steps: number, ms: number) {
  const { still } = useMotionPrefs()
  const [step, setStep] = useState(0)
  useEffect(() => {
    if (still) return
    const timers = Array.from({ length: steps - 1 }, (_, i) => window.setTimeout(() => setStep(i + 1), 700 + ms * (i + 1)))
    return () => timers.forEach(clearTimeout)
  }, [still, steps, ms])
  return still ? steps - 1 : step
}

function Player({ name, win, gold }: { name: string; win?: boolean; gold?: boolean }) {
  return (
    <div
      className={`flex h-10 items-center justify-between rounded-lg border px-3 text-[14px] transition-colors duration-300 ${
        gold ? 'border-gold-500 bg-gold-50 font-bold' : win ? 'border-purple-300 bg-purple-50 font-bold' : 'border-line bg-white text-ink-600'
      }`}
    >
      <span className="truncate">{name}</span>
      {gold && <Trophy className="size-4 shrink-0 text-gold-800" aria-hidden="true" />}
    </div>
  )
}

function BracketPanel() {
  const step = useOneShot(4, 900) // 0 semis · 1 winners marked · 2 lines drawn · 3 final filled
  const [sf1, sf2] = hero.bracket.semis
  return (
    <div className="relative">
      <div className="rounded-2xl border border-line bg-white p-5 text-ink-900 shadow-e3 md:p-6" role="img" aria-label="Live bracket: A. Sharma beat M. Iyer, K. Singh beat P. Das, both advance to the final.">
        <div className="mb-5 flex items-center justify-between gap-3">
          <p className="text-[15px] font-bold">{hero.panelTitle}</p>
          <LiveBadge>{hero.panelBadge}</LiveBadge>
        </div>
        <div className="grid grid-cols-[1fr_28px_1fr] items-center gap-y-3 sm:grid-cols-[1fr_44px_1fr]">
          <div className="space-y-2">
            <p className="t-eyebrow text-ink-600">Semi-final 1</p>
            <Player name={sf1.a} win={step >= 1} />
            <Player name={sf1.b} />
            <p className="font-mono text-[12px] text-ink-600">{sf1.score}</p>
          </div>
          <svg viewBox="0 0 44 200" className="row-span-2 h-full w-full" preserveAspectRatio="none" aria-hidden="true">
            {[60, 140].map((y, i) => (
              <motion.path
                key={y}
                d={`M0 ${y} H22 V100 H44`}
                fill="none"
                stroke="#753FC9"
                strokeWidth={2}
                vectorEffect="non-scaling-stroke"
                initial={false}
                animate={{ pathLength: step >= 2 ? 1 : 0, opacity: step >= 2 ? 1 : 0.2 }}
                transition={{ duration: 0.6, ease, delay: i * 0.15 }}
              />
            ))}
          </svg>
          <div className="row-span-2 space-y-2">
            <p className="t-eyebrow text-ink-600">Final</p>
            <Player name={step >= 3 ? hero.bracket.final.a : 'Winner SF1'} gold={step >= 3} />
            <Player name={step >= 3 ? hero.bracket.final.b : 'Winner SF2'} win={step >= 3} />
            <p className="font-mono text-[12px] text-ink-600">{hero.bracket.final.label}</p>
          </div>
          <div className="space-y-2">
            <p className="t-eyebrow text-ink-600">Semi-final 2</p>
            <Player name={sf2.a} win={step >= 1} />
            <Player name={sf2.b} />
            <p className="font-mono text-[12px] text-ink-600">{sf2.score}</p>
          </div>
        </div>
      </div>
      {/* Floating live cards */}
      <motion.div
        className="absolute -bottom-7 -left-3 hidden items-center gap-3 rounded-xl border border-white/10 bg-night-700 px-4 py-3 text-white shadow-e3 sm:flex md:-left-8"
        initial={false}
        animate={{ opacity: step >= 1 ? 1 : 0, y: step >= 1 ? 0 : 8 }}
        transition={{ duration: 0.4, ease }}
      >
        <Bell className="size-4 text-gold-400" aria-hidden="true" />
        <div>
          <p className="text-[14px] font-bold">{hero.floatCards[0].label}</p>
          <p className="text-[12px] text-night-text">{hero.floatCards[0].sub}</p>
        </div>
      </motion.div>
      <motion.div
        className="absolute -bottom-7 right-3 flex items-center gap-3 rounded-xl border border-white/10 bg-night-700 px-4 py-3 text-white shadow-e3 md:-right-6"
        initial={false}
        animate={{ opacity: step >= 3 ? 1 : 0, y: step >= 3 ? 0 : 8 }}
        transition={{ duration: 0.4, ease }}
      >
        <TrendingUp className="size-4 text-gold-400" aria-hidden="true" />
        <div>
          <p className="text-[14px] font-bold">{hero.floatCards[1].label}</p>
          <p className="text-[12px] text-night-text">{hero.floatCards[1].sub}</p>
        </div>
      </motion.div>
    </div>
  )
}

export default function Hero() {
  const { reduced } = useMotionPrefs()
  return (
    <section id="top" className="bg-stadium on-night overflow-hidden pb-16 pt-14 text-white md:pb-24 md:pt-20" aria-labelledby="hero-title">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-[5fr_6fr] lg:gap-16">
          <div>
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-1.5 text-[12px] font-bold tracking-[0.04em]">
              <span className="size-2 rounded-full bg-gold-500" aria-hidden="true" />
              {hero.eyebrow}
            </p>
            <h1 id="hero-title" className="t-display">
              {hero.titleA} <span className="text-gold-500">{hero.titleB}</span>
            </h1>
            <p className="t-lead mt-5 max-w-[560px] text-night-text">{hero.lead}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={site.demoHref} variant="accent">
                {hero.primaryCta}
              </ButtonLink>
              <ButtonLink href="#problems" variant="outline-night">
                {hero.secondaryCta} <ArrowDown className="size-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          </div>
          <div className="px-1 sm:px-4 lg:px-0">
            <BracketPanel />
          </div>
        </div>

        <dl className="mt-20 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-white/10 pt-10 md:mt-24 lg:grid-cols-4">
          {metrics.map((m) => (
            <div key={m.label}>
              <dt className="sr-only">{m.label}</dt>
              <dd className="font-mono text-[36px] font-semibold leading-none tracking-[-0.02em] text-gold-400 md:text-[52px]">
                {'text' in m ? (
                  m.text
                ) : reduced ? (
                  `${m.prefix ?? ''}${m.value}${m.suffix ?? ''}`
                ) : (
                  <span aria-label={`${m.prefix ?? ''}${m.value}${m.suffix ?? ''}`}>
                    {m.prefix}
                    <CountUp to={m.value!} duration={1.6} />
                    {m.suffix}
                  </span>
                )}
              </dd>
              <dd className="mt-2 text-[15px] text-night-text" aria-hidden="true">
                {m.label}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  )
}
