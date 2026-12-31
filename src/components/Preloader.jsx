import { useEffect, useRef, useState } from 'react'
import './Preloader.css'

const DURATION_MS = 1500
const SHUTTER_MS = 400

/** "System boot" counter that runs to 100% and then opens like a shutter. */
const Preloader = ({ onComplete }) => {
  const [progress, setProgress] = useState(0)
  const [isShattering, setIsShattering] = useState(false)
  const onCompleteRef = useRef(onComplete)

  useEffect(() => {
    onCompleteRef.current = onComplete
  }, [onComplete])

  useEffect(() => {
    let rafId = 0
    let timeoutId = 0
    let start = 0

    const step = (timestamp) => {
      if (!start) start = timestamp
      const elapsed = timestamp - start
      setProgress(Math.min((elapsed / DURATION_MS) * 100, 100))
      if (elapsed < DURATION_MS) {
        rafId = requestAnimationFrame(step)
      } else {
        setIsShattering(true)
        timeoutId = window.setTimeout(() => onCompleteRef.current?.(), SHUTTER_MS)
      }
    }
    rafId = requestAnimationFrame(step)

    return () => {
      cancelAnimationFrame(rafId)
      window.clearTimeout(timeoutId)
    }
  }, [])

  return (
    <div className={`preloader-overlay ${isShattering ? 'shatter' : ''}`} role="status" aria-live="polite">
      <span className="sr-only">{isShattering ? 'Loaded' : 'Loading ApexFlow…'}</span>
      <img className="preloader-video" src="/media/hero-poster.webp" alt="" />
      <div className="preloader-content" aria-hidden="true">
        <div className="preloader-counter">{progress.toFixed(2)}%</div>
        <div className="preloader-label">SYSTEM BOOT SEQUENCE</div>
      </div>
    </div>
  )
}

export default Preloader
