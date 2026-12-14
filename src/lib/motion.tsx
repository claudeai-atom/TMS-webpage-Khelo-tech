/* Shared motion preferences: reduced motion (OS setting) + the page's
   "Pause animations" button. Every looping or auto-playing visual reads
   `still` from here and shows its final, readable state when it is true. */
import { createContext, useContext, useEffect, useRef, useState, type ReactNode, type RefObject } from 'react'
import { useInView, useReducedMotion } from 'motion/react'

type MotionPrefs = { reduced: boolean; paused: boolean; still: boolean; setPaused: (p: boolean) => void }
const Ctx = createContext<MotionPrefs>({ reduced: false, paused: false, still: false, setPaused: () => {} })

export function MotionPrefsProvider({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion() ?? false
  const [paused, setPaused] = useState(false)
  return <Ctx.Provider value={{ reduced, paused, still: reduced || paused, setPaused }}>{children}</Ctx.Provider>
}
export const useMotionPrefs = () => useContext(Ctx)

/** Standard easing + durations from DESIGN.md section 8. */
export const ease = [0.22, 1, 0.36, 1] as const
export const dur = { fast: 0.15, base: 0.25, slow: 0.4 }

export function useMediaQuery(query: string) {
  const [match, setMatch] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const on = () => setMatch(mq.matches)
    on()
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [query])
  return match
}
/** Desktop = wide enough for the two pinned scroll scenes. */
export const useIsDesktop = () => useMediaQuery('(min-width: 1024px)')

/**
 * Steps 0..count-1 on a timer while the element is on screen.
 * When motion is still (reduced or paused) it returns the last step,
 * so every diagram shows its finished, readable state.
 */
export function useLoopStep(count: number, intervalMs: number, ref: RefObject<Element | null>, holdLastMs = intervalMs * 2) {
  const { still } = useMotionPrefs()
  const inView = useInView(ref, { amount: 0.35 })
  const [step, setStep] = useState(0)
  const stepRef = useRef(0)
  useEffect(() => {
    if (still || !inView) return
    let t: number
    const tick = () => {
      const next = (stepRef.current + 1) % count
      stepRef.current = next
      setStep(next)
      t = window.setTimeout(tick, next === count - 1 ? holdLastMs : intervalMs)
    }
    t = window.setTimeout(tick, intervalMs)
    return () => window.clearTimeout(t)
  }, [still, inView, count, intervalMs, holdLastMs])
  return still ? count - 1 : step
}
