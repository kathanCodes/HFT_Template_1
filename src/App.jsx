import { useCallback, useState } from 'react'
import Navigation from './components/Navigation'
import Hero from './components/Hero'
import ValueProps from './components/ValueProps'
import DataDashboard from './components/DataDashboard'
import Infrastructure from './components/Infrastructure'
import Hardware from './components/Hardware'
import Research from './components/Research'
import Team from './components/Team'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Preloader from './components/Preloader'
import useReducedMotion from './hooks/useReducedMotion'
import useHashScroll from './hooks/useHashScroll'

const SEEN_KEY = 'apexflow-boot-seen'

/** The boot sequence plays once per tab session, and never for reduced motion or automated browsers. */
function shouldSkipBoot() {
  try {
    return (
      sessionStorage.getItem(SEEN_KEY) === '1' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      navigator.webdriver === true
    )
  } catch {
    return false
  }
}

function App() {
  const [bootComplete, setBootComplete] = useState(shouldSkipBoot)
  const reducedMotion = useReducedMotion()
  useHashScroll()

  const finishBoot = useCallback(() => {
    setBootComplete(true)
    try {
      sessionStorage.setItem(SEEN_KEY, '1')
    } catch {
      /* storage unavailable: the boot sequence plays again next time */
    }
  }, [])

  return (
    <div className="app-container">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      {!bootComplete && <Preloader onComplete={finishBoot} />}
      <Navigation />
      <main className="content-layer" id="main" tabIndex={-1}>
        <Hero bootComplete={bootComplete} reducedMotion={reducedMotion} />
        <ValueProps />
        <DataDashboard reducedMotion={reducedMotion} />
        <Infrastructure reducedMotion={reducedMotion} />
        <Hardware reducedMotion={reducedMotion} />
        <Research />
        <Team />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
