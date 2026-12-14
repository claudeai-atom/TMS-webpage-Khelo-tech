import { useEffect, useRef, useState, type ReactNode } from 'react'
import { AnimatePresence, LayoutGroup, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronRight, CircleCheck, Flag, Globe2, Grid2X2, List, Medal, MousePointer2, Plus, ShieldCheck, Trophy, Users } from 'lucide-react'
import logo from '../../assets/khelo-tech-logo.png'
import { ease, useMediaQuery, useMotionPrefs } from '../../lib/motion'
import { bronzeResult, computeStandings, featuredResult, finalPlacings, finalResult, groupResults, groupStandings, journeyScenes, knockoutResults, qualifiers, teamById, teams, type JourneyResult, type JourneyTeam } from './journeyData'
import './journey.css'
import { useDemoCursor } from './useDemoCursor'

function Crest({ team, large = false }: { team: JourneyTeam; large?: boolean }) {
  return <span className={`tj-crest ${team.id === 'dehradun' ? 'tj-crest-featured' : ''} ${large ? 'tj-crest-large' : ''}`} aria-hidden="true"><svg viewBox="0 0 40 46"><path d="M3 3H37V26Q35 37 20 43Q5 37 3 26Z" /><path d="M8 8H32V25Q30 32 20 37Q10 32 8 25Z" /></svg><b>{team.monogram}</b></span>
}
function Identity({ team, shared = false }: { team: JourneyTeam; shared?: boolean }) {
  return <motion.span className={`tj-identity ${team.id === 'dehradun' ? 'tj-featured-identity' : ''}`} layout={shared ? 'position' : false} layoutId={shared ? `journey-team-${team.id}` : undefined} transition={{ duration: .55, ease }}><Crest team={team} /><span>{team.short}</span></motion.span>
}
function ProductButton({ children, onClick, pressed = false, target }: { children: ReactNode; onClick?: () => void; pressed?: boolean; target?: string }) {
  return <button type="button" data-tj-target={target} className={`tj-product-button ${pressed ? 'tj-button-pressed' : ''}`} onClick={onClick}>{children}</button>
}
function Standings({ group, completed, qualified, shared = true }: { group: 'A' | 'B'; completed: boolean; qualified: boolean; shared?: boolean }) {
  const rows = completed ? groupStandings[group] : computeStandings(group, groupResults.slice(0, -1))
  return <div className="tj-group"><div className="tj-group-title"><h4>Group {group}</h4><span>{qualified ? 'TOP TWO QUALIFY' : '4 TEAMS'}</span></div><table><caption className="sr-only">Group {group} {qualified ? 'finalised standings' : 'standings'}</caption><thead><tr><th scope="col">Team</th><th scope="col" className="tj-extra-stat">P</th><th scope="col" className="tj-extra-stat">GD</th><th scope="col">Pts</th></tr></thead><tbody>{rows.map((row, i) => <motion.tr key={row.team.id} layout="position" className={`${qualified && i < 2 ? 'tj-qualified' : ''} ${row.team.id === 'dehradun' ? 'tj-featured-row' : ''}`} transition={{ duration: .7, ease }}><th scope="row"><span className="tj-position">{i + 1}</span><Identity team={row.team} shared={shared} />{qualified && i < 2 && <Check size={13} className="tj-qualified-check" aria-label="Qualified" />}</th><td className="tj-extra-stat">{row.played}</td><td className="tj-extra-stat">{`${row.difference > 0 ? '+' : ''}${row.difference}`}</td><td>{row.points}</td></motion.tr>)}</tbody></table></div>
}
function FormatSetup({ selected, jump }: { selected: boolean; jump: (index: number) => void }) {
  return <div className="tj-format-setup"><div className="tj-setup-copy"><span className="tj-small-label">THE COMPETITION STARTS WITH ITS RULES</span><h4>Every team.<br />A fair place to begin.</h4><p>Two stages. One connected competition.<br />Start with round robin.</p><div className="tj-setup-structure"><span>01 <b>Group stage</b></span><ArrowRight size={18} aria-hidden="true" /><span>02 <b>Knockouts</b></span></div></div><div className="tj-settings-sheet"><div className="tj-sheet-heading"><h4>Select draw format</h4><span>STAGE 01</span></div>{[['Round robin', 'Everyone plays everyone in their group.'], ['Single elimination', 'A direct route to the final.'], ['Double elimination', 'A second chance through the lower bracket.']].map(([name, detail], i) => <div key={name} data-tj-target={i === 0 ? 'format-roundrobin' : undefined} className={`tj-format-option ${selected && i === 0 ? 'selected' : ''}`}><span className="tj-radio">{selected && i === 0 && <i />}</span><div><strong>{name}</strong><small>{detail}</small></div>{i === 0 ? <Grid2X2 size={20} aria-hidden="true" /> : <Flag size={20} aria-hidden="true" />}</div>)}<div className="tj-setup-values"><span>Groups <b>2</b></span><span>Advance per group <b>2</b></span></div><ProductButton target="format-continue" onClick={() => jump(1)} pressed={selected}>Continue <ArrowRight size={15} aria-hidden="true" /></ProductButton></div></div>
}
function TeamEntry({ added }: { added: boolean }) {
  if (added) return <div className="tj-two-groups">{(['A', 'B'] as const).map(group => <div className="tj-group" key={group}><div className="tj-group-title"><h4>Group {group}</h4><span>4 APPROVED TEAMS</span></div>{teams.filter(team => team.group === group).map(team => <div className="tj-seeded-team" key={team.id}><Identity team={team} shared /><Check size={14} aria-hidden="true" /></div>)}</div>)}</div>
  return <div className="tj-team-entry"><div className="tj-entry-heading" data-tj-target="approved-teams"><span><CircleCheck size={16} aria-hidden="true" /> Approved in your project</span><span>8 TEAMS AVAILABLE</span></div><div className="tj-team-grid">{teams.map(team => <div className="tj-entry-team" key={team.id}><Identity team={team} shared /><span className="tj-checkbox"><Check size={12} aria-hidden="true" /></span></div>)}</div><p><ShieldCheck size={15} aria-hidden="true" />Profiles, eligibility and team identities already verified.</p></div>
}
function ScoreSheet({ published, onPublish }: { published: boolean; onPublish: () => void }) {
  return <div className="tj-score-sheet"><div className="tj-sheet-heading"><h4>Enter result</h4><span>GROUP A / LAST MATCH</span></div>{[featuredResult.home, featuredResult.away].map((id, i) => <div className="tj-score-entry-team" key={id} data-tj-target={i === 0 ? 'score-home' : 'score-away'}><Identity team={teamById[id]} /><strong>{i === 0 ? featuredResult.homeScore : featuredResult.awayScore}</strong></div>)}<div className="tj-score-outcome"><Check size={14} aria-hidden="true" />Dehradun wins · 3 points</div><ProductButton target="score-publish" onClick={onPublish} pressed={published}>{published ? <><Check size={15} aria-hidden="true" /> Result published</> : <>Publish Result <ArrowRight size={15} aria-hidden="true" /></>}</ProductButton><p>{published ? 'Standings recalculated from the published result.' : 'Publishing updates the standings and result history.'}</p></div>
}
function GroupsScene({ scene, step, advance }: { scene: number; step: number; advance: () => void }) {
  const completed = scene > 2 || step >= 2
  const qualified = scene >= 3 && step >= 3
  return <div className={`tj-group-scene ${scene === 2 && step < 3 ? 'tj-scoring-focus' : ''}`}><div className="tj-two-groups"><Standings group="A" completed={completed} qualified={qualified} /><Standings group="B" completed={completed} qualified={qualified} /></div>{scene === 2 && step < 3 && <ScoreSheet published={step >= 2} onPublish={advance} />}{scene === 3 && <div className={`tj-qualification-strip ${qualified ? 'complete' : ''}`}><span><ShieldCheck size={17} aria-hidden="true" />{qualified ? 'Stage 1 finalised' : step >= 2 ? 'Results published · Ready to finalise' : '12 of 12 group results published'}</span><strong>{qualified ? '4 qualifiers → Stage 2' : 'Top 2 per group will qualify'}</strong></div>}{scene === 2 && step >= 3 && <div className="tj-qualification-strip"><span><Check size={16} aria-hidden="true" />All 12 group matches completed</span><strong>Standings up to date</strong></div>}</div>
}
function Match({ result, resolved, shared = false, final = false, waiting = false, published = true }: { result: JourneyResult; resolved: boolean; shared?: boolean; final?: boolean; waiting?: boolean; published?: boolean }) {
  return <div className={`tj-bracket-match ${final ? 'tj-final-match' : ''}`}><div className="tj-match-caption"><span>{result.round}</span><span>{resolved ? 'FT' : waiting ? 'AWAITING RESULTS' : published ? 'DRAW PUBLISHED' : 'PREVIEW'}</span></div>{[result.home, result.away].map((id, i) => <div className={`tj-bracket-team ${resolved && (i === 0 ? result.homeScore > result.awayScore : result.awayScore > result.homeScore) ? 'winner' : ''}`} key={id}>{waiting ? <span className="tj-waiting-slot">Winner of SF{i + 1}</span> : <Identity team={teamById[id]} shared={shared} />}<span>{resolved ? i === 0 ? result.homeScore : result.awayScore : '–'}</span></div>)}</div>
}
function KnockoutScene({ scene, step }: { scene: number; step: number }) {
  const generated = scene > 4 || step >= 2
  const resolved = scene > 5 || (scene === 5 && step >= 2)
  const finalResolved = scene > 5 || (scene === 5 && step >= 3)
  const published = scene > 4 || step >= 3
  if (scene === 4 && step === 0) return <div className="tj-next-draw"><div className="tj-qualifier-list"><span className="tj-small-label">STAGE 1 FINALISED · QUALIFIED TEAMS</span>{qualifiers.map(team => <div key={team.id}><Identity team={team} shared /><Check size={14} aria-hidden="true" /></div>)}<p>Top two from each group. Ready for Stage 2.</p></div><div className="tj-empty-stage"><Flag size={32} aria-hidden="true" /><span className="tj-small-label">STAGE 02</span><h4>The next draw starts here.</h4><p>Four qualified teams are ready.<br />Add a draw to shape the knockout stage.</p><div className="tj-setup-structure"><span>4 <b>Qualifiers</b></span><ArrowRight size={18} aria-hidden="true" /><span>1 <b>New draw</b></span></div></div></div>
  if (!generated) return <div className="tj-next-draw"><div className="tj-qualifier-list"><span className="tj-small-label">QUALIFIED FROM STAGE 1</span>{qualifiers.map(team => <div key={team.id}><Identity team={team} shared /><Check size={14} aria-hidden="true" /></div>)}<p>Derived from finalised standings.</p></div><div className="tj-settings-sheet"><div className="tj-sheet-heading"><h4>Add Draw</h4><span>STAGE 02</span></div><div className="tj-format-option selected" data-tj-target="elimination-option"><span className="tj-radio"><i /></span><div><strong>Single elimination</strong><small>Four qualifiers. Two semi-finals. One title.</small></div><Flag size={20} aria-hidden="true" /></div><div className="tj-setup-values"><span>Draw size <b>4</b></span><span>Participants <b>4 qualified</b></span><span>Placement match <b>Bronze</b></span></div><div className="tj-readonly-note"><ShieldCheck size={15} aria-hidden="true" />Qualified teams are carried forward automatically.</div></div></div>
  return <div className="tj-bracket-scene"><div className="tj-bracket"><div className="tj-semi-column"><Match result={knockoutResults[0]} resolved={scene === 5 && step >= 1} shared published={published} /><Match result={knockoutResults[1]} resolved={resolved} shared published={published} /></div><div className="tj-bracket-connectors" aria-hidden="true"><svg viewBox="0 0 130 280" preserveAspectRatio="none"><path d="M0 62H60V140H130M0 218H60V140" fill="none" /><motion.path d="M0 62H60V140H130" fill="none" initial={false} animate={{ pathLength: resolved ? 1 : 0 }} transition={{ duration: .7, ease }} /></svg></div><div className="tj-final-column"><Match result={finalResult} resolved={finalResolved} final waiting={!resolved} published={published} /><div className="tj-bronze-summary"><Medal size={16} aria-hidden="true" /><span>Bronze match</span><strong>{finalResolved ? `${teamById[bronzeResult.home].short} ${bronzeResult.homeScore}–${bronzeResult.awayScore} ${teamById[bronzeResult.away].short}` : 'Semi-final losers play for third'}</strong></div></div></div><div className="tj-qualification-strip"><span><ShieldCheck size={16} aria-hidden="true" />Stage 1 remains locked</span><strong>{resolved ? 'Published results advance the winners' : '4 qualified teams · Bronze match enabled'}</strong></div></div>
}
function Awards() {
  return <div className="tj-awards"><div className="tj-podium">{[finalPlacings[1], finalPlacings[0], finalPlacings[2]].map(place => <motion.div className={`tj-medal-place tj-medal-${place.rank}`} key={place.team.id} layoutId={`journey-team-${place.team.id}`} transition={{ duration: .6, ease }}><Crest team={place.team} large /><span className="tj-medal-disc"><Medal size={place.rank === 1 ? 24 : 20} aria-hidden="true" /></span><strong>{place.team.short}</strong><small>{place.medal}</small><span className="tj-podium-plinth">0{place.rank}</span></motion.div>)}</div><div className="tj-placing-table"><div className="tj-group-title"><h4>Final tournament placings</h4><span>CONFIRMED RESULTS</span></div>{finalPlacings.map(place => <div key={place.rank}><span>0{place.rank}</span><Identity team={place.team} /><strong>{place.medal || 'Fourth place'}</strong></div>)}</div></div>
}
function PublicWebsite({ preview = false }: { preview?: boolean }) {
  return <div className="tj-public"><div className="tj-public-header"><div><img src={logo} alt="Khelo Tech" /><span>UTTARAKHAND CUP<small>FOOTBALL / DEMO CHAMPIONSHIP</small></span></div><span className="tj-public-status"><i />{preview ? 'WEBSITE PREVIEW' : 'PUBLIC RESULTS'}</span></div><div className="tj-public-tabs"><span className="active">Results</span><span>Draw</span><span>Standings</span><span>Medals</span></div><div className="tj-public-feature"><div className="tj-public-team"><Crest team={teamById[finalResult.home]} large /><strong>{teamById[finalResult.home].short}</strong><small>CHAMPIONS</small></div><div className="tj-public-score"><span>GOLD MEDAL MATCH · FULL TIME</span><strong>{finalResult.homeScore}<i>:</i>{finalResult.awayScore}</strong><small>FINAL / UTTARAKHAND CUP</small></div><div className="tj-public-team"><Crest team={teamById[finalResult.away]} large /><strong>{teamById[finalResult.away].short}</strong><small>RUNNERS-UP</small></div></div><div className="tj-public-bottom"><div className="tj-public-medals"><span className="tj-small-label">THE MEDALLISTS</span>{finalPlacings.slice(0, 3).map(place => <div key={place.rank}><span className={`tj-medal-dot tj-medal-dot-${place.rank}`} /><span>{place.medal}</span><strong>{place.team.short}</strong></div>)}</div><div className="tj-public-recent"><span className="tj-small-label">ROAD TO THE FINAL</span>{knockoutResults.slice(0, 2).map(match => <div key={match.id}><span>{teamById[match.home].short}</span><strong>{match.homeScore}–{match.awayScore}</strong><span>{teamById[match.away].short}</span></div>)}</div></div></div>
}
function SceneCanvas({ scene, step, jump, advance }: { scene: number; step: number; jump: (index: number) => void; advance: () => void }) {
  if (scene === 0) return <FormatSetup selected={step >= 1} jump={jump} />
  if (scene === 1) return <TeamEntry added={step >= 2} />
  if (scene < 4) return <GroupsScene scene={scene} step={step} advance={advance} />
  if (scene < 6) return <KnockoutScene scene={scene} step={step} />
  if (scene === 6) return <Awards />
  return <PublicWebsite preview={step < 3} />
}
function StaticJourney() {
  return <div className="tj-static"><div className="tj-static-chapters">{journeyScenes.map((scene, i) => <div key={scene.label}><span>{String(i + 1).padStart(2, '0')}</span><div><h3>{scene.title}</h3><p>{scene.line}</p></div></div>)}</div><div className="tj-static-visual"><div className="tj-two-groups"><Standings group="A" completed qualified shared={false} /><Standings group="B" completed qualified shared={false} /></div><div className="tj-static-connection"><ArrowDown size={20} aria-hidden="true" /><span>Finalised standings → four qualifiers → published knockout draw</span></div><PublicWebsite /></div></div>
}

