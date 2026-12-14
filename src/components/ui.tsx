/* Small shared building blocks used by several sections. */
import type { ReactNode } from 'react'
import { motion } from 'motion/react'
import { ease, useMotionPrefs } from '../lib/motion'

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1200px] px-5 md:px-6 ${className}`}>{children}</div>
}

export function SectionHeader({
  eyebrow,
  title,
  lead,
  center = false,
  night = false,
  id,
}: {
  eyebrow: string
  title: ReactNode
  lead?: string
  center?: boolean
  night?: boolean
  id?: string
}) {
  return (
    <Reveal className={center ? 'mx-auto text-center' : ''}>
      <p className={`t-eyebrow mb-3 ${night ? 'text-gold-400' : 'text-purple-700'}`}>{eyebrow}</p>
      <h2 id={id} className={`t-h2 ${center ? 'mx-auto' : ''} max-w-[820px]`}>
        {title}
      </h2>
      {lead && (
        <p className={`t-lead mt-4 max-w-[640px] ${center ? 'mx-auto' : ''} ${night ? 'text-night-text' : 'text-ink-600'}`}>{lead}</p>
      )}
    </Reveal>
  )
}

/** Fade + 16px rise when scrolled into view (DESIGN.md "slow" reveal). */
export function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const { reduced } = useMotionPrefs()
  if (reduced) return <div className={className}>{children}</div>
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, ease, delay }}
    >
      {children}
    </motion.div>
  )
}

/** A light "product window" frame for UI mocks. */
export function Frame({ title, right, children, className = '' }: { title: string; right?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-2xl border border-line bg-white shadow-e3 ${className}`}>
      <div className="flex items-center justify-between gap-3 border-b border-line bg-mist px-4 py-2.5">
        <div className="flex min-w-0 items-center gap-2">
          <span className="flex gap-1" aria-hidden="true">
            <i className="size-2 rounded-full bg-line" />
            <i className="size-2 rounded-full bg-line" />
            <i className="size-2 rounded-full bg-line" />
          </span>
          <span className="truncate text-[13px] font-bold text-ink-900">{title}</span>
        </div>
        {right}
      </div>
      {children}
    </div>
  )
}

export function LiveBadge({ children = 'Live', night = false }: { children?: ReactNode; night?: boolean }) {
  const { still } = useMotionPrefs()
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-[12px] font-bold ${
        night ? 'bg-white/10 text-white' : 'bg-gold-50 text-rest-700'
      }`}
    >
      <span className={`size-2 rounded-full bg-gold-500 ${still ? '' : 'animate-pulse'}`} aria-hidden="true" />
      {children}
    </span>
  )
}

export function Tag({ tone = 'purple', children }: { tone?: 'purple' | 'ok' | 'clash' | 'rest' | 'gold'; children: ReactNode }) {
  const tones = {
    purple: 'bg-purple-50 text-purple-700',
    ok: 'bg-ok-50 text-ok-700',
    clash: 'bg-clash-50 text-clash-700',
    rest: 'bg-rest-50 text-rest-700',
    gold: 'bg-gold-500 text-ink-900',
  }
  return <span className={`inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-0.5 text-[12px] font-bold ${tones[tone]}`}>{children}</span>
}

/** Tiny trend line. `progress` (0..1) controls how much of it is drawn. */
export function Sparkline({ data, className = '', progress = 1, stroke = '#753FC9' }: { data: number[]; className?: string; progress?: number; stroke?: string }) {
  const w = 120
  const hgt = 36
  const min = Math.min(...data) - 4
  const max = Math.max(...data) + 4
  const pts = data.map((v, i) => [(i / (data.length - 1)) * w, hgt - ((v - min) / (max - min)) * hgt])
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ')
  const last = pts[pts.length - 1]
  return (
    <svg viewBox={`-4 -4 ${w + 8} ${hgt + 8}`} className={className} aria-hidden="true">
      <motion.path d={d} fill="none" stroke={stroke} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" initial={false} animate={{ pathLength: progress }} transition={{ duration: 0.6, ease }} />
      <motion.circle cx={last[0]} cy={last[1]} r={4} fill="#FEBD3D" stroke="#fff" strokeWidth={1.5} initial={false} animate={{ opacity: progress >= 1 ? 1 : 0 }} />
    </svg>
  )
}

export function Avatar({ initials, size = 'md' }: { initials: string; size?: 'sm' | 'md' }) {
  return (
    <span
      className={`grid shrink-0 place-items-center rounded-full bg-purple-100 font-bold text-purple-700 ring-2 ring-gold-500 ${
        size === 'sm' ? 'size-8 text-[12px]' : 'size-11 text-[14px]'
      }`}
      aria-hidden="true"
    >
      {initials}
    </span>
  )
}

export function ButtonLink({ href, children, variant = 'primary' }: { href: string; children: ReactNode; variant?: 'primary' | 'accent' | 'outline-night' }) {
  const v = {
    primary: 'bg-purple-500 text-white hover:bg-purple-600 active:bg-purple-700',
    accent: 'bg-gold-500 text-ink-900 hover:bg-gold-600',
    'outline-night': 'border border-white/30 text-white hover:border-white',
  }[variant]
  return (
    <a href={href} className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-lg px-6 text-[16px] font-bold transition-colors duration-150 ${v}`}>
      {children}
    </a>
  )
}
