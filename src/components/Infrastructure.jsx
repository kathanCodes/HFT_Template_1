import { useEffect, useRef, useState } from 'react'
import useInView from '../hooks/useInView'
import './Infrastructure.css'

const THROUGHPUT_INITIAL = [62, 71, 55, 80, 67, 74, 58, 83, 69, 77, 61, 88, 72, 65, 79, 70, 84, 59, 76, 68]
const LATENCY_INITIAL = [3.92, 4.01, 3.88, 3.97, 4.05, 3.9, 3.95, 4.08, 3.86, 3.99, 4.02, 3.93, 3.89, 4.04, 3.96]

const Infrastructure = ({ reducedMotion }) => {
  const sectionRef = useRef(null)
  const inView = useInView(sectionRef)
  const [throughput, setThroughput] = useState(THROUGHPUT_INITIAL)
  const [latency, setLatency] = useState(LATENCY_INITIAL)

  // Simulated network telemetry, updated only while the section is on screen.
  useEffect(() => {
    if (!inView || reducedMotion) return undefined
    const interval = setInterval(() => {
      setThroughput((prev) => [...prev.slice(1), Math.floor(Math.random() * 60) + 40])
      setLatency((prev) => [...prev.slice(1), Number((3.8 + Math.random() * 0.4).toFixed(2))])
    }, 200)
    return () => clearInterval(interval)
  }, [inView, reducedMotion])

  return (
    <section
      className="infrastructure-section brutalist-section"
      id="infrastructure"
      ref={sectionRef}
      aria-labelledby="infra-title"
    >
      <h2 className="sr-only" id="infra-title">
        Global infrastructure
      </h2>
      <div className="brutalist-container infra-container">
        <div className="infra-bg-text" aria-hidden="true">
          <span>CHICAGO TO SECAUCUS: &lt; 4.00ms</span>
          <span>NY4 - AURORA - SGX</span>
        </div>

        <div className="infra-map-layer" aria-hidden="true">
          <svg className="world-map-svg" viewBox="0 0 1000 500" preserveAspectRatio="xMidYMid slice">
            <g stroke="#222" strokeWidth="1" fill="none">
              <path d="M100,100 Q300,50 500,200 T900,100" />
              <path d="M200,400 Q400,300 600,400 T800,200" />
              <path d="M150,250 L850,250" strokeDasharray="5,5" />
            </g>
            <path d="M250,200 L750,220" className="laser-line" />
            <path d="M250,200 L300,350" className="laser-line delay-1" />
            <path d="M750,220 L800,150" className="laser-line delay-2" />
            <rect x="245" y="195" width="10" height="10" className="node" />
            <rect x="745" y="215" width="10" height="10" className="node" />
            <rect x="295" y="345" width="10" height="10" className="node" />
            <rect x="795" y="145" width="10" height="10" className="node" />
          </svg>
        </div>

        <div className="telemetry-panel panel-left">
          <h3 className="telemetry-header">NETWORK THROUGHPUT (Gbps)</h3>
          <div className="telemetry-bars" aria-hidden="true">
            {throughput.map((val, i) => (
              <div key={i} className="t-bar-container">
                <div className="t-bar" style={{ height: `${val}%`, opacity: val / 100 + 0.2 }}></div>
              </div>
            ))}
          </div>
          <p className="telemetry-value">{throughput[throughput.length - 1]} Gbps</p>
        </div>

        <div className="telemetry-panel panel-right">
          <h3 className="telemetry-header">LINK LATENCY VARIANCE (ms)</h3>
          <div className="telemetry-bars" aria-hidden="true">
            {latency.map((val, i) => (
              <div key={i} className="t-bar-container">
                <div className="t-bar" style={{ height: `${(val / 4.2) * 100}%`, opacity: val / 4.2 }}></div>
              </div>
            ))}
          </div>
          <p className="telemetry-value">{latency[latency.length - 1].toFixed(2)} ms</p>
        </div>
      </div>
    </section>
  )
}

export default Infrastructure
