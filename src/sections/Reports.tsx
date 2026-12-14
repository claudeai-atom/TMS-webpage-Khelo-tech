/* 8. Rankings and reports: a bento of the outputs a board or ministry asks for. */
import { motion } from 'motion/react'
import { ArrowDownToLine, RefreshCcw, TrendingDown, TrendingUp } from 'lucide-react'
import { reports } from '../data'
import { ease, useMotionPrefs } from '../lib/motion'
import { Container, Reveal, SectionHeader } from '../components/ui'

const tile = 'h-full rounded-2xl border border-line bg-white p-5 shadow-e1 md:p-6'

function Bars({ rows }: { rows: { label: string; v: number }[] }) {
  const { reduced } = useMotionPrefs()
  return (
    <ul className="mt-4 space-y-3">
      {rows.map((r, i) => (
        <li key={r.label}>
          <div className="flex justify-between text-[14px]">
            <span>{r.label}</span>
            <span className="font-mono font-semibold">{r.v}%</span>
          </div>
          <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-purple-50">
            <motion.div
              className="h-full origin-left rounded-full bg-purple-500"
              style={{ width: `${r.v}%` }}
              initial={reduced ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.8, ease, delay: i * 0.08 }}
            />
          </div>
        </li>
      ))}
    </ul>
  )
}

export default function Reports() {
  const r = reports.ranking
  return (
    <section id="reports" className="bg-mist py-16 md:py-28" aria-labelledby="reports-title">
      <Container>
        <SectionHeader eyebrow={reports.eyebrow} title={reports.title} lead={reports.lead} id="reports-title" />
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Reveal className="md:col-span-2 lg:row-span-2">
            <div className={tile}>
              <h3 className="t-h3">{r.title}</h3>
              <table className="mt-4 w-full text-[15px]">
                <thead>
                  <tr className="text-left text-[12px] uppercase tracking-[0.06em] text-ink-600">
                    <th className="py-2 font-bold">Rank</th>
                    <th className="py-2 font-bold">Athlete</th>
                    <th className="py-2 text-right font-bold">Events</th>
                    <th className="py-2 text-right font-bold">Points</th>
                  </tr>
                </thead>
                <tbody>
                  {r.rows.map((row) => (
                    <tr key={row.name} className={`border-t border-line ${row.move > 0 ? 'bg-gold-50' : ''}`}>
                      <td className="py-3 pl-1 font-mono">
                        {row.rank}
                        {row.move > 0 && (
                          <span className="ml-2 inline-flex items-center gap-0.5 text-[12px] font-bold text-ok-700">
                            <TrendingUp className="size-3.5" aria-hidden="true" />
                            {row.move}
                            <span className="sr-only"> places up</span>
                          </span>
                        )}
                        {row.move < 0 && (
                          <span className="ml-2 inline-flex items-center gap-0.5 text-[12px] font-bold text-ink-600">
                            <TrendingDown className="size-3.5" aria-hidden="true" />
                            {-row.move}
                            <span className="sr-only"> place down</span>
                          </span>
                        )}
                      </td>
                      <td className={`py-3 ${row.move > 0 ? 'font-bold' : ''}`}>{row.name}</td>
                      <td className="py-3 text-right font-mono">{row.events}</td>
                      <td className="py-3 text-right font-mono">{row.pts.toLocaleString('en-IN')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <a href="#formats" className="mt-5 inline-flex items-center gap-2 rounded-lg border border-dashed border-purple-300 px-3 py-2 text-[14px] font-bold text-purple-700 hover:bg-purple-50">
                <RefreshCcw className="size-4" aria-hidden="true" />
                {r.loopNote}
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.06}>
            <div className={tile}>
              <h3 className="text-[18px] font-bold">{reports.participation.title}</h3>
              <p className="text-[14px] text-ink-600">{reports.participation.sub}</p>
              <Bars rows={reports.participation.rows} />
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <div className={tile}>
              <h3 className="text-[18px] font-bold">{reports.venues.title}</h3>
              <p className="text-[14px] text-ink-600">{reports.venues.sub}</p>
              <Bars rows={reports.venues.rows} />
            </div>
          </Reveal>
          <Reveal delay={0.18} className="md:col-span-2">
            <div className={tile}>
              <h3 className="text-[18px] font-bold">{reports.exports.title}</h3>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {reports.exports.items.map((e) => (
                  <li key={e} className="flex items-center justify-between gap-2 rounded-lg border border-line px-3 py-2.5 text-[14px]">
                    <span className="font-medium">{e}</span>
                    <span className="inline-flex items-center gap-1 text-[12px] font-bold text-purple-700">
                      <ArrowDownToLine className="size-3.5" aria-hidden="true" /> PDF · Excel
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
