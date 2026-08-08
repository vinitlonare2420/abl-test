import type { ForecastPoint, ScenarioInputs, ScenarioResult } from '../types/forecast'
import type { MarketSignal, RankedFactor, Recommendation } from '../types/market'
import { getCurrentPrice, getPriceSeries, TODAY } from './mockPrices'
import { crops, markets } from './mockMarkets'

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

const MAX_HORIZON = 30

function dateKey(offsetFromToday: number): string {
  const d = new Date(TODAY)
  d.setDate(d.getDate() + offsetFromToday)
  return d.toISOString().slice(0, 10)
}

// Rising, flat, or falling drift per crop+market, deterministic.
function driftFor(cropId: string, marketId: string): number {
  const seed = [...`drift-${cropId}-${marketId}`].reduce((acc, c) => acc + c.charCodeAt(0), 3)
  const rand = mulberry32(seed * 7919)
  return (rand() - 0.35) * 0.007 // slight upward bias overall, matches "prices likely to rise" narrative
}

export function generateForecast(cropId: string, marketId: string, horizonDays: number = MAX_HORIZON): ForecastPoint[] {
  const history = getPriceSeries(cropId, marketId).slice(-30).map((r) => ({
    date: r.date,
    type: 'historical' as const,
    price: r.price,
  }))

  const current = getCurrentPrice(cropId, marketId)
  const drift = driftFor(cropId, marketId)
  const seed = [...`fc-${cropId}-${marketId}`].reduce((acc, c) => acc + c.charCodeAt(0), 41)
  const rand = mulberry32(seed * 104729)

  const forecast: ForecastPoint[] = []
  let price = current.price
  for (let day = 1; day <= horizonDays; day++) {
    const noise = (rand() - 0.5) * price * 0.006
    price = price * (1 + drift) + noise
    const spread = price * (0.025 + day * 0.0022)
    const confidence = Math.max(52, Math.round(87 - day * 1.1))
    forecast.push({
      date: dateKey(day),
      type: 'forecast',
      price: Math.round(price),
      lower: Math.round(price - spread),
      upper: Math.round(price + spread),
      confidencePct: confidence,
    })
  }

  return [...history, { date: current.date, type: 'historical', price: current.price }, ...forecast]
}

export function getSevenDayForecastRange(cropId: string, marketId: string): { low: number; high: number; confidencePct: number } {
  const forecast = generateForecast(cropId, marketId, 7).filter((p) => p.type === 'forecast')
  const lows = forecast.map((p) => p.lower ?? 0)
  const highs = forecast.map((p) => p.upper ?? 0)
  const lastConfidence = forecast[forecast.length - 1]?.confidencePct ?? 70
  return {
    low: Math.min(...lows),
    high: Math.max(...highs),
    confidencePct: lastConfidence,
  }
}

export function getRecommendation(cropId: string, marketId: string): { recommendation: Recommendation; trendUp: boolean; explanation: string } {
  const current = getCurrentPrice(cropId, marketId)
  const range = getSevenDayForecastRange(cropId, marketId)
  const midForecast = (range.low + range.high) / 2
  const trendUp = midForecast > current.price
  return {
    recommendation: trendUp ? 'WAIT' : 'SELL',
    trendUp,
    explanation: trendUp
      ? 'Prices are expected to rise moderately over the next 7 days.'
      : 'Prices are expected to soften over the next 7 days — selling sooner may fetch a better return.',
  }
}

