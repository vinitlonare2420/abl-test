import type { PriceRecord } from '../types/market'
import { crops, markets } from './mockMarkets'

// Deterministic pseudo-random generator so mock data is stable across renders.
function mulberry32(seed: number) {
  let a = seed
  return function () {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const CROP_BASE: Record<string, number> = {
  tomato: 2350,
  onion: 1650,
  soybean: 4450,
  cotton: 7350,
}

const MARKET_MULTIPLIER: Record<string, number> = {
  nagpur: 1,
  pune: 1.09,
  nashik: 1.11,
  mumbai: 1.2,
  amravati: 0.97,
}

const CROP_VOLATILITY: Record<string, number> = {
  tomato: 0.045,
  onion: 0.05,
  soybean: 0.02,
  cotton: 0.018,
}

export const HISTORY_DAYS = 90
export const TODAY = new Date('2026-08-08T10:30:00')

function dateKey(offsetFromTodayNegative: number): string {
  const d = new Date(TODAY)
  d.setDate(d.getDate() + offsetFromTodayNegative)
  return d.toISOString().slice(0, 10)
}

function generateSeries(cropId: string, marketId: string): PriceRecord[] {
  const seed = [...`${cropId}-${marketId}`].reduce((acc, c) => acc + c.charCodeAt(0), 17)
  const rand = mulberry32(seed * 9301 + 49297)
  const base = CROP_BASE[cropId] * MARKET_MULTIPLIER[marketId]
  const vol = CROP_VOLATILITY[cropId]

  const records: PriceRecord[] = []
  let price = base * 0.93 // start a bit below the current level, then trend up
  const trendPerDay = (base * 1.0 - price) / HISTORY_DAYS

  let prevPrice = price
  for (let i = HISTORY_DAYS - 1; i >= 0; i--) {
    const noise = (rand() - 0.5) * 2 * vol * base
    const seasonal = Math.sin((HISTORY_DAYS - i) / 11) * base * 0.012
    price = price + trendPerDay + noise * 0.5 + (seasonal - Math.sin((HISTORY_DAYS - i - 1) / 11) * base * 0.012)
    price = Math.max(price, base * 0.6)

    const arrivalBase = 420 - (price - base) * 0.05
    const arrivalTonnes = Math.round(Math.max(120, arrivalBase + (rand() - 0.5) * 90))
    const changePct = i === HISTORY_DAYS - 1 ? 0 : ((price - prevPrice) / prevPrice) * 100

    records.push({
      date: dateKey(-i),
      cropId,
      marketId,
      price: Math.round(price),
      arrivalTonnes,
      changePct: Math.round(changePct * 100) / 100,
    })
    prevPrice = price
  }
  return records
}

export const priceSeriesByKey: Record<string, PriceRecord[]> = {}
for (const crop of crops) {
  for (const market of markets) {
    priceSeriesByKey[`${crop.id}:${market.id}`] = generateSeries(crop.id, market.id)
  }
}

export function getPriceSeries(cropId: string, marketId: string): PriceRecord[] {
  return priceSeriesByKey[`${cropId}:${marketId}`] ?? []
}

export function getCurrentPrice(cropId: string, marketId: string): PriceRecord {
  const series = getPriceSeries(cropId, marketId)
  return series[series.length - 1]
}

export function getAllPriceRecords(): PriceRecord[] {
  return Object.values(priceSeriesByKey).flat()
}
