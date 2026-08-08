import { useState } from 'react'
import { ArrowUpRight, ArrowDownRight, HelpCircle, ArrowUp, ArrowDown, Minus, Wheat, TrendingUp as TrendUpIcon, Ship, CloudRain } from 'lucide-react'
import { getCurrentPrice, getPriceSeries } from '../../data/mockPrices'
import { getSevenDayForecastRange, getRecommendation, getRankedFactors } from '../../data/mockForecast'
import { crops, markets } from '../../data/mockMarkets'
import Badge from '../common/Badge'

const FACTOR_ICON = { arrivals: Wheat, momentum: TrendUpIcon, export: Ship, weather: CloudRain }

export default function ForecastHero({ cropId, marketId }: { cropId: string; marketId: string }) {
  const [showWhy, setShowWhy] = useState(false)
  const crop = crops.find((c) => c.id === cropId)!
  const market = markets.find((m) => m.id === marketId)!
  const current = getCurrentPrice(cropId, marketId)
  const series = getPriceSeries(cropId, marketId)
  const weekAgo = series[series.length - 8]
  const range = getSevenDayForecastRange(cropId, marketId)
  const { recommendation, trendUp, explanation } = getRecommendation(cropId, marketId)
  const factors = getRankedFactors(cropId, marketId)

  const weekChangePct = weekAgo ? Math.round(((current.price - weekAgo.price) / weekAgo.price) * 1000) / 10 : 0

  return (
    <div className="rounded-card border border-line bg-forest-700 text-white overflow-hidden">
      <div className="p-6 lg:p-7 grid lg:grid-cols-[1.1fr_1px_0.9fr] gap-6 lg:gap-7">
        {/* Left: current price + recommendation */}
        <div className="flex flex-col gap-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-medium text-white/60 uppercase tracking-wide">{crop.name} · {market.name}</p>
              <div className="flex items-baseline gap-2 mt-1.5">
                <span className="num text-4xl lg:text-[44px] font-semibold leading-none">₹{current.price.toLocaleString('en-IN')}</span>
                <span className="text-sm text-white/60">/{crop.unit}</span>
              </div>
              <div className={`flex items-center gap-1 mt-2 text-sm font-medium ${weekChangePct >= 0 ? 'text-[#8FE0B4]' : 'text-[#F2A99C]'}`}>
                {weekChangePct >= 0 ? <ArrowUpRight size={15} /> : <ArrowDownRight size={15} />}
                {Math.abs(weekChangePct)}% over 7 days
              </div>
            </div>
            <span
              className={`shrink-0 rounded-md px-3.5 py-2 text-sm font-bold tracking-wide ${
                recommendation === 'WAIT' ? 'bg-grain-400 text-forest-900' : 'bg-white text-forest-700'
              }`}
            >
              {recommendation}
            </span>
          </div>

          <div className="h-px bg-white/10" />

          <div className="flex flex-wrap gap-6">
            <div>
              <p className="text-xs font-medium text-white/60 uppercase tracking-wide">7-Day Forecast</p>
              <p className="num text-lg font-semibold mt-1">₹{range.low.toLocaleString('en-IN')}–₹{range.high.toLocaleString('en-IN')}</p>
            </div>
            <div>
              <p className="text-xs font-medium text-white/60 uppercase tracking-wide">Trend</p>
              <p className="flex items-center gap-1 text-lg font-semibold mt-1">
                {trendUp ? <ArrowUp size={17} className="text-[#8FE0B4]" /> : <ArrowDown size={17} className="text-[#F2A99C]" />}
                Likely to {trendUp ? 'increase' : 'decrease'}
              </p>
            </div>
          </div>

          <p className="text-sm text-white/80 leading-relaxed max-w-md">{explanation}</p>

          <button
            onClick={() => setShowWhy((v) => !v)}
            className="self-start inline-flex items-center gap-1.5 text-sm font-medium text-white/90 hover:text-white border border-white/25 hover:border-white/50 rounded-md px-3 py-1.5 transition-colors"
            aria-expanded={showWhy}
          >
            <HelpCircle size={14} />
            Why?
          </button>

          {showWhy && (
            <div className="rounded-md bg-white/[0.07] border border-white/10 p-4 flex flex-col gap-3">
              {factors.map((f, i) => {
                const Icon = FACTOR_ICON[f.icon]
                const DirIcon = f.direction === 'up' ? ArrowUp : f.direction === 'down' ? ArrowDown : Minus
                return (
                  <div key={f.id} className="flex items-start gap-3">
                    <span className="text-xs num text-white/50 w-4 pt-0.5">{i + 1}</span>
                    <Icon size={15} className="text-white/70 mt-0.5 shrink-0" />
                    <div className="flex-1">
                      <p className="text-sm font-medium flex items-center gap-1.5">
                        <DirIcon size={12} className={f.direction === 'up' ? 'text-[#8FE0B4]' : f.direction === 'down' ? 'text-[#F2A99C]' : 'text-white/50'} />
                        {f.label}
                      </p>
                      <p className="text-xs text-white/55 mt-0.5">{f.impact}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        <div className="hidden lg:block bg-white/10" />

        {/* Right: confidence gauge */}
        <div className="flex flex-col justify-center gap-4">
          <p className="text-xs font-medium text-white/60 uppercase tracking-wide">Confidence</p>
          <div className="flex items-end gap-3">
            <span className="num text-5xl font-semibold leading-none">{range.confidencePct}%</span>
          </div>
          <div className="w-full h-2 rounded-full bg-white/15 overflow-hidden">
            <div className="h-full bg-grain-400 rounded-full" style={{ width: `${range.confidencePct}%` }} />
          </div>
          <p className="text-xs text-white/55 leading-relaxed">
            Confidence reflects the estimated reliability of this forecast, based on recent price stability and signal consistency. Forecasts are estimates, not guarantees.
          </p>
          <div className="flex gap-4 pt-1">
            <Badge tone="brand" className="!bg-white/10 !text-white">Model confidence: {range.confidencePct}%</Badge>
          </div>
        </div>
      </div>
    </div>
  )
}
