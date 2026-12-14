import { useEffect, useRef, useState, type ReactNode } from 'react'
import { motion } from 'motion/react'
import { ArrowDown, ArrowDownToLine, ArrowRight, ArrowUpRight, Check, Menu, Pause, Play, RotateCcw, X } from 'lucide-react'
import logo from '../../assets/khelo-tech-logo.png'
import { autoPlan, formats, latePlan, manualPlan, reports, scheduleConfig, scheduleMatches, site, type FormatKey } from '../../data'
import { clock, computeKpis } from '../../lib/schedule'
import { ease, useLoopStep, useMotionPrefs } from '../../lib/motion'
import './story.css'
import LiveArena from './LiveArena'
import TournamentJourney from './TournamentJourney'

const chapters = [
  { id: 'journey', label: 'The journey' },
  { id: 'arena', label: 'Matchday' },
  { id: 'scheduling', label: 'Scheduling' },
  { id: 'scoring', label: 'Live results' },
]

function Arrow({ down = false }: { down?: boolean }) {
  const Icon = down ? ArrowDown : ArrowUpRight
  return <Icon size={18} aria-hidden="true" />
}

function Label({ children, number }: { children: ReactNode; number?: string }) {
  return <p className="story-label">{number && <span>{number} /</span>}{children}</p>
}

function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const { still } = useMotionPrefs()
  return <motion.div className={className} initial={still ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: still ? 0 : 0.7, ease }}>{children}</motion.div>
}

