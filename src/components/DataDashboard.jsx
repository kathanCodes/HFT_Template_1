import { useEffect, useRef } from 'react'
import useInView from '../hooks/useInView'
import { createRandom, generateCandles, jitterBook, nextCandle, priceRange } from '../lib/market'
import './DataDashboard.css'

const NUM_CANDLES = 100
const BOOK_LEVELS = 40
const TICK_MS = 120 // a new simulated candle about eight times a second

/** Draw the candlestick chart and the depth-of-market heat map. */
function draw(ctx, width, height, candles, book) {
  const domWidth = Math.min(200, width * 0.25)
  const chartWidth = width - domWidth
  ctx.clearRect(0, 0, width, height)

  // Grid
  ctx.strokeStyle = '#1a1a1a'
  ctx.lineWidth = 1
  ctx.beginPath()
  for (let x = 0; x <= chartWidth; x += 20) {
    ctx.moveTo(x + 0.5, 0)
    ctx.lineTo(x + 0.5, height)
  }
  for (let y = 0; y <= height; y += 20) {
    ctx.moveTo(0, y + 0.5)
    ctx.lineTo(chartWidth, y + 0.5)
  }
  ctx.stroke()

  // Candles
  const { min, span } = priceRange(candles)
  const toY = (price) => height - ((price - min) / span) * height
  const candleWidth = chartWidth / candles.length
  candles.forEach((c, i) => {
    const x = i * candleWidth
    ctx.strokeStyle = '#555'
    ctx.beginPath()
    ctx.moveTo(x + candleWidth / 2, toY(c.high))
    ctx.lineTo(x + candleWidth / 2, toY(c.low))
    ctx.stroke()
    ctx.fillStyle = c.close >= c.open ? '#ffffff' : '#333333'
    const top = Math.min(toY(c.open), toY(c.close))
    ctx.fillRect(x + 1, top, Math.max(1, candleWidth - 2), Math.abs(toY(c.open) - toY(c.close)) || 1)
  })

  // Depth of market
  const rowHeight = height / book.length
  book.forEach((val, i) => {
    const y = i * rowHeight
    const intensity = Math.floor((val / 100) * 255)
    ctx.fillStyle = `rgba(${intensity}, ${intensity}, ${intensity}, 0.2)`
    ctx.fillRect(chartWidth, y, domWidth, rowHeight - 1)
    ctx.fillStyle = i < book.length / 2 ? 'rgba(255,255,255,0.4)' : 'rgba(100,100,100,0.4)'
    ctx.fillRect(chartWidth, y, (val / 100) * domWidth, rowHeight - 1)
  })

  // Last price across the book
  const lastY = toY(candles[candles.length - 1].close)
  ctx.strokeStyle = '#fff'
  ctx.beginPath()
  ctx.moveTo(chartWidth, lastY)
  ctx.lineTo(width, lastY)
  ctx.stroke()
}

const DataDashboard = ({ reducedMotion }) => {
  const sectionRef = useRef(null)
  const canvasRef = useRef(null)
  const stateRef = useRef(null)
  const inView = useInView(sectionRef)

  if (stateRef.current == null) {
    const random = createRandom(42)
    stateRef.current = {
      random,
      candles: generateCandles(NUM_CANDLES, 1.45, random, { wick: 0.002 }),
      book: Array.from({ length: BOOK_LEVELS }, () => random() * 100),
      size: { width: 0, height: 0 },
    }
  }

  // Keep the canvas sharp: match its backing store to its CSS size × devicePixelRatio.
  useEffect(() => {
    const canvas = canvasRef.current
    const state = stateRef.current
    const resize = () => {
      const { width, height } = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      const ctx = canvas.getContext('2d')
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      state.size = { width, height }
      draw(ctx, width, height, state.candles, state.book)
    }
    resize()
    if (typeof ResizeObserver === 'undefined') return undefined
    const observer = new ResizeObserver(resize)
    observer.observe(canvas)
    return () => observer.disconnect()
  }, [])

  // Animate only while visible, and never for reduced motion.
  useEffect(() => {
    if (!inView || reducedMotion) return undefined
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const state = stateRef.current
    let rafId = 0
    let last = 0
    const frame = (time) => {
      if (time - last >= TICK_MS) {
        last = time
        state.candles.shift()
        state.candles.push(nextCandle(state.candles[state.candles.length - 1].close, state.random))
        state.book = jitterBook(state.book, state.random)
        draw(ctx, state.size.width, state.size.height, state.candles, state.book)
      }
      rafId = requestAnimationFrame(frame)
    }
    rafId = requestAnimationFrame(frame)
    return () => cancelAnimationFrame(rafId)
  }, [inView, reducedMotion])

  return (
    <section className="dashboard-section brutalist-section" id="markets" ref={sectionRef} aria-labelledby="dash-title">
      <div className="brutalist-container">
        <div className="dashboard-header">
          <h2 className="section-title section-title--bare" id="dash-title">
            Market Microstructure
          </h2>
          <dl className="dashboard-meta">
            <dt className="meta-label">LATENCY</dt>
            <dd className="meta-value">0.02ms</dd>
            <dt className="meta-label">NODE</dt>
            <dd className="meta-value">NY4-A</dd>
          </dl>
        </div>

        <div className="canvas-wrapper">
          <canvas
            ref={canvasRef}
            className="bloomberg-canvas"
            role="img"
            aria-label="Simulated candlestick price chart with a depth-of-market heat map. Illustrative data only."
          />
          <div className="dom-labels" aria-hidden="true">
            <span>ASK (L2)</span>
            <span className="dom-labels__bid">BID (L2)</span>
          </div>
          <span className="canvas-badge">SIMULATED DATA</span>
        </div>
      </div>
    </section>
  )
}

export default DataDashboard