export default function TournamentJourney() {
  const trackRef = useRef<HTMLDivElement>(null)
  const productRef = useRef<HTMLDivElement>(null)
  const { reduced, still } = useMotionPrefs()
  const shortViewport = useMediaQuery('(max-height: 700px)')
  const staticView = reduced || shortViewport
  const { scrollYProgress } = useScroll({ target: staticView ? undefined : trackRef, offset: ['start start', 'end end'] })
  const [frame, setFrame] = useState(0)
  const frameRef = useRef(0)
  const [localPaused, setLocalPaused] = useState(false)
  const frozen = still || localPaused
  const scene = Math.min(7, Math.floor(frame / 4))
  const step = frame % 4
  const narration = journeyScenes[scene]
  useMotionValueEvent(scrollYProgress, 'change', value => {
    if (frozen || staticView) return
    const next = Math.min(31, Math.floor(Math.max(0, value) * 32))
    if (next !== frameRef.current) { frameRef.current = next; setFrame(next) }
  })
  const jump = (index: number) => {
    const next = Math.max(0, Math.min(7, index)) * 4
    frameRef.current = next; setFrame(next)
    const track = trackRef.current
    if (!track || staticView) return
    const start = track.getBoundingClientRect().top + window.scrollY
    const distance = Math.max(0, track.offsetHeight - window.innerHeight)
    window.scrollTo({ top: start + (next + .1) / 32 * distance, behavior: 'instant' })
  }
  useEffect(() => {
    if (frozen || staticView) return
    const next = Math.min(31, Math.floor(Math.max(0, scrollYProgress.get()) * 32))
    frameRef.current = next; setFrame(next)
  }, [frozen, staticView, scrollYProgress])
  const advanceToFrame = (next: number) => {
    const bounded = Math.max(0, Math.min(31, next))
    frameRef.current = bounded; setFrame(bounded)
    const track = trackRef.current
    if (!track || staticView) return
    const start = track.getBoundingClientRect().top + window.scrollY
    window.scrollTo({ top: start + (bounded + .1) / 32 * Math.max(0, track.offsetHeight - window.innerHeight), behavior: 'instant' })
  }
  const performAction = () => {
    const next = scene === 0 ? 4 : scene === 1 ? step < 2 ? 6 : step === 2 ? 7 : 8 : scene === 2 ? step < 2 ? 10 : 12 : scene === 3 ? step < 2 ? 14 : step === 2 ? 15 : 16 : scene === 4 ? Math.min(20, frame + 1) : scene === 5 ? Math.min(24, frame + 1) : scene === 6 ? step < 2 ? 26 : 28 : step === 0 ? 29 : 31
    advanceToFrame(next)
  }
  const actionLabels = ['Continue', step < 2 ? 'Add Teams' : step < 3 ? 'Publish Draw' : 'Score group matches', step < 2 ? 'Publish Result' : 'Review standings', step < 2 ? 'Publish Results' : step === 2 ? 'Finalize Stage' : 'Add next stage', step < 1 ? 'Add Draw' : step === 1 ? 'Generate Draw' : step === 2 ? 'Publish Draw' : 'Score knockout matches', step < 2 ? 'Publish Result' : step === 2 ? 'Publish final result' : 'View medals', step < 2 ? 'Publish Results' : 'Share results', step < 1 ? 'Public on Website' : step < 3 ? 'Make Public' : 'Website is public']
  const stateLabel = scene === 0 ? 'DRAFT' : scene === 1 ? step >= 3 ? 'DRAW PUBLISHED' : 'DRAFT DRAW' : scene === 2 ? `${step >= 2 ? '12' : '11'}/12 RESULTS PUBLISHED` : scene === 3 ? step >= 3 ? 'STAGE 1 FINALISED' : 'STAGE 1 COMPLETE' : scene === 4 ? 'STAGE 2 · NEW DRAW' : scene === 5 ? 'ELIMINATION' : 'FINAL RESULTS'
  const targetName = scene === 0 ? step <= 1 ? 'format-roundrobin' : 'format-continue' : scene === 1 ? step === 0 ? 'approved-teams' : 'primary' : scene === 2 ? step === 0 ? 'score-home' : 'score-publish' : scene === 7 ? step <= 1 ? 'public-switch' : 'public-confirm' : 'primary'
  const cursor = useDemoCursor(productRef, `[data-tj-target="${targetName}"]`, !frozen && !staticView)
  const cursorClick = scene === 0 ? step === 1 || step === 3 : scene === 2 ? step === 2 : scene === 7 ? step === 1 : step >= 2
  return <section id="journey" className="tournament-journey" aria-labelledby="tournament-journey-title"><div className="story-wrap"><div className="tj-intro"><div><p className="tj-eyebrow">01 / THE WHOLE TOURNAMENT, TAKING SHAPE</p><h2 id="tournament-journey-title">Your sport.<br /><em>Your way to win.</em></h2></div><div><p>Start with a draw. Finish with a story worth sharing. Follow one competition from its first team to its final medal.</p><span className="tj-scroll-hint"><ArrowDown size={15} aria-hidden="true" /> SCROLL TO RUN THE TOURNAMENT</span></div></div>
    {staticView ? <StaticJourney /> : <div ref={trackRef} className="tj-scroll-track"><div className="tj-sticky"><LayoutGroup id="tournament-journey"><div ref={productRef} className={`tj-product ${scene === 7 ? 'tj-product-public' : ''}`} data-scene={scene}>
      <div className="tj-product-top"><div className="tj-product-brand"><img src={logo} alt="" /><span>ATOM<span className="tj-brand-trademark">™</span></span><span className="tj-product-slash">/</span><span className="tj-product-module">TOURNAMENT MANAGEMENT</span></div><span className="tj-demo-label">ILLUSTRATIVE DEMO</span></div>
      <div className="tj-product-heading"><div><span className="tj-product-breadcrumb">Uttarakhand Cup <ChevronRight size={13} aria-hidden="true" />{scene < 4 ? 'Group stage' : scene < 7 ? 'Knockout stage' : 'Public results'}</span><h3>{scene === 7 ? 'The game belongs to everyone.' : 'A competition, connected.'}</h3></div><div className="tj-heading-action"><span className="tj-draw-state"><i />{stateLabel}</span><ProductButton target="primary" onClick={performAction} pressed={step >= 2}>{scene === 4 && step < 1 ? <Plus size={15} aria-hidden="true" /> : step >= 2 ? <Check size={15} aria-hidden="true" /> : null}{actionLabels[scene]}</ProductButton></div></div>
      <div className="tj-product-tabs"><span className={scene === 0 || scene === 1 || scene === 4 ? 'active' : ''}><Grid2X2 size={14} aria-hidden="true" />Draws</span><span className={scene === 2 || scene === 5 ? 'active' : ''}><Flag size={14} aria-hidden="true" />Matches</span><span className={scene === 3 ? 'active' : ''}><List size={14} aria-hidden="true" />Standings</span><span className={scene >= 6 ? 'active' : ''}><Trophy size={14} aria-hidden="true" />Results</span><span className="tj-two-stage">2 STAGES <span>·</span> 8 TEAMS</span></div>
      <div className="tj-canvas"><AnimatePresence initial={false} mode="popLayout"><motion.div key={scene === 2 || scene === 3 ? 'group-results' : scene === 4 || scene === 5 ? 'knockouts' : scene} className="tj-scene-content" initial={frozen ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: frozen ? 0 : .35, ease }}><SceneCanvas scene={scene} step={step} jump={jump} advance={performAction} /></motion.div></AnimatePresence>
      {scene === 7 && step < 3 && <div className="tj-public-confirm"><button type="button" className="tj-public-switch" data-tj-target="public-switch" aria-pressed={step >= 1} onClick={() => advanceToFrame(29)}><Globe2 size={17} aria-hidden="true" /><span>Public on Website</span><span className={`tj-switch ${step >= 1 ? 'on' : ''}`}><i /></span></button>{step >= 1 && <div className="tj-confirm-copy"><strong>Make these results public?</strong><p>The preview below is what teams and supporters will see.</p><ProductButton target="public-confirm" onClick={() => advanceToFrame(31)}>Confirm & make public <ArrowUpRight size={14} aria-hidden="true" /></ProductButton></div>}</div>}
      </div>
      {!frozen && !((scene === 7 || scene === 2) && step === 3) && <motion.div className="tj-demo-cursor" aria-hidden="true" animate={cursor} transition={{ duration: .65, ease }}><motion.span className="tj-cursor-click" key={`${scene}-${step}`} initial={{ opacity: 0, scale: .5 }} animate={{ opacity: cursorClick ? [.8, .5, 0] : 0, scale: cursorClick ? [.6, 1.7, 2] : 1 }} transition={{ duration: .45 }} /><MousePointer2 size={23} fill="currentColor" strokeWidth={1.5} /><span className="tj-cursor-role">Organiser</span></motion.div>}
    </div></LayoutGroup>
    <div className="tj-narration"><div className="tj-scene-number">0{scene + 1}<span>/ 08</span></div><div className="tj-narration-copy" role="status" aria-live="polite" aria-atomic="true"><h3>{narration.title}</h3><p>{narration.line}</p></div><div className="tj-playback"><button type="button" onClick={() => jump(scene - 1)} disabled={scene === 0} aria-label="Previous tournament scene"><ArrowLeft size={17} aria-hidden="true" /></button><button type="button" className="tj-pause-control" aria-pressed={localPaused} onClick={() => setLocalPaused(value => !value)}>{localPaused ? 'Resume' : 'Pause'}</button><button type="button" onClick={() => jump(scene + 1)} disabled={scene === 7} aria-label="Next tournament scene"><ArrowRight size={17} aria-hidden="true" /></button></div></div>
    <nav className="tj-chapters" aria-label="Tournament story chapters">{journeyScenes.map((item, i) => <button key={item.label} type="button" aria-current={scene === i ? 'step' : undefined} onClick={() => jump(i)}><span>{String(i + 1).padStart(2, '0')}</span>{item.label}</button>)}</nav>
    </div></div>}
    <div className="tj-format-breadth"><span>MORE WAYS TO COMPETE</span><div><span><Flag size={15} aria-hidden="true" />Single & double elimination</span><span><Grid2X2 size={15} aria-hidden="true" />Round robin & league</span><span><Users size={15} aria-hidden="true" />Groups into knockouts</span><span><Medal size={15} aria-hidden="true" />Heats & leaderboards</span></div></div>
  </div></section>
}