function StoryNav() {
  const [open, setOpen] = useState(false)
  const { still, paused, reduced, setPaused } = useMotionPrefs()
  useEffect(() => {
    if (!open) return
    const close = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [open])
  return <header className="story-nav on-night">
    <a className="story-skip" href="#main">Skip to content</a>
    <nav className="story-wrap story-nav-inner" aria-label="Main">
      <a className="story-brand" href="#top" aria-label="Khelo Tech home"><img src={logo} alt="" /><span>KHELO TECH<small>THE SYSTEM BEHIND THE SPORT</small></span></a>
      <div className="story-nav-links">{chapters.map(c => <a key={c.id} href={`#${c.id}`}>{c.label}</a>)}</div>
      <div className="story-nav-actions">
        {!reduced && <button className="story-icon-button" onClick={() => setPaused(!paused)} aria-pressed={paused} aria-label={still ? 'Play animations' : 'Pause animations'} title={still ? 'Play animations' : 'Pause animations'}>{still ? <Play size={16} /> : <Pause size={16} />}</button>}
        <a className="story-button story-button-small" href="#demo">Let’s talk <Arrow /></a>
        <button className="story-menu-toggle story-icon-button" aria-expanded={open} aria-controls="story-mobile-menu" aria-label={open ? 'Close navigation' : 'Open navigation'} onClick={() => setOpen(!open)}>{open ? <X size={21} /> : <Menu size={21} />}</button>
      </div>
    </nav>
    {open && <nav id="story-mobile-menu" className="story-mobile-menu" aria-label="Mobile navigation">{chapters.map(c => <a key={c.id} href={`#${c.id}`} onClick={() => setOpen(false)}>{c.label}<Arrow /></a>)}<a href="#demo" onClick={() => setOpen(false)}>Book a demo <Arrow /></a></nav>}
  </header>
}

/** An open tournament tree: the moving gold signal is the athlete's path. */
function HeroGraphic() {
  const ref = useRef<HTMLDivElement>(null)
  const step = useLoopStep(5, 1400, ref, 3200)
  const { still } = useMotionPrefs()
  const rows = [92, 140, 188, 236, 284, 332, 380, 428]
  const names = ['A. SHARMA', 'R. NAIR', 'M. IYER', 'S. RAO', 'K. SINGH', 'N. KUMAR', 'P. DAS', 'T. SEN']
  return <div ref={ref} className="hero-graphic">
    <div className="graphic-meta"><span><i /> A TOURNAMENT IN MOTION</span><span>ILLUSTRATIVE DEMO</span></div>
    <svg viewBox="0 0 680 520" role="img" aria-labelledby="hero-graphic-title">
      <title id="hero-graphic-title">Eight athletes enter. Winners advance through quarter-finals and semi-finals. Aditi Sharma reaches the final and her season ranking updates.</title>
      <defs><linearGradient id="signal-gold"><stop stopColor="#753fc9" /><stop offset="1" stopColor="#febd3d" /></linearGradient></defs>
      <g className="arena-lines" fill="none" stroke="currentColor">
        <ellipse cx="385" cy="270" rx="272" ry="214" /><ellipse cx="385" cy="270" rx="240" ry="184" /><ellipse cx="385" cy="270" rx="208" ry="154" />
        <path d="M113 270H657M385 56V484" />
      </g>
      <g className="svg-meta"><text x="32" y="42">01 / THE FIELD</text><text x="264" y="42">02 / THE DRAW</text><text x="483" y="42">03 / THE MOMENT</text></g>
      {rows.map((y, i) => <g key={y}>
        <text x="32" y={y + 5} className={i === 0 ? 'svg-name active' : 'svg-name'}>{names[i]}</text>
        <circle cx="198" cy={y} r="3" fill={i === 0 ? 'var(--color-gold-500)' : 'var(--color-purple-400)'} />
        <motion.path d={`M205 ${y} H235 V${Math.floor(i / 2) * 96 + 116} H306`} className="tree-path" initial={false} animate={{ opacity: step >= 1 ? 0.65 : 0.18 }} />
      </g>)}
      {[116, 212, 308, 404].map((y, i) => <g key={y}>
        <circle cx="310" cy={y} r="5" className="tree-node" />
        <motion.path d={`M316 ${y} H358 V${i < 2 ? 164 : 356} H410`} className="tree-path" initial={false} animate={{ opacity: step >= 2 ? 0.7 : 0.12 }} />
      </g>)}
      {[164, 356].map(y => <g key={y}><circle cx="415" cy={y} r="6" className="tree-node" /><motion.path d={`M422 ${y} H457 V260 H530`} className="tree-path" initial={false} animate={{ opacity: step >= 3 ? 0.8 : 0.12 }} /></g>)}
      <motion.path d="M198 92H235V116H358V164H457V260H543" className="winner-path" initial={false} animate={{ pathLength: step / 4 }} transition={{ duration: still ? 0 : 1.2, ease }} />
      <motion.g initial={false} animate={{ opacity: step >= 3 ? 1 : 0.4 }}>
        <circle cx="548" cy="260" r="35" className="champion-ring" /><circle cx="548" cy="260" r="27" className="champion-disc" />
        <path d="M536 249H560V260Q560 272 548 275Q536 272 536 260ZM536 253H529V258Q529 266 538 266M560 253H567V258Q567 266 558 266M548 275V282M540 283H556" className="trophy-line" />
        <text x="548" y="320" textAnchor="middle" className="svg-champion">A. SHARMA</text><text x="548" y="342" textAnchor="middle" className="svg-meta">THE RESULT LIVES ON</text>
      </motion.g>
      <path d="M548 365V439H414" className="tree-path" strokeDasharray="3 6" />
      <motion.g initial={false} animate={{ opacity: step >= 4 ? 1 : 0.2, y: step >= 4 ? 0 : 8 }} transition={{ duration: still ? 0 : 0.5 }}>
        <text x="415" y="435" textAnchor="end" className="svg-rank">#4 → #2</text><text x="415" y="456" textAnchor="end" className="svg-meta">SEASON RANKING</text>
      </motion.g>
    </svg>
    <div className="graphic-caption"><span className="signal-dot" /><p>{['Entries verified. The field is ready.', 'Draw generated. Every athlete has a place.', 'Winners advance. The next match takes shape.', 'A result recorded. The tournament moves on.', 'Tournament over. The athlete’s story continues.'][step]}</p><span className="graphic-counter">0{step + 1}<span> / 05</span></span></div>
  </div>
}

function Hero() {
  return <section id="top" className="story-hero on-night" aria-labelledby="hero-title">
    <div className="story-wrap hero-grid">
      <Reveal className="hero-copy">
        <Label>ATOM™ / TOURNAMENT MANAGEMENT</Label>
        <h1 id="hero-title">Every match.<br />One <em>continuous</em><br />story.</h1>
        <p className="hero-description">From the first entry to the final ranking. Run your entire tournament on a system that moves with the sport.</p>
        <div className="hero-actions"><a className="story-button" href={site.demoHref}>Book a demo <Arrow /></a><a className="story-text-link" href="#journey">Follow the journey <Arrow down /></a></div>
        <p className="hero-byline">One platform. Every format. The whole field.</p>
      </Reveal>
      <HeroGraphic />
    </div>
    <div className="story-wrap hero-bottom"><span className="hero-scroll"><ArrowDown size={16} aria-hidden="true" /> SCROLL TO FOLLOW THE PLAY</span><span>BUILT FOR ORGANISERS. CONNECTED TO ATHLETES.</span></div>
  </section>
}

function Journey() {
  return <section id="arena" className="story-journey story-section" aria-labelledby="arena-title">
    <div className="story-wrap">
      <Reveal className="journey-intro"><Label number="02">THE MATCHDAY IN MOTION</Label><h2 id="arena-title">Sport moves fast.<br /><span className="muted-heading">Your operations should keep up.</span></h2><p>A match runs long. The next players are waiting. Watch ATOM adjust the operation around the game, while the rest of the arena keeps playing.</p></Reveal>
      <LiveArena />
      <div id="athlete" className="athlete-story">
        <Reveal className="athlete-intro"><span className="athlete-monogram" aria-hidden="true">AS<span><Check size={13} /></span></span><div><Label>ONE ATHLETE. ONE RECORD.</Label><h3>Meet Aditi.<br />Already ready to play.</h3><p>Her verified ATOM profile enters with her. Results, rankings and season history return to the same record.</p><small>ADITI SHARMA · U-19 BADMINTON · DEMO ATHLETE</small></div></Reveal>
        <div className="athlete-history">{[
          ['01', 'She enters.', 'Profile and eligibility travel with the entry.', 'VERIFIED'],
          ['02', 'She competes.', 'Every match adds to her tournament history.', 'QF → SF → FINAL'],
          ['03', 'Her story grows.', 'A new result. An updated ranking. Ready for what’s next.', '#4 → #2'],
        ].map(([n, title, line, stat]) => <Reveal key={n} className="athlete-history-row"><span>{n}</span><div><h4>{title}</h4><p>{line}</p></div><strong>{stat}</strong></Reveal>)}</div>
      </div>
    </div>
  </section>
}

/** Each format is a topology, not a miniature UI screenshot. */
function FormatGraphic({ format }: { format: FormatKey }) {
  const ref = useRef<HTMLDivElement>(null)
  const step = useLoopStep(5, 950, ref)
  const { still } = useMotionPrefs()
  const isRound = format === 'roundrobin' || format === 'league'
  const isHeat = format === 'heats'
  const isGroups = format === 'groupsko' || format === 'hybrid'
  const nodes = Array.from({ length: 6 }, (_, i) => ({ x: 280 + Math.cos(i * Math.PI / 3 - Math.PI / 2) * 130, y: 205 + Math.sin(i * Math.PI / 3 - Math.PI / 2) * 130 }))
  const edges = nodes.flatMap((a, i) => nodes.slice(i + 1).map((b, j) => ({ a, b, index: i + j })))
  const alt = isRound ? 'Six participants connected by fixtures. Purple paths show matches played.' : isHeat ? 'Six athletes race along lanes. Their finishing times determine the leaderboard.' : isGroups ? 'Two groups play internally. The top two from each group advance to semi-finals and a final.' : format === 'swiss' ? 'Three rounds of pairings, with players grouped by equal points after each round. Everyone continues playing.' : format === 'double' ? 'Upper bracket losers drop to the lower bracket. Both bracket winners meet in the grand final.' : 'Eight entries feed into a draw. The purple line traces qualification to the final.'
  return <div ref={ref} className="format-graphic" role="img" aria-label={alt}>
    <svg viewBox="0 0 560 410" aria-hidden="true">
      {format === 'swiss' ? <>
        {[0, 1, 2].map(round => <g key={round}>
          <text x={90 + round * 185} y="48" textAnchor="middle" className="format-svg-label">ROUND {round + 1}</text>
          {Array.from({ length: 3 }, (_, pair) => <g key={pair}>
            <text x={90 + round * 185} y={92 + pair * 95} textAnchor="middle" className="format-svg-label">{round === 0 ? '0 : 0 PTS' : round === 1 ? ['1 : 1 PTS', '1 : 0 PTS', '0 : 0 PTS'][pair] : ['2 : 2 PTS', '1 : 1 PTS', '0 : 0 PTS'][pair]}</text>
            <path d={`M${65 + round * 185} ${115 + pair * 95}H${115 + round * 185}`} className="format-edge" />
            {[0, 1].map(player => <g key={player}><circle cx={65 + round * 185 + player * 50} cy={115 + pair * 95} r="16" className="format-player" /><text x={65 + round * 185 + player * 50} y={120 + pair * 95} textAnchor="middle" className="format-player-label">{(round === 0 ? ['A', 'B', 'C', 'D', 'E', 'F'] : round === 1 ? ['A', 'C', 'E', 'B', 'D', 'F'] : ['A', 'E', 'C', 'D', 'B', 'F'])[pair * 2 + player]}</text></g>)}
          </g>)}
          {round < 2 && <motion.path d={`M${133 + round * 185} 210H${227 + round * 185}`} className="format-winner" initial={false} animate={{ pathLength: step > round ? 1 : 0 }} transition={{ duration: still ? 0 : 0.6 }} />}
        </g>)}
        <text x="280" y="390" textAnchor="middle" className="format-svg-label">RE-PAIR BY POINTS. EVERYONE PLAYS ON.</text>
      </> : isGroups ? <>
        {[0, 1].map(group => <g key={group}>
          <text x="88" y={36 + group * 185} textAnchor="middle" className="format-svg-label">GROUP {group === 0 ? 'A' : 'B'}</text>
          {[0, 1, 2, 3].map(i => <g key={i}><circle cx={i % 2 ? 130 : 46} cy={75 + Math.floor(i / 2) * 72 + group * 185} r="17" className="format-player" /><text x={i % 2 ? 130 : 46} y={80 + Math.floor(i / 2) * 72 + group * 185} textAnchor="middle" className="format-player-label">{'ABCDEFGH'[group * 4 + i]}</text></g>)}
          <path d={`M46 ${75 + group * 185}H130V${147 + group * 185}H46ZM46 ${75 + group * 185}L130 ${147 + group * 185}M130 ${75 + group * 185}L46 ${147 + group * 185}`} className="format-edge" />
          <text x="88" y={180 + group * 185} textAnchor="middle" className="format-svg-label">TOP 2 QUALIFY</text>
          {[0, 1].map(i => <motion.path key={i} d={`M155 ${75 + group * 185 + i * 72}H210V${105 + (group * 2 + i) * 65}H264`} className="format-edge played" initial={false} animate={{ pathLength: step >= 1 ? 1 : 0 }} transition={{ duration: still ? 0 : 0.6 }} />)}
        </g>)}
        <text x="284" y="36" textAnchor="middle" className="format-svg-label">SEMI-FINALS</text><text x="484" y="36" textAnchor="middle" className="format-svg-label">FINAL</text>
        {[105, 170, 235, 300].map((y, i) => <g key={y}><circle cx="273" cy={y} r="7" className="format-player" /><path d={`M281 ${y}H325V${i < 2 ? 138 : 268}H380`} className="format-edge" /></g>)}
        {[138, 268].map(y => <g key={y}><circle cx="385" cy={y} r="8" className="format-player" /><path d={`M393 ${y}H433V203H480`} className="format-edge" /></g>)}
        <motion.path d="M273 105H325V138H433V203H480" className="format-winner" initial={false} animate={{ pathLength: Math.max(0, (step - 1) / 3) }} transition={{ duration: still ? 0 : 0.8 }} />
        <circle cx="490" cy="203" r="23" className="format-final" /><text x="490" y="209" textAnchor="middle" className="format-final-label">1</text>
        <text x="280" y="401" textAnchor="middle" className="format-svg-label">{format === 'hybrid' ? 'CONFIGURE TWO STAGES. DEFINE WHO ADVANCES.' : 'EARN YOUR PLACE. THEN PLAY FOR THE TITLE.'}</text>
      </> : format === 'double' ? <>
        <text x="160" y="30" textAnchor="middle" className="format-svg-label">UPPER BRACKET</text><text x="150" y="245" textAnchor="middle" className="format-svg-label">LOWER BRACKET</text>
        {[65, 105, 150, 190].map((y, i) => <g key={y}><circle cx="45" cy={y} r="14" className="format-player" /><text x="45" y={y + 5} textAnchor="middle" className="format-player-label">{'ABCD'[i]}</text><path d={`M60 ${y}H110V${i < 2 ? 85 : 170}H178`} className="format-edge" /></g>)}
        {[85, 170].map(y => <g key={y}><circle cx="185" cy={y} r="8" className="format-player" /><path d={`M194 ${y}H240V127H290`} className="format-edge" /></g>)}
        <circle cx="300" cy="127" r="10" className="format-player" /><path d="M311 127H390V210H470" className="format-edge" />
        <path d="M110 105V280H175M110 190V325H175M190 280H230V303H290M190 325H230V303M240 170V265H300M300 265V303M310 303H390V210H470" className="format-lower" />
        {[280, 325].map(y => <circle key={y} cx="182" cy={y} r="8" className="format-player" />)}<circle cx="300" cy="303" r="10" className="format-player" />
        <motion.path d="M110 105V280H182H230V303H300H390V210H470" className="format-winner" initial={false} animate={{ pathLength: step / 4 }} transition={{ duration: still ? 0 : 0.8 }} />
        <circle cx="490" cy="210" r="26" className="format-final" /><text x="490" y="216" textAnchor="middle" className="format-final-label">1</text><text x="490" y="265" textAnchor="middle" className="format-svg-label">GRAND FINAL</text>
        <text x="280" y="390" textAnchor="middle" className="format-svg-label">LOSE ONCE. THERE’S STILL A WAY BACK.</text>
      </> : isRound ? <>
        <circle cx="280" cy="205" r="168" className="format-orbit" />
        {edges.map(({ a, b }, i) => <motion.line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} className={i < step * 4 ? 'format-edge played' : 'format-edge'} initial={false} animate={{ opacity: i < step * 4 ? 1 : 0.2 }} transition={{ duration: still ? 0 : 0.5 }} />)}
        {nodes.map(({ x, y }, i) => <g key={i}><circle cx={x} cy={y} r="24" className="format-player" /><text x={x} y={y + 5} textAnchor="middle" className="format-player-label">{'ABCDEF'[i]}</text></g>)}
        <text x="280" y="390" textAnchor="middle" className="format-svg-label">{format === 'league' ? 'EVERY MATCH BUILDS THE TABLE.' : 'EVERY TEAM. EVERY OPPONENT.'}</text>
      </> : isHeat ? <>
        {[0, 1, 2, 3, 4, 5].map((i) => <g key={i}><text x="20" y={83 + i * 48} className="format-svg-label">0{i + 1}</text><path d={`M60 ${78 + i * 48}H510`} className="format-edge" /><motion.circle cy={78 + i * 48} r="9" className={i === 1 ? 'heat-dot winner' : 'heat-dot'} initial={false} animate={{ cx: 75 + (step / 4) * (350 + [12, 60, 24, 40, 6, 30][i]) }} transition={{ duration: still ? 0 : 0.9, ease }} /></g>)}
        <path d="M495 48V350" className="finish-line" /><text x="280" y="390" textAnchor="middle" className="format-svg-label">ONE HEAT. EVERY PERFORMANCE RANKED.</text>
      </> : <>
        {Array.from({ length: 8 }, (_, i) => <g key={i}><circle cx="65" cy={65 + i * 38} r="6" className="format-player" /><path d={`M72 ${65 + i * 38}H140V${84 + Math.floor(i / 2) * 76}H210`} className="format-edge" /><text x="36" y={70 + i * 38} className="format-svg-label">{'ABCDEFGH'[i]}</text></g>)}
        {[84, 160, 236, 312].map((y, i) => <g key={y}><circle cx="215" cy={y} r="7" className="format-player" /><path d={`M222 ${y}H280V${i < 2 ? 122 : 274}H345`} className="format-edge" /></g>)}
        {[122, 274].map(y => <g key={y}><circle cx="350" cy={y} r="8" className="format-player" /><path d={`M358 ${y}H400V198H470`} className="format-edge" /></g>)}
        <motion.path d="M65 65H140V84H280V122H400V198H475" className="format-winner" initial={false} animate={{ pathLength: step / 4 }} transition={{ duration: still ? 0 : 0.9 }} />
        <circle cx="485" cy="198" r="26" className="format-final" /><text x="485" y="204" textAnchor="middle" className="format-final-label">1</text>
        <text x="280" y="402" textAnchor="middle" className="format-svg-label">THE FIELD NARROWS. THE MOMENT GETS BIGGER.</text>
      </>}
    </svg>
  </div>
}

