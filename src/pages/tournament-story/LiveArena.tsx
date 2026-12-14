import { useEffect, useId, useRef, useState, type CSSProperties } from 'react'
import { AnimatePresence, motion, useInView } from 'motion/react'
import { ArrowDown, ArrowRight, Bell, Check, Clock3, MoveUpRight, Pause, Play, RotateCcw, ShieldCheck } from 'lucide-react'
import { autoPlan, latePlan, scheduleConfig } from '../../data'
import { clock } from '../../lib/schedule'
import { ease, useMotionPrefs } from '../../lib/motion'
import './arena.css'

type Phase = 0 | 1 | 2 | 3 | 4
const stageCopy = [
  ['The arena is in full flow.', 'Four courts. Four matches. One connected operation.'],
  ['The match runs long. The system responds.', 'Court 2 overruns by 25 minutes. ATOM identifies the affected matches.'],
  ['Two matches move. The rest stay put.', 'The next matches on Court 2 shift by 30 minutes, including court turnaround.'],
  ['The right people get the right call.', 'Updated times reach the affected players and official.'],
  ['The game keeps moving. You stay in control.', 'Court 2 is re-planned. Recovery time is protected. Courts 1, 3 and 4 play on.'],
] as const
const transitionTimes = [0, 1900, 2400, 2400, 0]
const scorePairs = [['18', '16'], ['22', '22'], ['12', '10'], ['19', '18']]

/** Small, drawn athletes make the sporting subject legible without photography. */
function Athlete({ lower, selected }: { lower?: boolean; selected?: boolean }) {
  return <g className={`la-athlete ${lower ? 'la-athlete-lower' : 'la-athlete-upper'}`}>
    <ellipse cx="0" cy="8" rx="11" ry="17" fill="#070510" opacity=".3" />
    <g className="la-athlete-body">
      <path d="M-3 10L-6 21M3 10L7 20" stroke="#d4aa91" strokeWidth="4" strokeLinecap="round" />
      <path d="M-7 21L-3 23M7 20L11 21" stroke="#eee6fa" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M-6 2L-11 9L-9 14M6 2L12 7L18 3" fill="none" stroke="#d4aa91" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M-7 0Q0-5 7 0L6 10Q0 14-6 10Z" fill={selected ? '#febd3d' : lower ? '#e2daf2' : '#ae89e5'} />
      <path d="M-6 9H6L5 14H-5Z" fill="#151026" />
      <path d="M0-1V5" stroke={selected ? '#61481e' : '#5f3f8c'} strokeWidth="1" opacity=".65" />
      <circle cx="0" cy="-5" r="4.6" fill="#dbb49b" />
      <path d="M-4-6Q-3-12 3-9L4-6Q0-8-4-6" fill="#302032" />
      <g className="la-racket"><path d="M17 3L22-3" stroke="#eee4fb" strokeWidth="1.2" /><ellipse cx="25" cy="-7" rx="4.2" ry="6" transform="rotate(37 25 -7)" fill="none" stroke="#e4d7f4" strokeWidth="1.2" /><path d="M22-9L28-5M23-12L27-2" stroke="#e4d7f4" strokeWidth=".5" opacity=".5" /></g>
    </g>
  </g>
}

