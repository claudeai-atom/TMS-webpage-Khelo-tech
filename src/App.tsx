/* Default visual story, with the previous page preserved for comparison. */
import { MotionPrefsProvider } from './lib/motion'
import { lazy, Suspense, useEffect, useState } from 'react'
import TournamentStory from './pages/tournament-story/TournamentStory'

const OriginalPage = lazy(() => import('./pages/OriginalPage'))

export default function App() {
  const [variant, setVariant] = useState(() => window.location.hash === '#/original' ? 'original' : window.location.hash === '#/formats-reference' ? 'formats-reference' : 'story')
  useEffect(() => {
    const changePage = () => {
      if (['#/original', '#/story', '#/formats-reference'].includes(window.location.hash)) {
        setVariant(window.location.hash.slice(2))
        window.scrollTo(0, 0)
      }
    }
    window.addEventListener('hashchange', changePage)
    return () => window.removeEventListener('hashchange', changePage)
  }, [])
  return (
    <MotionPrefsProvider>
      {variant === 'original' ? <Suspense fallback={<main className="p-10" role="status">Loading original design…</main>}><OriginalPage /></Suspense> : <TournamentStory legacyFormats={variant === 'formats-reference'} />}
    </MotionPrefsProvider>
  )
}
