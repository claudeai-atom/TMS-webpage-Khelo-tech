/* The six "what breaks" fragments, each with a broken face and a fixed face.
   Used by sections/Problems.tsx. Text is demo content; edit freely. */
import type { ReactNode } from 'react'
import { AlarmClock, BadgeCheck, CheckCircle2, FileSpreadsheet, FileText, TrendingUp } from 'lucide-react'
import { athlete } from '../data'
import { Avatar, LiveBadge, Sparkline, Tag } from './ui'

const card = 'h-full rounded-xl border p-3.5 text-[13px] leading-snug'
const brokenCard = `${card} border-dashed border-clash-300 bg-white`
const fixedCard = `${card} border-line bg-white shadow-e1`
const Title = ({ children }: { children: ReactNode }) => <p className="mb-2 text-[12px] font-bold uppercase tracking-[0.06em] text-ink-600">{children}</p>

export type FragmentKey = 'schedule' | 'sheet' | 'docs' | 'rounds' | 'ranking' | 'athlete'

export function BrokenFragment({ k }: { k: FragmentKey }) {
  switch (k) {
    case 'schedule':
      return (
        <div className={brokenCard}>
          <Title>Court 1 · Saturday</Title>
          <div className="relative h-[74px]">
            <div className="absolute inset-x-0 top-0 rounded-md border border-dashed border-clash-300 bg-clash-50 px-2 py-1.5">
              <span className="font-mono text-[12px]">10:00</span> QF1 · Sharma v Iyer
            </div>
            <div className="absolute inset-x-3 top-7 rounded-md border border-dashed border-clash-300 bg-clash-50 px-2 py-1.5 shadow-e1">
              <span className="font-mono text-[12px]">10:00</span> QF3 · Singh v Das
            </div>
          </div>
          <p className="mt-1 flex items-center gap-1.5 font-bold text-clash-700">
            <AlarmClock className="size-4" aria-hidden="true" /> <span className="font-mono">10:40</span> QF2 not started
          </p>
        </div>
      )
    case 'sheet':
      return (
        <div className={brokenCard}>
          <Title>
            <FileSpreadsheet className="mr-1 inline size-3.5" aria-hidden="true" />
            points_table.xlsx
          </Title>
          <table className="w-full border-collapse font-mono text-[12px]">
            <tbody>
              {[
                ['Dehradun', '3', '#REF!'],
                ['Haridwar', '3', '#REF!'],
                ['Nainital', '#N/A', '3'],
              ].map((r) => (
                <tr key={r[0]}>
                  {r.map((c, i) => (
                    <td key={i} className={`border border-line px-1.5 py-1 ${c.startsWith('#') ? 'bg-clash-50 font-bold text-clash-700' : ''}`}>
                      {c}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
    case 'docs':
      return (
        <div className={`${brokenCard} relative`}>
          <Title>Which one is right?</Title>
          {[
            ['results_v2.xlsx', 'A. Sharma'],
            ['results_FINAL.xlsx', 'M. Iyer'],
            ['results_FINAL(1).xlsx', 'A. Sharmaa'],
          ].map(([f, w], i) => (
            <div key={f} className="mb-1.5 flex items-center justify-between gap-2 rounded-md border border-line bg-mist px-2 py-1" style={{ marginLeft: i * 8 }}>
              <span className="flex min-w-0 items-center gap-1">
                <FileText className="size-3.5 shrink-0 text-ink-600" aria-hidden="true" />
                <span className="truncate font-mono text-[12px]">{f}</span>
              </span>
              <span className="shrink-0 text-[12px] font-bold">{w}</span>
            </div>
          ))}
        </div>
      )
    case 'rounds':
      return (
        <div className={brokenCard}>
          <Title>Copied by hand</Title>
          <p>
            QF1: <b>A. Sharma</b> <span className="font-mono text-[12px]">21-15, 21-18</span>
          </p>
          <p className="my-1 text-ink-600" aria-hidden="true">
            ↓ retyped
          </p>
          <p className="rounded-md bg-clash-50 px-2 py-1">
            SF1: <b className="text-clash-700 underline decoration-wavy">A. Sharmaa</b> v ____
          </p>
          <p className="mt-1.5 text-[12px] font-bold text-clash-700">Score not carried over</p>
        </div>
      )
    case 'ranking':
      return (
        <div className={`${brokenCard} bg-mist`}>
          <Title>State ranking</Title>
          <div className="space-y-1 text-ink-600">
            <p>1. K. Singh</p>
            <p>2. M. Iyer</p>
            <p>4. A. Sharma</p>
          </div>
          <p className="mt-2">
            <Tag tone="clash">Last updated 14 Mar</Tag>
          </p>
        </div>
      )
    case 'athlete':
      return (
        <div className={brokenCard}>
          <Title>Same athlete, 3 records</Title>
          {['Aditi Sharma · 12/03/2008', 'Aditi S. · 03/12/2008', 'A. Sharma · 2007'].map((r) => (
            <p key={r} className="font-mono text-[12px]">
              {r}
            </p>
          ))}
          <div className="mt-2 grid h-9 place-items-center rounded-md border border-dashed border-line text-[12px] font-bold text-ink-600">No performance history</div>
        </div>
      )
  }
}

export function FixedFragment({ k }: { k: FragmentKey }) {
  switch (k) {
    case 'schedule':
      return (
        <div className={fixedCard}>
          <Title>Schedule · 10:00</Title>
          {[
            ['Court 1', 'QF1 · Sharma v Iyer'],
            ['Court 2', 'QF2 · Nair v Rao'],
            ['Court 3', 'QF3 · Singh v Das'],
          ].map(([c, m]) => (
            <p key={c} className="mb-1 flex justify-between gap-2 rounded-md bg-purple-50 px-2 py-1">
              <span className="font-bold text-purple-700">{c}</span>
              <span className="truncate">{m}</span>
            </p>
          ))}
          <Tag tone="ok">No clashes</Tag>
        </div>
      )
    case 'sheet':
      return (
        <div className={fixedCard}>
          <Title>Group A standings</Title>
          {[
            ['1', 'Dehradun', '6'],
            ['2', 'Haridwar', '6'],
            ['3', 'Nainital', '3'],
          ].map((r) => (
            <p key={r[1]} className="flex justify-between border-b border-line py-1 last:border-0">
              <span>
                <span className="mr-2 font-mono text-[12px] text-ink-600">{r[0]}</span>
                {r[1]}
              </span>
              <span className="font-mono font-semibold">{r[2]} pts</span>
            </p>
          ))}
        </div>
      )
    case 'docs':
      return (
        <div className={fixedCard}>
          <div className="mb-2 flex items-center justify-between">
            <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-ink-600">Results</p>
            <LiveBadge />
          </div>
          <p className="font-bold">SF1 · A. Sharma bt M. Iyer</p>
          <p className="font-mono text-[12px] text-ink-600">21-17, 19-21, 21-18</p>
          <p className="mt-2 text-[12px] text-ink-600">Same page for officials, teams and fans</p>
        </div>
      )
    case 'rounds':
      return (
        <div className={fixedCard}>
          <Title>Bracket</Title>
          <div className="flex items-center gap-2">
            <div className="rounded-md border border-purple-300 bg-purple-50 px-2 py-1 font-bold">A. Sharma</div>
            <span className="h-0.5 flex-1 bg-purple-500" aria-hidden="true" />
            <div className="rounded-md border border-purple-300 bg-white px-2 py-1 font-bold">SF1</div>
          </div>
          <p className="mt-2 flex items-center gap-1.5 text-[12px] font-bold text-ok-700">
            <CheckCircle2 className="size-4" aria-hidden="true" /> Advanced automatically
          </p>
        </div>
      )
    case 'ranking':
      return (
        <div className={fixedCard}>
          <Title>State ranking · live</Title>
          <p className="py-0.5">1. K. Singh</p>
          <p className="flex items-center justify-between rounded-md bg-gold-50 px-1.5 py-0.5 font-bold">
            2. A. Sharma
            <span className="flex items-center gap-1 text-[12px] text-ok-700">
              <TrendingUp className="size-3.5" aria-hidden="true" />2
            </span>
          </p>
          <p className="py-0.5">3. M. Iyer</p>
        </div>
      )
    case 'athlete':
      return (
        <div className={fixedCard}>
          <div className="flex items-center gap-2.5">
            <Avatar initials={athlete.initials} size="sm" />
            <div className="min-w-0">
              <p className="flex items-center gap-1 font-bold">
                {athlete.name} <BadgeCheck className="size-4 text-purple-500" aria-label="Verified" />
              </p>
              <p className="truncate text-[12px] text-ink-600">{athlete.meta}</p>
            </div>
          </div>
          <Sparkline data={athlete.trend} className="mt-2 h-9 w-full" />
        </div>
      )
  }
}