export function getMarketSignals(cropId: string, marketId: string): MarketSignal[] {
  const seed = [...`sig-${cropId}-${marketId}`].reduce((acc, c) => acc + c.charCodeAt(0), 5)
  const rand = mulberry32(seed * 2654435761)
  const supply = Math.round(25 + rand() * 45)
  const demand = Math.round(45 + rand() * 45)
  const momentumPct = Math.round((rand() * 14 - 3) * 10) / 10
  const weatherLevels: MarketSignal['status'][] = ['Low', 'Moderate', 'High']
  const weather = weatherLevels[Math.floor(rand() * weatherLevels.length)]

  return [
    {
      id: 'supply',
      label: 'Estimated Supply',
      value: supply,
      maxValue: 100,
      status: supply < 40 ? 'Low' : supply < 70 ? 'Moderate' : 'High',
      description: supply < 40 ? 'Market arrivals are below the recent average.' : supply < 70 ? 'Market arrivals are close to the recent average.' : 'Market arrivals are above the recent average.',
      estimated: true,
    },
    {
      id: 'demand',
      label: 'Estimated Demand',
      value: demand,
      maxValue: 100,
      status: demand < 40 ? 'Low' : demand < 70 ? 'Moderate' : 'High',
      description: demand >= 70 ? 'Demand indicators are stronger than usual.' : demand >= 40 ? 'Demand indicators are close to typical levels.' : 'Demand indicators are weaker than usual.',
      estimated: true,
    },
    {
      id: 'weather',
      label: 'Weather Impact',
      value: weather,
      status: weather,
      description: weather === 'High' ? 'Significant rainfall or heat may disrupt near-term supply.' : weather === 'Moderate' ? 'Expected rainfall may affect near-term supply.' : 'Weather conditions look broadly favourable.',
      estimated: true,
    },
    {
      id: 'momentum',
      label: 'Price Momentum',
      value: `${momentumPct > 0 ? '+' : ''}${momentumPct}%`,
      status: momentumPct >= 0 ? 'Positive' : 'Negative',
      description: momentumPct >= 0 ? 'Prices have trended upward over the recent period.' : 'Prices have trended downward over the recent period.',
      estimated: true,
    },
  ]
}

export function getRankedFactors(cropId: string, marketId: string): RankedFactor[] {
  const signals = getMarketSignals(cropId, marketId)
  const supply = signals.find((s) => s.id === 'supply')!
  const momentum = signals.find((s) => s.id === 'momentum')!
  const weather = signals.find((s) => s.id === 'weather')!

  return [
    {
      id: 'arrivals',
      label: supply.status === 'Low' ? 'Market arrivals declining' : 'Market arrivals steady',
      direction: supply.status === 'Low' ? 'down' : 'neutral',
      impact: supply.status === 'Low' ? 'Strong impact' : 'Moderate impact',
      icon: 'arrivals',
    },
    {
      id: 'momentum',
      label: momentum.status === 'Positive' ? 'Recent price momentum' : 'Weak recent momentum',
      direction: momentum.status === 'Positive' ? 'up' : 'down',
      impact: 'Strong impact',
      icon: 'momentum',
    },
    {
      id: 'export',
      label: 'Export activity',
      direction: 'up',
      impact: 'Moderate impact',
      icon: 'export',
    },
    {
      id: 'weather',
      label: 'Weather conditions',
      direction: weather.status === 'Low' ? 'neutral' : 'down',
      impact: weather.status === 'High' ? 'Strong impact' : 'Moderate impact',
      icon: 'weather',
    },
  ]
}

export function computeScenario(cropId: string, marketId: string, inputs: ScenarioInputs): ScenarioResult {
  const range = getSevenDayForecastRange(cropId, marketId)
  const currentForecast = Math.round((range.low + range.high) / 2)

  const rainfallEffect = inputs.rainfall === 'Below Normal' ? 0.018 : inputs.rainfall === 'Above Normal' ? -0.012 : 0
  const supplyEffect = -(inputs.supplyChangePct / 100) * 0.55
  const demandEffect = (inputs.demandChangePct / 100) * 0.5
  const exportEffect = (inputs.exportChangePct / 100) * 0.3

  const totalEffect = supplyEffect + demandEffect + exportEffect + rainfallEffect
  const scenarioForecast = Math.round(currentForecast * (1 + totalEffect))
  const impactPct = Math.round(((scenarioForecast - currentForecast) / currentForecast) * 1000) / 10

  return {
    currentForecast,
    scenarioForecast,
    impactPct,
    trend: impactPct > 0.3 ? 'up' : impactPct < -0.3 ? 'down' : 'flat',
  }
}

export function getMarketComparison(cropId: string, referenceMarketId: string) {
  return markets.map((market) => {
    const current = getCurrentPrice(cropId, market.id)
    const range = getSevenDayForecastRange(cropId, market.id)
    const forecastPrice = Math.round((range.low + range.high) / 2)
    const changePct = Math.round(((forecastPrice - current.price) / current.price) * 1000) / 10
    return {
      marketId: market.id,
      marketName: market.name,
      currentPrice: current.price,
      forecastPrice,
      changePct,
      distanceKm: market.id === referenceMarketId ? null : market.distanceKm,
      recommendation: (forecastPrice > current.price ? 'WAIT' : 'SELL') as Recommendation,
    }
  })
}

export { crops, markets }
