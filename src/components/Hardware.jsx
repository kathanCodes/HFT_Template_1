import { useEffect, useRef, useState } from 'react'
import { HARDWARE_STATS, KERNEL_LOG_LINES } from '../content'
import useInView from '../hooks/useInView'
import './Hardware.css'

const MAX_LINES = 15
const INITIAL_LOGS = [
  '[init] Starting kernel load sequence...',
  '[sys] Memory check OK. 2048GB addressable.',
  '[net] Binding to socket 0x00A4...',
]

const Hardware = ({ reducedMotion }) => {
  const sectionRef = useRef(null)
  const inView = useInView(sectionRef)
  const [logs, setLogs] = useState(() => INITIAL_LOGS.map((text, id) => ({ id, text })))

  useEffect(() => {
    if (!inView || reducedMotion) return undefined
    const interval = setInterval(() => {
      setLogs((prev) => {
        const text = `${KERNEL_LOG_LINES[Math.floor(Math.random() * KERNEL_LOG_LINES.length)]} [${performance.now().toFixed(3)}ms]`
        const next = [...prev, { id: prev[prev.length - 1].id + 1, text }]
        return next.length > MAX_LINES ? next.slice(-MAX_LINES) : next
      })
    }, 150)
    return () => clearInterval(interval)
  }, [inView, reducedMotion])

  return (
    <section className="hardware-section" id="hardware" ref={sectionRef} aria-labelledby="hw-title">
      <div className="hardware-bg" aria-hidden="true">
        <img src="/media/hardware-bg.webp" alt="" className="hw-bg-img" loading="lazy" decoding="async" />
        <div className="hw-overlay"></div>
      </div>

      <div className="brutalist-container hw-content">
        <h2 className="section-title" id="hw-title">
          Bare-Metal Execution
        </h2>

        <div className="hw-grid">
          <dl className="hw-stats">
            {HARDWARE_STATS.map((stat) => (
              <div className="hw-stat-block" key={stat.label}>
                <dt className="hw-stat-label">{stat.label.toUpperCase()}</dt>
                <dd className="hw-stat-value">{stat.value}</dd>
              </div>
            ))}
          </dl>

          <div className="hw-code-block">
            <div className="hw-code-header">kernel_sys_log.out</div>
            <div className="hw-code-body" aria-label="Simulated kernel log" role="log">
              {logs.map((log) => (
                <div key={log.id} className="log-line">
                  {log.text}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hardware