function Court({ index, phase, running }: { index: number; phase: Phase; running: boolean }) {
  const id = useId().replaceAll(':', '')
  const affected = index === 1 && phase > 0
  return <div className={`la-court ${affected ? 'la-court-affected' : ''}`} style={{ '--court-delay': `${-index * 0.43}s`, '--rally-speed': `${2.05 + index * 0.13}s` } as CSSProperties}>
    <div className="la-court-heading"><span>COURT <b>0{index + 1}</b></span><span className={affected ? 'la-court-flag' : 'la-court-playing'}>{affected ? '+25 MIN' : 'IN PLAY'}</span></div>
    <svg className="la-court-drawing" viewBox="0 0 180 300" aria-hidden="true" data-running={running}>
      <defs>
        <linearGradient id={`${id}-surface`} x2=".8" y2="1"><stop stopColor={affected ? '#433049' : '#302044'} /><stop offset="1" stopColor="#211530" /></linearGradient>
        <pattern id={`${id}-grain`} width="12" height="12" patternUnits="userSpaceOnUse"><path d="M0 0H12" stroke="#ffffff" strokeWidth=".4" opacity=".025" /></pattern>
        <clipPath id={`${id}-clip`}><rect x="8" y="4" width="164" height="288" rx="3" /></clipPath>
      </defs>
      <g clipPath={`url(#${id}-clip)`}>
        <rect x="8" y="4" width="164" height="288" rx="3" fill={`url(#${id}-surface)`} />
        <rect x="8" y="4" width="164" height="288" fill={`url(#${id}-grain)`} />
        <path d="M17 4V292M163 4V292" stroke="#a988c5" strokeWidth=".6" opacity=".15" />
        <path d="M35 28H145V268H35ZM43 28V268M137 28V268M35 45H145M35 251H145M35 94H145M35 202H145M90 28V94M90 202V268" fill="none" stroke="#c8b3d9" strokeWidth="1" opacity=".74" />
        <path d="M31 148H149" stroke="#0b0713" strokeWidth="4" opacity=".45" />
        <path d="M30 146H150M30 150H150" stroke="#e2d3ee" strokeWidth=".8" opacity=".75" />
        <path d="M32 148H148" stroke="#e2d3ee" strokeWidth="2.5" strokeDasharray=".8 2.2" opacity=".5" />
        {[30, 150].map(x => <g key={x}><ellipse cx={x} cy="150" rx="3.5" ry="2" fill="#080510" /><circle cx={x} cy="146" r="2.3" fill="#c9b2d9" /></g>)}
        <g transform="translate(83 70)"><Athlete /></g>
        <g transform="translate(99 225) rotate(180)"><Athlete lower selected={index === 1} /></g>
        <g transform="translate(90 148)"><g className="la-shuttle"><ellipse cx="-2" cy="1" rx="2" ry="5" fill="#eee6fb" opacity=".22" transform="rotate(-25)" /><circle r="1.8" fill="#ffffff" /><path d="M-1 2L-3 6L2 5Z" fill="#e8ddef" opacity=".8" /></g></g>
        <path className="la-court-focus" d="M8 35V8H35M145 8H172V35M172 261V288H145M35 288H8V261" stroke="#febd3d" strokeWidth="1.5" fill="none" opacity={affected ? .85 : 0} />
      </g>
      <path d="M41 282H139" stroke="#c1a4dd" strokeWidth="1" opacity=".18" />
    </svg>
    <div className="la-score"><span>{index === 1 ? 'EXTENDED GAME' : 'GAME IN PROGRESS'}</span><strong>{scorePairs[index][0]}<i>:</i>{scorePairs[index][1]}</strong><small className={affected ? 'la-call-updated' : ''}>{index === 1 ? phase >= 3 ? '11:30 · Call sent' : phase >= 2 ? 'Next call 11:30' : phase === 1 ? 'Re-planning…' : 'Next call 11:00' : 'On schedule'}</small></div>
  </div>
}

function MatchTime({ matchIndex, shifted, instant }: { matchIndex: number; shifted: boolean; instant: boolean }) {
  const original = clock(autoPlan[matchIndex].start)
  const updated = clock(latePlan[matchIndex].start)
  return <div className={`la-time-row ${shifted ? 'la-time-shifted' : ''}`}>
    <span>M{matchIndex + 1}</span><span className="la-before-time">{original}</span>
    <ArrowRight size={13} aria-hidden="true" />
    <span className="la-time-viewport"><AnimatePresence initial={false} mode="popLayout"><motion.strong key={shifted ? 'after' : 'before'} initial={{ y: instant ? 0 : 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: instant ? 0 : -20, opacity: 0 }} transition={{ duration: instant ? 0 : .65, ease }}>{shifted ? updated : '—'}</motion.strong></AnimatePresence></span>
  </div>
}