function Formats() {
  const [selected, setSelected] = useState(0)
  const f = formats.items[selected]
  return <section id="formats" className="story-formats story-section" aria-labelledby="formats-title"><div className="story-wrap">
    <Reveal className="section-split"><div><Label number="02">SHAPE THE COMPETITION</Label><h2 id="formats-title">Your sport.<br /><em>Your way to win.</em></h2></div><p>A knockout sprint or a season-long race. Choose the structure, set your rules, and let the competition take shape.</p></Reveal>
    <div className="format-stage"><div className="format-list" role="group" aria-label="Choose a competition format">{formats.items.map((item, i) => <button key={item.key} aria-pressed={selected === i} onClick={() => setSelected(i)} className={selected === i ? 'selected' : ''}><span>{String(i + 1).padStart(2, '0')}</span>{item.name}<ArrowUpRight size={17} aria-hidden="true" /></button>)}</div>
      <div className="format-display"><div className="format-display-heading"><span>THE FORMAT, IN MOTION</span><span>0{selected + 1} / 08</span></div><FormatGraphic key={f.key} format={f.key} /><div className="format-description"><h3>{f.name}</h3><p>{f.desc}</p><small>BEST FOR / {f.best}</small></div></div>
    </div>
    <ul className="format-extras">{formats.extras.map(e => <li key={e}><Check size={15} aria-hidden="true" />{e}</li>)}</ul>
  </div></section>
}

