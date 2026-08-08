import MarketSelector from '../components/dashboard/MarketSelector'
import MarketComparison from '../components/dashboard/MarketComparison'

interface Props {
  cropId: string
  marketId: string
  onCropChange: (id: string) => void
  onMarketChange: (id: string) => void
}

export default function MarketComparisonPage({ cropId, marketId, onCropChange, onMarketChange }: Props) {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-display text-xl font-semibold text-ink-900">Market Comparison</h1>
        <p className="text-sm text-ink-500 mt-0.5">See which nearby market offers the best expected return for your crop.</p>
      </div>
      <MarketSelector cropId={cropId} marketId={marketId} onCropChange={onCropChange} onMarketChange={onMarketChange} />
      <MarketComparison cropId={cropId} marketId={marketId} />
    </div>
  )
}