export default function LiveArena() {
  const ref = useRef<HTMLDivElement>(null)
  const fieldRef = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 'some' })
  const fieldInView = useInView(fieldRef, { amount: .2 })
  const { still } = useMotionPrefs()
  const [phase, setPhase] = useState<Phase>(0)
  const [localPaused, setLocalPaused] = useState(false)
  const [visible, setVisible] = useState(() => !document.hidden)
  const [interacted, setInteracted] = useState(false)
  const [replay, setReplay] = useState(0)
  const running = inView && visible && !still && !localPaused
  const effectivePhase: Phase = still && phase > 0 ? 4 : phase
  const detected = effectivePhase >= 1
  const shifted = effectivePhase >= 2
  const notified = effectivePhase >= 3
  const instant = still || localPaused

  useEffect(() => {
    const change = () => setVisible(!document.hidden)
    document.addEventListener('visibilitychange', change)
    return () => document.removeEventListener('visibilitychange', change)
  }, [])

  // One self-contained demonstration on entry. A visitor can replay at any time.
  useEffect(() => {
    if (!running || !fieldInView || interacted || phase !== 0) return
    const timer = window.setTimeout(() => setPhase(1), 4200)
    return () => window.clearTimeout(timer)
  }, [running, fieldInView, interacted, phase])

  useEffect(() => {
    if (!running || phase === 0 || phase === 4) return
    const timer = window.setTimeout(() => setPhase(p => Math.min(4, p + 1) as Phase), transitionTimes[phase])
    return () => window.clearTimeout(timer)
  }, [running, phase, replay])

  useEffect(() => {
    if (still && phase > 0 && phase < 4) setPhase(4)
  }, [still, phase])

  // OS reduced motion and the global pause display a complete, readable result.
  const copy = stageCopy[effectivePhase]
  const handleDisruption = () => {
    setInteracted(true)
    setReplay(r => r + 1)
    setPhase(still || localPaused ? 4 : 1)
  }

  return <div ref={ref} className="live-arena on-night" aria-label="Interactive live arena demonstration" data-running={running} data-phase={effectivePhase}>
    <div className="la-masthead"><div><span className="la-live-dot" /> THE MATCHDAY, IN MOTION <span className="la-masthead-divider">/</span><span className="la-masthead-sport">BADMINTON</span></div><span>ILLUSTRATIVE DEMO</span></div>
    <div className="la-main">
      <div className="la-venue">
        <div className="la-venue-heading"><div><span className="la-label">ON THE FIELD</span><h3>Every court has its own rhythm.</h3></div><div className="la-venue-tools"><span className="la-venue-time"><Clock3 size={13} aria-hidden="true" />{detected ? '11:25' : '10:55'}<span>MATCHDAY 02</span></span><button type="button" className="la-inline-trigger" onClick={handleDisruption}>{detected ? 'Replay delay' : 'Try a delay'}<MoveUpRight size={13} aria-hidden="true" /></button></div></div>
        <div ref={fieldRef} className="la-courts" role="img" aria-label={`Four badminton courts playing simultaneously. ${detected ? 'Court 2 has overrun by 25 minutes. The other three courts continue as planned.' : 'All four courts are playing to their own rhythm.'}`}>
          {[0, 1, 2, 3].map(index => <Court key={index} index={index} phase={effectivePhase} running={running && fieldInView} />)}
        </div>
        <div className="la-court-message"><span className="la-small-signal" /><span>{detected ? 'COURTS 01, 03 & 04' : 'FOUR COURTS. FOUR LIVE MATCHES.'}</span><strong>{detected ? 'Play continues, undisturbed.' : 'The operation follows the sport.'}</strong></div>
      </div>
      <aside className="la-operations" aria-label="ATOM operational response">
        <div className="la-ops-heading"><div className="la-atom-symbol" aria-hidden="true"><span /><span /><span /><i /></div><div><span className="la-label">BEHIND THE SPORT</span><h3>ATOM in control.</h3></div></div>
        <ol className="la-ops-list">
          <li className={detected ? 'la-op-active' : ''}><span className="la-op-number">01</span><div><h4>The change is caught.<span>{detected ? <Check size={14} /> : <span className="la-op-idle" />}</span></h4><p>{detected ? 'Court 2 · 25-minute overrun detected' : 'Watching the field as matches unfold'}</p></div></li>
          <li className={shifted ? 'la-op-active' : ''}><span className="la-op-number">02</span><div><h4>Only what needs to move.{shifted && <Check size={14} aria-hidden="true" />}</h4><p>Next on Court 2</p><div className="la-times"><MatchTime matchIndex={9} shifted={shifted || effectivePhase === 4} instant={instant} /><MatchTime matchIndex={13} shifted={shifted || effectivePhase === 4} instant={instant} /></div></div></li>
          <li className={shifted ? 'la-op-active' : ''}><span className="la-op-number">03</span><div><h4>Recovery stays protected.<ShieldCheck size={15} aria-hidden="true" /></h4><p>{scheduleConfig.minRest}-minute minimum player rest</p></div></li>
          <li className={notified ? 'la-op-active' : ''}><span className="la-op-number">04</span><div><h4>Everyone gets the new call.{notified && <Check size={14} aria-hidden="true" />}</h4><p>{notified ? 'Updated times sent to players & official' : 'Players & official connected to their match'}</p></div></li>
        </ol>
        <div className={`la-notification ${notified || effectivePhase === 4 ? 'la-notification-sent' : ''}`}>
          <div className="la-notification-heading"><Bell size={14} aria-hidden="true" /><span>ATOM / MATCH UPDATE</span><span>{notified ? 'NOW' : 'READY'}</span></div>
          <div className="la-notification-content"><AnimatePresence initial={false} mode="wait"><motion.div key={notified ? 'sent' : 'waiting'} initial={{ opacity: 0, y: instant ? 0 : 9 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: instant ? 0 : -9 }} transition={{ duration: instant ? 0 : .3 }}>{notified || effectivePhase === 4 ? <><strong>Your next match. New time.</strong><p>Court 2 <span>·</span> <b>11:30</b><span>·</span> M10</p><small>Players and official notified. Rest protected.</small></> : <><strong>The next call is ready.</strong><p>Court 2 <span>·</span> <b>11:00</b><span>·</span> M10</p><small>Any change reaches the people it affects.</small></>}</motion.div></AnimatePresence></div>
        </div>
      </aside>
    </div>
    <div className="la-story-caption" role="status" aria-live="polite" aria-atomic="true"><span className="la-caption-mark" aria-hidden="true">{effectivePhase === 4 ? <Check size={21} /> : <MoveUpRight size={21} />}</span><div><h4>{copy[0]}</h4><p>{copy[1]}</p></div><span className="la-scene-count">0{Math.max(1, effectivePhase)}<span> / 04</span></span></div>
    <div className="la-bottom"><div className="la-actions"><button type="button" className="la-trigger" onClick={handleDisruption}>{phase > 0 ? <RotateCcw size={15} aria-hidden="true" /> : <Clock3 size={15} aria-hidden="true" />}{phase > 0 ? 'Replay the response' : 'Make Court 2 run late'}<ArrowRight size={16} aria-hidden="true" /></button>{!still && <button type="button" className="la-pause" aria-pressed={localPaused} onClick={() => setLocalPaused(p => !p)}>{localPaused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}{localPaused ? 'Resume scene' : 'Pause scene'}</button>}</div><a href="#scheduling">Explore auto-scheduling <ArrowDown size={14} aria-hidden="true" /></a></div>
  </div>
}
