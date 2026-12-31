import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { createRandom, generateCandles, jitterBook, nextCandle, normal, priceRange } from '../../src/lib/market.js'

describe('createRandom', () => {
  it('is deterministic for a seed and stays in [0, 1)', () => {
    const a = createRandom(7)
    const b = createRandom(7)
    for (let i = 0; i < 1000; i++) {
      const x = a()
      assert.equal(x, b())
      assert.ok(x >= 0 && x < 1)
    }
  })

  it('differs between seeds', () => {
    assert.notEqual(createRandom(1)(), createRandom(2)())
  })
})

describe('normal', () => {
  it('has mean ≈ 0 and variance ≈ 1', () => {
    const random = createRandom(3)
    const n = 50_000
    let sum = 0
    let sumSq = 0
    for (let i = 0; i < n; i++) {
      const z = normal(random)
      sum += z
      sumSq += z * z
    }
    const mean = sum / n
    const variance = sumSq / n - mean * mean
    assert.ok(Math.abs(mean) < 0.03, `mean ${mean}`)
    assert.ok(Math.abs(variance - 1) < 0.05, `variance ${variance}`)
  })
})

describe('nextCandle', () => {
  it('opens at the previous close and keeps high/low around the body', () => {
    const random = createRandom(11)
    let price = 1.45
    for (let i = 0; i < 2000; i++) {
      const c = nextCandle(price, random)
      assert.equal(c.open, price)
      assert.ok(c.high >= Math.max(c.open, c.close))
      assert.ok(c.low <= Math.min(c.open, c.close))
      assert.ok(c.low > 0)
      price = c.close
    }
  })

  it('without volatility follows the drift exactly', () => {
    const c = nextCandle(100, createRandom(1), { mu: 0.01, sigma: 0, wick: 0 })
    assert.ok(Math.abs(c.close - 100 * Math.exp(0.01)) < 1e-9)
  })
})

describe('generateCandles', () => {
  it('chains candles close-to-open', () => {
    const candles = generateCandles(100, 1.45, createRandom(5))
    assert.equal(candles.length, 100)
    assert.equal(candles[0].open, 1.45)
    for (let i = 1; i < candles.length; i++) assert.equal(candles[i].open, candles[i - 1].close)
  })
})

describe('priceRange', () => {
  it('spans the lowest low to the highest high', () => {
    const r = priceRange([
      { low: 2, high: 5 },
      { low: 1, high: 3 },
    ])
    assert.deepEqual(r, { min: 1, max: 5, span: 4 })
  })

  it('never returns a zero span (avoids dividing by zero)', () => {
    assert.equal(priceRange([{ low: 3, high: 3 }]).span, 1)
  })
})

describe('jitterBook', () => {
  it('keeps every level within 0–100 and the length unchanged', () => {
    const random = createRandom(9)
    let book = [0, 100, 50, 99.9, 0.1]
    for (let i = 0; i < 500; i++) {
      book = jitterBook(book, random, 40)
      assert.equal(book.length, 5)
      for (const v of book) assert.ok(v >= 0 && v <= 100)
    }
  })
})
