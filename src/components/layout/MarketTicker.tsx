import { ArrowUp, ArrowDown } from 'lucide-react'
import { crops, markets } from '../../data/mockMarkets'
import { getCurrentPrice } from '../../data/mockPrices'

// Signature element: a mandi-board style ticker strip, echoing the scrolling
// price boards seen at Indian agricultural market yards (mandis).
export default function MarketTicker() {
  const items = crops.flatMap((crop) => markets.slice(0, 3).map((market) => ({ crop, market, current: getCurrentPrice(crop.id, market.id) })))
  const loopItems = [...items, ...items]

  return (
    <div className="bg-forest-700 text-white overflow-hidden select-none">
      <div className="flex w-max animate-ticker py-2">
        {loopItems.map((item, i) => {
          const up = item.current.changePct >= 0
          return (
            <div key={i} className="flex items-center gap-2 px-5 border-r border-white/10 whitespace-nowrap text-xs">
              <span className="font-medium text-white/70">{item.crop.name}</span>
              <span className="text-white/50">·</span>
              <span className="text-white/70">{item.market.name}</span>
              <span className="num font-semibold text-white">₹{item.current.price.toLocaleString('en-IN')}</span>
              <span className={`flex items-center gap-0.5 num ${up ? 'text-[#8FE0B4]' : 'text-[#F2A99C]'}`}>
                {up ? <ArrowUp size={11} /> : <ArrowDown size={11} />}
                {Math.abs(item.current.changePct)}%
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