const plans = { manual: manualPlan, auto: autoPlan, late: latePlan }
type PlanKey = keyof typeof plans
function Schedule() {
  const [planKey, setPlanKey] = useState<PlanKey>('manual')
  const { still } = useMotionPrefs()
  const plan = plans[planKey]
  const k = computeKpis(scheduleMatches, plan, scheduleConfig.courts, scheduleConfig.minRest)
  const descriptions = {
    manual: 'Two court clashes. Three players without enough rest. A day that stretches to 17:00.',
    auto: 'Every match placed. No court clashes. Player rest protected. The day finishes at 13:00.',
    late: 'Court 2 runs 25 minutes late. The affected matches move; the other courts keep playing.',
  }
  return <section id="scheduling" className="story-scheduling story-section on-night" aria-labelledby="schedule-title"><div className="story-wrap">
    <Reveal className="section-split"><div><Label number="03">MAKE ROOM FOR THE GAME</Label><h2 id="schedule-title">A full day’s play.<br /><em>Everything in place.</em></h2></div><p>Courts, players, recovery time. See what changes when the whole schedule works together.</p></Reveal>
    <div className="schedule-toolbar"><div className="story-switch" role="group" aria-label="Schedule scenario">{([['manual', 'Manual plan'], ['auto', 'Auto-schedule'], ['late', 'Running late']] as const).map(([key, label]) => <button key={key} aria-pressed={planKey === key} className={planKey === key ? 'selected' : ''} onClick={() => setPlanKey(key)}>{key === 'auto' && <span aria-hidden="true">↗</span>}{label}</button>)}</div><span className="demo-label">16 MATCHES / 4 COURTS / DEMO DAY</span></div>
    <p className="schedule-caption" aria-live="polite">{descriptions[planKey]}</p>
    <div className="schedule-canvas" tabIndex={0} role="img" aria-label={`${descriptions[planKey]} ${k.clashes} court clashes, ${k.restIssues} players without rest, ${k.utilisation}% court utilisation. On small screens, use the left and right arrow keys to inspect the full schedule.`}>
      <svg viewBox="0 0 1120 340" aria-hidden="true">
        {Array.from({ length: 9 }, (_, i) => <g key={i}><text x={90 + i * 125} y="26" className="schedule-time">{String(9 + i).padStart(2, '0')}:00</text><path d={`M${90 + i * 125} 48V319`} className="schedule-grid" /></g>)}
        {[0, 1, 2, 3].map(c => <g key={c}><text x="0" y={88 + c * 67} className="schedule-court">COURT {c + 1}</text><path d={`M90 ${116 + c * 67}H1090`} className="schedule-grid" /></g>)}
        {scheduleMatches.map((m, i) => {
          const p = plan[i]
          const overlap = planKey === 'manual' && k.clashIdx.has(i)
          const shifted = planKey === 'late' && [5, 9, 13].includes(i)
          return <motion.g key={m.id} initial={false} animate={{ x: 94 + p.start / 480 * 1000, y: 55 + p.court * 67 + (overlap && i % 2 ? 25 : 0) }} transition={{ duration: still ? 0 : 0.9, ease, delay: still ? 0 : i * 0.025 }}>
            <rect width={p.dur / 480 * 1000 - 7} height={overlap ? 26 : 51} rx="3" className={overlap ? 'schedule-match clash' : shifted ? 'schedule-match shifted' : 'schedule-match'} />
            <text x="10" y={overlap ? 18 : 22} className="schedule-match-label">{m.id}{overlap ? ' / CLASH' : ''}</text>
            {!overlap && <text x="10" y="39" className="schedule-players">{m.players.join(' v ')}</text>}
          </motion.g>
        })}
      </svg>
    </div>
    <p className="schedule-mobile-note">Each block is one match. Select a scenario to see its effect.</p>
    <dl className="schedule-stats" aria-live="polite">{[
      [String(k.clashes), 'Court clashes'], [String(k.restIssues), 'Players without rest'], [`${k.utilisation}%`, 'Court utilisation'], [clock(k.endMinutes), 'Day finishes'],
    ].map(([v, label]) => <div key={label}><dt>{label}</dt><dd>{v}</dd></div>)}</dl>
    <div className="schedule-foot"><p>Same 16 matches. Same 4 courts. A different kind of day.</p><span>60-MIN MATCHES · MIN. 30-MIN PLAYER REST</span></div>
    {planKey === 'late' && <p className="schedule-notice"><Check size={18} aria-hidden="true" /> M10 moves to 11:30. M14 moves to 12:30. The day finishes at 13:30.</p>}
  </div></section>
}

