/* 2. What breaks when tournaments scale.
   Desktop (>=1024px, motion allowed): a pinned scroll scene. Six broken
   fragments land on a messy desk one by one, then fly into one clean
   dashboard and turn into their fixed versions.
   Mobile / reduced motion: a static "Today" grid and a "With TMS" dashboard. */
import { useRef, useState } from 'react'
import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from 'motion/react'
import { CheckCircle2, CircleAlert } from 'lucide-react'
import { problems } from '../data'
import { useIsDesktop, useMotionPrefs } from '../lib/motion'
import { BrokenFragment, FixedFragment, type FragmentKey } from '../components/ProblemFragments'
import { Container, Frame, LiveBadge, Reveal, SectionHeader } from '../components/ui'

/** Where each fragment sits on the "messy desk", as an offset from its dashboard cell. */
const scatter = [
  { x: '-18%', y: '-10%', r: -7 },
  { x: '10%', y: '22%', r: 5 },
  { x: '24%', y: '-16%', r: 8 },
  { x: '-12%', y: '18%', r: 6 },
  { x: '14%', y: '-20%', r: -5 },
  { x: '20%', y: '12%', r: -9 },
]
const appearAt = (i: number) => 0.05 + i * 0.075 // when fragment i lands (0..1 of the scene)
const FLY = [0.56, 0.72] as const // fragments fly into the dashboard
const SWAP = [0.66, 0.78] as const // broken face -> fixed face
const FIX_PHASE = 0.64 // captions switch from problem to fix

