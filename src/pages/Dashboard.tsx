import MarketSelector from '../components/dashboard/MarketSelector'
import ForecastHero from '../components/dashboard/ForecastHero'
import PriceChart from '../components/dashboard/PriceChart'
import MarketSignalCard from '../components/dashboard/MarketSignalCard'
import AIInsights from '../components/dashboard/AIInsights'
import MarketComparison from '../components/dashboard/MarketComparison'
import WhatIfSimulator from '../components/dashboard/WhatIfSimulator'
import { getMarketSignals } from '../data/mockForecast'

interface Props {
  cropId: string
  marketId: string
  onCropChange: (id: string) => void
  onMarketChange: (id: string) => void
}

export default function Dashboard({ cropId, marketId, onCropChange, onMarketChange }: Props) {
  const signals = getMarketSignals(cropId, marketId)

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-display text-xl font-semibold text-ink-900">Dashboard</h1>
        <p className="text-sm text-ink-500 mt-0.5">Should you sell now, or wait? Here's what the market is telling you.</p>
      </div>

      <MarketSelector cropId={cropId} marketId={marketId} onCropChange={onCropChange} onMarketChange={onMarketChange} />

      <ForecastHero cropId={cropId} marketId={marketId} />

      <PriceChart cropId={cropId} marketId={marketId} />

      <div>
        <h2 className="font-display font-semibold text-ink-900 mb-3">Market Signals</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {signals.map((s) => (
            <MarketSignalCard key={s.id} signal={s} />
          ))}
        </div>
      </div>

      <AIInsights cropId={cropId} marketId={marketId} />

      <MarketComparison cropId={cropId} marketId={marketId} />

      <WhatIfSimulator cropId={cropId} marketId={marketId} />
    </div>
  )
}