function ScoreStory() {
  const [saved, setSaved] = useState(false)
  const { still } = useMotionPrefs()
  return <section id="scoring" className="story-score story-section" aria-labelledby="score-title"><div className="story-wrap">
    <Reveal className="section-split"><div><Label number="04">ONE RESULT. EVERYWHERE.</Label><h2 id="score-title">The point is played.<br /><em>The story moves on.</em></h2></div><p>An official saves a score at courtside. Follow the result as it reaches the next match, the public and the athlete.</p></Reveal>
    <div className="score-story-layout">
      <div className="score-source"><div className="score-match-meta"><span>SEMI-FINAL 1</span><span>COURT 01</span></div><p className="score-sport">Women’s singles / U-19 badminton</p><div className="score-athlete"><span>A. Sharma<small>Dehradun</small></span><strong>21<span>19</span>21</strong></div><div className="score-athlete opponent"><span>M. Iyer<small>Haridwar</small></span><strong>17<span>21</span>18</strong></div><p className="score-verdict">A. Sharma wins 2–1</p><button className={`story-button ${saved ? 'score-saved' : ''}`} onClick={() => setSaved(!saved)}>{saved ? <><RotateCcw size={16} aria-hidden="true" /> Replay result</> : <>Save final score <ArrowRight size={17} aria-hidden="true" /></>}</button><small>INTERACTIVE DEMO / TRY SAVING THE RESULT</small></div>
      <div className="score-propagation"><svg viewBox="0 0 180 340" preserveAspectRatio="none" aria-hidden="true"><path d="M0 170H60V47H180M60 170H180M60 170V293H180" className="propagation-base" />{[47, 170, 293].map((y, i) => <motion.path key={y} d={`M0 170H60V${y}H180`} className="propagation-signal" initial={false} animate={{ pathLength: saved ? 1 : 0 }} transition={{ duration: still ? 0 : 0.65, delay: still ? 0 : i * 0.2 }} />)}</svg></div>
      <div className="score-outcomes" aria-live="polite">{[
        ['01', 'The bracket advances.', saved ? 'A. Sharma → Final · Court 1, 14:00' : 'Final awaiting semi-final winner'],
        ['02', 'Everyone sees it.', saved ? 'Semi-final result published to the public results page' : 'Public results awaiting official confirmation'],
        ['03', 'The athlete keeps it.', saved ? 'Semi-final win added to Aditi’s competition history' : 'Athlete history awaiting the final score'],
      ].map(([n, title, detail], i) => <motion.div key={n} className={`score-outcome ${saved ? 'complete' : ''}`} initial={false} animate={{ x: saved ? 0 : 6 }} transition={{ duration: still ? 0 : 0.4, delay: still ? 0 : i * 0.25 + 0.4 }}><span className="outcome-node">{saved ? <Check size={16} aria-hidden="true" /> : n}</span><div><h3>{title}</h3><p>{detail}</p></div></motion.div>)}</div>
    </div>
    <div className="scoring-disciplines"><span>BEYOND POINTS & SETS</span><p>Goals <i /> Time <i /> Distance <i /> Judges’ marks</p></div>
  </div></section>
}

