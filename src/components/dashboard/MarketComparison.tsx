import { ArrowUp, ArrowDown, Trophy } from 'lucide-react'
import Card from '../common/Card'
import Badge from '../common/Badge'
import { getMarketComparison } from '../../data/mockForecast'

export default function MarketComparison({ cropId, marketId }: { cropId: string; marketId: string }) {
  const rows = getMarketComparison(cropId, marketId)
  const bestId = [...rows].sort((a, b) => b.forecastPrice - a.forecastPrice)[0]?.marketId

  return (
    <Card padded={false}>
      <div className="p-5 pb-3">
        <h3 className="font-display font-semibold text-ink-900">Compare Markets</h3>
        <p className="text-xs text-ink-400 mt-0.5">How this crop is expected to perform across nearby markets</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm min-w-[640px]">
          <thead>
            <tr className="text-left text-xs text-ink-400 uppercase tracking-wide border-y border-line">
              <th className="font-medium py-2.5 px-5">Market</th>
              <th className="font-medium py-2.5 px-3">Current Price</th>
              <th className="font-medium py-2.5 px-3">7-Day Forecast</th>
              <th className="font-medium py-2.5 px-3">Change</th>
              <th className="font-medium py-2.5 px-3">Distance</th>
              <th className="font-medium py-2.5 px-5 text-right">Recommendation</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.marketId} className={`border-b border-line last:border-0 ${row.marketId === bestId ? 'bg-grain-50/60' : ''}`}>
                <td className="py-3 px-5 font-medium text-ink-900">
                  <span className="flex items-center gap-1.5">
                    {row.marketId === bestId && <Trophy size={13} className="text-grain-600" />}
                    {row.marketName}
                    {row.distanceKm === null && <Badge tone="brand" className="ml-1">Home market</Badge>}
                  </span>
                </td>
                <td className="py-3 px-3 num text-ink-700">₹{row.currentPrice.toLocaleString('en-IN')}</td>
                <td className="py-3 px-3 num text-ink-700">₹{row.forecastPrice.toLocaleString('en-IN')}</td>
                <td className={`py-3 px-3 num font-medium ${row.changePct >= 0 ? 'text-positive' : 'text-negative'}`}>
                  <span className="inline-flex items-center gap-0.5">
                    {row.changePct >= 0 ? <ArrowUp size={12} /> : <ArrowDown size={12} />}
                    {Math.abs(row.changePct)}%
                  </span>
                </td>
                <td className="py-3 px-3 text-ink-500">{row.distanceKm === null ? '—' : `${row.distanceKm} km`}</td>
                <td className="py-3 px-5 text-right">
                  <Badge tone={row.recommendation === 'WAIT' ? 'brand' : 'warning'}>{row.recommendation}</Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-ink-400 px-5 py-3 border-t border-line">Transportation costs are not included.</p>
    </Card>
  )
}