function SceneFragment({ i, k, p }: { i: number; k: FragmentKey; p: MotionValue<number> }) {
  const a = appearAt(i)
  const s = scatter[i]
  const opacity = useTransform(p, [a, a + 0.04], [0, 1])
  const x = useTransform(p, [FLY[0], FLY[1]], [s.x, '0%'])
  const lift = useTransform(p, [a, a + 0.05], [40, 0])
  const y = useTransform(p, [FLY[0], FLY[1]], [s.y, '0%'])
  const rotate = useTransform(p, [FLY[0], FLY[1]], [s.r, 0])
  const brokenOpacity = useTransform(p, [SWAP[0], SWAP[1]], [1, 0])
  const fixedOpacity = useTransform(p, [SWAP[0], SWAP[1]], [0, 1])
  return (
    <motion.div style={{ opacity, y: lift }} className="relative h-full">
      <motion.div style={{ x, y, rotate }} className="relative h-full">
        <motion.div style={{ opacity: brokenOpacity }} className="absolute inset-0">
          <BrokenFragment k={k} />
        </motion.div>
        <motion.div style={{ opacity: fixedOpacity }} className="absolute inset-0">
          <FixedFragment k={k} />
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

function PinnedScene() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const [active, setActive] = useState(-1)
  const [fixed, setFixed] = useState(false)
  useMotionValueEvent(p, 'change', (v) => {
    let idx = -1
    problems.items.forEach((_, i) => {
      if (v >= appearAt(i)) idx = i
    })
    setActive(idx)
    setFixed(v >= FIX_PHASE)
  })
  const frameOpacity = useTransform(p, [0.6, 0.74], [0, 1])
  const payoffOpacity = useTransform(p, [0.8, 0.88], [0, 1])
  const payoffY = useTransform(p, [0.8, 0.88], [16, 0])
  const hintOpacity = useTransform(p, [0, 0.05], [1, 0])

  return (
    <div ref={ref} className="relative h-[340vh]">
      <div className="sticky top-0 flex h-screen items-center pt-[104px] pb-4">
        <Container className="grid grid-cols-[minmax(0,380px)_minmax(0,1fr)] gap-12">
          {/* Left: story captions */}
          <div className="flex flex-col justify-center">
            <p className="t-eyebrow mb-3 text-purple-700">{problems.eyebrow}</p>
            <h2 id="problems-title" className="text-[32px] font-bold leading-[1.15] tracking-[-0.015em] xl:text-[38px] [@media(max-height:760px)]:text-[30px]">
              {problems.title}
            </h2>
            <ol className="mt-5 space-y-1" aria-live="polite">
              {problems.items.map((it, i) => {
                const seen = i <= active
                return (
                  <li
                    key={it.key}
                    className={`flex items-start gap-2.5 rounded-lg px-3 py-1.5 text-[15px] transition-colors duration-300 ${
                      fixed ? 'text-ink-900' : i === active ? 'bg-clash-50 text-ink-900' : seen ? 'text-ink-900' : 'text-ink-600/60'
                    }`}
                  >
                    {fixed ? (
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-purple-500" aria-hidden="true" />
                    ) : (
                      <CircleAlert className={`mt-0.5 size-4 shrink-0 ${seen ? 'text-clash-700' : 'text-line'}`} aria-hidden="true" />
                    )}
                    <span>
                      <b>{fixed ? it.fix : it.pain}</b>
                      {!fixed && i === active && <span className="block text-[14px] text-ink-600">{it.painLine}</span>}
                    </span>
                  </li>
                )
              })}
            </ol>
            <motion.p style={{ opacity: payoffOpacity, y: payoffY }} className="mt-4 text-[20px] font-bold leading-snug text-purple-700">
              {problems.payoff}
            </motion.p>
          </div>

          {/* Right: desk -> dashboard */}
          <div className="relative flex items-center">
            <div className="relative w-full">
              <motion.div style={{ opacity: frameOpacity }} className="absolute inset-0 rounded-2xl border border-line bg-white shadow-e3" aria-hidden="true">
                <div className="flex items-center justify-between rounded-t-2xl border-b border-line bg-mist px-4 py-2.5">
                  <span className="text-[13px] font-bold">{problems.dashboardTitle}</span>
                  <LiveBadge />
                </div>
              </motion.div>
              <div className="relative grid w-full grid-cols-3 grid-rows-[repeat(2,176px)] gap-3 p-4 pt-14 [@media(max-height:760px)]:grid-rows-[repeat(2,160px)]" aria-hidden="true">
                {problems.items.map((it, i) => (
                  <SceneFragment key={it.key} i={i} k={it.key as FragmentKey} p={p} />
                ))}
              </div>
            </div>
            <motion.p style={{ opacity: hintOpacity }} className="pointer-events-none absolute inset-x-0 -bottom-2 text-center text-[13px] text-ink-600">
              Scroll to see what breaks
            </motion.p>
          </div>
        </Container>
      </div>
    </div>
  )
}

function StaticScene() {
  return (
    <Container>
      <SectionHeader eyebrow={problems.eyebrow} title={problems.title} id="problems-title" />
      <h3 className="t-eyebrow mt-10 mb-4 text-clash-700">Today</h3>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {problems.items.map((it) => (
          <li key={it.key}>
            <Reveal>
              <p className="font-bold">{it.pain}</p>
              <p className="mb-3 text-[15px] text-ink-600">{it.painLine}</p>
              <div className="h-[170px]" aria-hidden="true">
                <BrokenFragment k={it.key as FragmentKey} />
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
      <h3 className="t-eyebrow mt-14 mb-4 text-purple-700">With TMS</h3>
      <Reveal>
        <Frame title={problems.dashboardTitle} right={<LiveBadge />}>
          <ul className="grid gap-3 p-3 sm:grid-cols-2 lg:grid-cols-3">
            {problems.items.map((it) => (
              <li key={it.key}>
                <div className="h-[160px]" aria-hidden="true">
                  <FixedFragment k={it.key as FragmentKey} />
                </div>
                <p className="mt-2 flex items-start gap-2 px-1 text-[14px] font-bold">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-purple-500" aria-hidden="true" />
                  {it.fix}
                </p>
              </li>
            ))}
          </ul>
        </Frame>
      </Reveal>
      <p className="mt-8 text-[22px] font-bold text-purple-700">{problems.payoff}</p>
    </Container>
  )
}

export default function Problems() {
  const desktop = useIsDesktop()
  const { reduced } = useMotionPrefs()
  const pinned = desktop && !reduced
  return (
    <section id="problems" className={`bg-mist ${pinned ? '' : 'py-16 md:py-24'}`} aria-labelledby="problems-title">
      {pinned ? <PinnedScene /> : <StaticScene />}
    </section>
  )
}
