/* A number that tweens to its new value (used by the scheduling KPIs). */
import { useEffect, useRef } from 'react'
import { animate } from 'motion/react'
import { useMotionPrefs } from '../lib/motion'

export default function AnimatedNumber({ value, format = (n) => String(Math.round(n)), className = '' }: { value: number; format?: (n: number) => string; className?: string }) {
  const { still } = useMotionPrefs()
  const ref = useRef<HTMLSpanElement>(null)
  const last = useRef(value)
  const fmt = useRef(format)
  fmt.current = format
  useEffect(() => {
    const format = fmt.current
    const el = ref.current
    if (!el) return
    el.textContent = format(last.current)
    if (still || last.current === value) {
      el.textContent = format(value)
      last.current = value
      return
    }
    const controls = animate(last.current, value, {
      duration: 0.8,
      ease: 'easeOut',
      onUpdate: (v) => {
        el.textContent = format(v)
      },
    })
    last.current = value
    return () => controls.stop()
  }, [value, still])
  return (
    <span ref={ref} className={className} />
  )
}
