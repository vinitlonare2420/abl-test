import { Wheat, TrendingUp as TrendUpIcon, Ship, CloudRain, ArrowUp, ArrowDown, Minus, Sparkles } from 'lucide-react'
import Card from '../common/Card'
import { getRankedFactors, getSevenDayForecastRange } from '../../data/mockForecast'

const FACTOR_ICON = { arrivals: Wheat, momentum: TrendUpIcon, export: Ship, weather: CloudRain }

export default function AIInsights({ cropId, marketId }: { cropId: string; marketId: string }) {
  const factors = getRankedFactors(cropId, marketId)
  const { confidencePct } = getSevenDayForecastRange(cropId, marketId)

  return (
    <Card>
      <div className="flex items-center gap-2 mb-1">
        <Sparkles size={16} className="text-forest-600" />
        <h3 className="font-display font-semibold text-ink-900">Why is the price expected to move?</h3>
      </div>
      <p className="text-xs text-ink-400 mb-4">Ranked factors behind the current forecast</p>

      <ol className="flex flex-col gap-3">
        {factors.map((f, i) => {
          const Icon = FACTOR_ICON[f.icon]
          const DirIcon = f.direction === 'up' ? ArrowUp : f.direction === 'down' ? ArrowDown : Minus
          const dirColor = f.direction === 'up' ? 'text-positive' : f.direction === 'down' ? 'text-negative' : 'text-ink-400'
          return (
            <li key={f.id} className="flex items-center gap-3 rounded-md border border-line px-3.5 py-3">
              <span className="num text-xs text-ink-400 w-4">{i + 1}</span>
              <span className="w-8 h-8 rounded-md bg-panel flex items-center justify-center text-forest-700 shrink-0">
                <Icon size={15} />
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-ink-900 flex items-center gap-1.5">
                  <DirIcon size={13} className={dirColor} />
                  {f.label}
                </p>
              </div>
              <span className="text-xs font-medium text-ink-500 shrink-0">{f.impact}</span>
            </li>
          )
        })}
      </ol>

      <div className="mt-4 pt-4 border-t border-line flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-semibold text-forest-700">Model confidence: {confidencePct}%</p>
        <p className="text-xs text-ink-400">Forecasts are estimates, not guarantees.</p>
      </div>
    </Card>
  )
}
