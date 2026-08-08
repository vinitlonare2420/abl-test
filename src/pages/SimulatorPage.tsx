import MarketSelector from '../components/dashboard/MarketSelector'
import WhatIfSimulator from '../components/dashboard/WhatIfSimulator'

interface Props {
  cropId: string
  marketId: string
  onCropChange: (id: string) => void
  onMarketChange: (id: string) => void
}

export default function SimulatorPage({ cropId, marketId, onCropChange, onMarketChange }: Props) {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-display text-xl font-semibold text-ink-900">What-if Simulator</h1>
        <p className="text-sm text-ink-500 mt-0.5">Model how changes in supply, demand, exports, or rainfall could move the forecast.</p>
      </div>
      <MarketSelector cropId={cropId} marketId={marketId} onCropChange={onCropChange} onMarketChange={onMarketChange} />
      <WhatIfSimulator cropId={cropId} marketId={marketId} />
    </div>
  )
}
