import { Sprout, ShoppingCart, CloudRain, Activity, Info } from 'lucide-react'
import Card from '../common/Card'
import Badge from '../common/Badge'
import type { MarketSignal } from '../../types/market'

const ICONS = { supply: Sprout, demand: ShoppingCart, weather: CloudRain, momentum: Activity }

const STATUS_TONE: Record<MarketSignal['status'], 'positive' | 'negative' | 'warning' | 'neutral'> = {
  Low: 'warning',
  Moderate: 'neutral',
  High: 'positive',
  Positive: 'positive',
  Negative: 'negative',
}

export default function MarketSignalCard({ signal }: { signal: MarketSignal }) {
  const Icon = ICONS[signal.id]
  return (
    <Card className="flex flex-col gap-3">
      <div className="flex items-start justify-between">
        <span className="w-8 h-8 rounded-md bg-panel flex items-center justify-center text-forest-700">
          <Icon size={16} />
        </span>
        <Badge tone={STATUS_TONE[signal.status]}>{signal.status}</Badge>
      </div>
      <div>
        <p className="text-xs font-medium text-ink-500 flex items-center gap-1">
          {signal.label}
          {signal.estimated && (
            <span className="inline-flex items-center gap-0.5 text-ink-400" title="Estimated indicator, not an exact measurement">
              <Info size={11} />
            </span>
          )}
        </p>
        <p className="num text-2xl font-semibold text-ink-900 mt-1">
          {signal.value}
          {signal.maxValue ? <span className="text-sm text-ink-400 font-normal"> /{signal.maxValue}</span> : null}
        </p>
      </div>
      <p className="text-xs text-ink-500 leading-relaxed">{signal.description}</p>
    </Card>
  )
}