function downloadDemoResults() {
  const csv = ['Illustrative demo data - not an official tournament result', 'Rank,Athlete,Events,Points', ...reports.ranking.rows.map(r => `${r.rank},${r.name},${r.events},${r.pts}`)].join('\r\n')
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }))
  const a = document.createElement('a')
  a.href = url
  a.download = 'khelo-demo-season-ranking.csv'
  a.click()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}

function Reports() {
  const [exported, setExported] = useState(false)
  return <section id="reports" className="story-reports story-section" aria-labelledby="report-title"><div className="story-wrap report-layout">
    <Reveal><Label number="05">AFTER THE FINAL WHISTLE</Label><h2 id="report-title">The event ends.<br /><em>The record stays.</em></h2><p className="report-lead">Rankings, participation, venue usage and final results. The tournament becomes a record you can act on—and a starting point for the next one.</p><button className="story-text-link" onClick={() => { downloadDemoResults(); setExported(true) }}>Download demo ranking <ArrowDownToLine size={18} aria-hidden="true" /></button><p className="export-status" role="status">{exported ? 'Demo ranking downloaded as CSV.' : 'Illustrative season data · CSV export'}</p></Reveal>
    <Reveal className="report-table-wrap"><div className="report-table-caption"><span>SEASON RANKING</span><span>WOMEN’S SINGLES / U-19</span></div><table className="story-ranking"><caption className="sr-only">Illustrative season ranking for women’s singles under 19</caption><thead><tr><th scope="col">Rank</th><th scope="col">Athlete</th><th scope="col">Events</th><th scope="col">Points</th></tr></thead><tbody>{reports.ranking.rows.map(r => <tr key={r.rank} className={r.name === 'A. Sharma' ? 'highlight' : ''}><td>{String(r.rank).padStart(2, '0')}</td><th scope="row">{r.name}{r.move > 0 && <span aria-label={`Up ${r.move} places`}>↗ {r.move}</span>}</th><td>{r.events}</td><td>{r.pts.toLocaleString('en-IN')}</td></tr>)}</tbody></table><a className="report-loop" href="#formats"><span>↳</span> Today’s rankings. Your next tournament’s seeds. <ArrowUpRight size={17} aria-hidden="true" /></a></Reveal>
  </div></section>
}

