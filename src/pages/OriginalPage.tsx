import Nav from '../sections/Nav'
import Hero from '../sections/Hero'
import Problems from '../sections/Problems'
import AthleteRecord from '../sections/AthleteRecord'
import Journey from '../sections/Journey'
import Formats from '../sections/Formats'
import Scheduling from '../sections/Scheduling'
import Scoring from '../sections/Scoring'
import Reports from '../sections/Reports'
import FinalCta from '../sections/FinalCta'

/** Preserved original, loaded only when the comparison is requested. */
export default function OriginalPage() {
  return <>
    <a className="original-return" href="#/story">View motion story ↗</a>
    <Nav />
    <main id="main">
      <Hero />
      <Problems />
      <AthleteRecord />
      <Journey />
      <Formats />
      <Scheduling />
      <Scoring />
      <Reports />
      <FinalCta />
    </main>
  </>
}
