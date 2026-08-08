export type Recommendation = 'SELL' | 'WAIT'

export interface Crop {
  id: string
  name: string
  unit: string
}

export interface Market {
  id: string
  name: string
  state: string
  distanceKm: number | null
}

export interface PriceRecord {
  date: string
  cropId: string
  marketId: string
  price: number
  arrivalTonnes: number
  changePct: number
}

export interface MarketSignal {
  id: 'supply' | 'demand' | 'weather' | 'momentum'
  label: string
  value: number | string
  maxValue?: number
  status: 'Low' | 'Moderate' | 'High' | 'Positive' | 'Negative'
  description: string
  estimated: boolean
}

export interface MarketComparisonRow {
  marketId: string
  marketName: string
  currentPrice: number
  forecastPrice: number
  changePct: number
  distanceKm: number | null
  recommendation: Recommendation
}

export interface RankedFactor {
  id: string
  label: string
  direction: 'up' | 'down' | 'neutral'
  impact: 'Strong impact' | 'Moderate impact' | 'Mild impact'
  icon: 'arrivals' | 'momentum' | 'export' | 'weather'
}
