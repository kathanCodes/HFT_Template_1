/**
 * Simulated market data for the dashboard: geometric Brownian motion candles
 * and a jittering order book. Nothing here is real market data.
 */

/** Small deterministic PRNG (mulberry32) so tests and first paint are reproducible. */
export function createRandom(seed = 1) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Approximately standard-normal sample (Irwin–Hall with 3 uniforms, scaled to unit variance). */
export function normal(random) {
  return (random() + random() + random() - 1.5) * 2
}

/**
 * Next candle after `previousClose` under GBM:
 * close = open · exp((μ − σ²/2)·dt + σ·√dt·Z).
 */
export function nextCandle(previousClose, random, { mu = 0.0001, sigma = 0.005, dt = 1, wick = 0.001 } = {}) {
  const open = previousClose
  const close = open * Math.exp((mu - 0.5 * sigma * sigma) * dt + sigma * Math.sqrt(dt) * normal(random))
  const high = Math.max(open, close) + random() * wick
  const low = Math.max(Number.EPSILON, Math.min(open, close) - random() * wick)
  return { open, high, low, close }
}

/** `count` consecutive candles starting at `startPrice`. */
export function generateCandles(count, startPrice, random, options) {
  const candles = []
  let price = startPrice
  for (let i = 0; i < count; i++) {
    const candle = nextCandle(price, random, options)
    candles.push(candle)
    price = candle.close
  }
  return candles
}

/** Lowest low and highest high, for auto-scaling the chart. */
export function priceRange(candles) {
  let min = Infinity
  let max = -Infinity
  for (const c of candles) {
    if (c.low < min) min = c.low
    if (c.high > max) max = c.high
  }
  return { min, max, span: max - min || 1 }
}

/** Order-book depth levels (0–100) nudged by up to ±`step`/2 and clamped. */
export function jitterBook(levels, random, step = 10) {
  return levels.map((v) => Math.max(0, Math.min(100, v + (random() - 0.5) * step)))
}