function Finale() {
  return <><section id="demo" className="story-finale story-section on-night" aria-labelledby="demo-title"><div className="finale-track" aria-hidden="true"><span /><span /><span /><span /></div><div className="story-wrap"><Reveal><Label>YOUR NEXT TOURNAMENT STARTS HERE</Label><h2 id="demo-title">Let the sport<br />take <em>centre stage.</em></h2><p>Tell us your sport, format and field.<br />We’ll show you how it all comes together on ATOM.</p><div className="finale-actions"><a className="story-button" href={site.demoHref}>Book a demo <Arrow /></a><a className="story-text-link" href={site.proposalHref}>Request a proposal <Arrow /></a></div></Reveal><div className="finale-contact"><a href={`mailto:${site.contactEmail}`}>{site.contactEmail}<Arrow /></a><a href={`tel:+91${site.contactPhone}`}>+91 {site.contactPhone}<Arrow /></a></div></div></section><footer className="story-footer"><div className="story-wrap"><a href="#top" className="footer-wordmark">KHELO TECH <span>THE SYSTEM BEHIND THE SPORT.</span></a><div><span>© {new Date().getFullYear()} Khelo Tech</span><a href={site.privacyHref}>Privacy</a><a href="#/original">Original design ↗</a></div><p>Product visuals, athletes and tournament data on this page are illustrative demos.</p></div></footer></>
}

export default function TournamentStory({ legacyFormats = false }: { legacyFormats?: boolean }) {
  const { still } = useMotionPrefs()
  useEffect(() => {
    const target = window.location.hash.slice(1)
    if (!target || target.startsWith('/')) return
    const frame = window.requestAnimationFrame(() => document.getElementById(target)?.scrollIntoView())
    return () => window.cancelAnimationFrame(frame)
  }, [])
  return <div className="tournament-story" data-motion={still ? 'still' : 'active'}><StoryNav /><main id="main"><Hero />{legacyFormats ? <div id="journey"><Formats /></div> : <div id="formats"><TournamentJourney /></div>}<Journey /><Schedule /><ScoreStory /><Reports /><Finale /></main></div>
}
