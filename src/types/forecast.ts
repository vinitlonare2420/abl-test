export interface ForecastPoint {
  date: string
  type: 'historical' | 'forecast'
  price: number | null
  lower?: number
  upper?: number
  confidencePct?: number
}

export interface ScenarioInputs {
  supplyChangePct: number
  demandChangePct: number
  exportChangePct: number
  rainfall: 'Below Normal' | 'Normal' | 'Above Normal'
}

export interface ScenarioResult {
  currentForecast: number
  scenarioForecast: number
  impactPct: number
  trend: 'up' | 'down' | 'flat'
}

export interface Insight {
  id: string
  kind: 'summary' | 'signal' | 'alert'
  title: string
  body: string
  tone?: 'positive' | 'negative' | 'neutral'
  timestamp: string
}
