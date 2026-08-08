import Select from '../common/Select'
import { crops, markets } from '../../data/mockMarkets'

interface Props {
  cropId: string
  marketId: string
  onCropChange: (id: string) => void
  onMarketChange: (id: string) => void
}

export default function MarketSelector({ cropId, marketId, onCropChange, onMarketChange }: Props) {
  const market = markets.find((m) => m.id === marketId)!

  return (
    <div className="flex flex-wrap items-end gap-4 lg:gap-6">
      <Select
        label="Crop"
        value={cropId}
        onChange={onCropChange}
        options={crops.map((c) => ({ value: c.id, label: c.name }))}
      />
      <Select
        label="Market"
        value={marketId}
        onChange={onMarketChange}
        options={markets.map((m) => ({ value: m.id, label: m.name }))}
      />
      <div className="flex flex-col gap-1">
        <span className="text-xs font-medium text-ink-500">State</span>
        <span className="text-sm font-medium text-ink-700 py-2">{market.state}</span>
      </div>
      <div className="flex flex-col gap-1 ml-auto">
        <span className="text-xs font-medium text-ink-500">Last updated</span>
        <span className="text-sm font-medium text-ink-700 py-2">Today, 10:30 AM</span>
      </div>
    </div>
  )
}
