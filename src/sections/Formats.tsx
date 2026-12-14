/* 5. Formats: a bento of live, self-animating format diagrams.
   Everything is visible without clicking. Tile order and sizes: `layout` below. */
import { Check } from 'lucide-react'
import { formats, type FormatKey } from '../data'
import SpotlightCard from '../components/reactbits/SpotlightCard'
import { formatAlt, formatDiagrams } from '../components/FormatDiagrams'
import { Container, Reveal, SectionHeader } from '../components/ui'

/** Bento sizing per tile (Tailwind classes). */
const layout: Partial<Record<FormatKey, string>> = {
  groupsko: 'md:col-span-2 lg:row-span-2',
  heats: 'md:col-span-2',
}

export default function Formats() {
  return (
    <section id="formats" className="bg-white py-16 md:py-28" aria-labelledby="formats-title">
      <Container>
        <SectionHeader eyebrow={formats.eyebrow} title={formats.title} lead={formats.lead} id="formats-title" />
        <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {formats.items.map((f, i) => {
            const Diagram = formatDiagrams[f.key]
            const big = f.key === 'groupsko'
            return (
              <li key={f.key} className={layout[f.key] ?? ''}>
                <Reveal className="h-full" delay={(i % 4) * 0.06}>
                  <SpotlightCard
                    theme="light"
                    spotlightColor="#753FC9"
                    intensity={0.12}
                    borderGlow={0.5}
                    flare={false}
                    className="flex h-full flex-col"
                    style={{ borderRadius: 16, padding: big ? 28 : 20 }}
                  >
                    <h3 className={big ? 't-h3' : 'text-[18px] font-bold leading-snug'}>{f.name}</h3>
                    <p className="mt-1 text-[14px] text-ink-600">{f.desc}</p>
                    <div className={`my-5 flex-1 ${big ? 'lg:mt-8' : ''}`} role="img" aria-label={formatAlt[f.key]}>
                      <div className="w-full" aria-hidden="true">
                        <Diagram />
                      </div>
                    </div>
                    <p className="mt-auto border-t border-line pt-3 text-[13px] font-bold text-purple-700">Best for: {f.best}</p>
                  </SpotlightCard>
                </Reveal>
              </li>
            )
          })}
        </ul>
        <Reveal>
          <ul className="mt-8 flex flex-wrap gap-2" aria-label="Also included">
            {formats.extras.map((e) => (
              <li key={e} className="inline-flex items-center gap-1.5 rounded-full bg-purple-50 px-3.5 py-2 text-[14px] font-medium text-purple-700">
                <Check className="size-4" aria-hidden="true" />
                {e}
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  )
}
