import { useMemo, useState } from 'react'
import { ComposedChart, Area, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import Card from '../components/common/Card'
import Select from '../components/common/Select'
import Badge from '../components/common/Badge'
import { crops, markets } from '../data/mockMarkets'
import { getPriceSeries } from '../data/mockPrices'
import { generateForecast } from '../data/mockForecast'

interface Props {
  cropId: string
  marketId: string
  onCropChange: (id: string) => void
  onMarketChange: (id: string) => void
}

const HORIZONS = [
  { value: '7', label: '7 days' },
  { value: '15', label: '15 days' },
  { value: '30', label: '30 days' },
]

function formatDate(d: string) {
  return new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })
}

export default function Forecast({ cropId, marketId, onCropChange, onMarketChange }: Props) {
  const [horizon, setHorizon] = useState('7')
  const horizonDays = Number(horizon)
  const crop = crops.find((c) => c.id === cropId)!

  const forecastPoints = useMemo(() => generateForecast(cropId, marketId, horizonDays).filter((p) => p.type === 'forecast'), [cropId, marketId, horizonDays])
  const historyTail = useMemo(() => getPriceSeries(cropId, marketId).slice(-14), [cropId, marketId])

  const chartRows = [
    ...historyTail.map((r) => ({ label: formatDate(r.date), historical: r.price, forecast: null as number | null, range: undefined })),
    ...forecastPoints.map((p, i) => ({
      label: formatDate(p.date),
      historical: i === 0 ? historyTail[historyTail.length - 1]?.price ?? p.price : null,
      forecast: p.price,
      range: p.lower !== undefined && p.upper !== undefined ? [p.lower, p.upper] : undefined,
    })),
  ]

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-display text-xl font-semibold text-ink-900">Forecast</h1>
        <p className="text-sm text-ink-500 mt-0.5">Projected price movement for the selected crop and market.</p>
      </div>

      <div className="flex flex-wrap gap-4">
        <Select label="Crop" value={cropId} onChange={onCropChange} options={crops.map((c) => ({ value: c.id, label: c.name }))} />
        <Select label="Market" value={marketId} onChange={onMarketChange} options={markets.map((m) => ({ value: m.id, label: m.name }))} />
        <Select label="Forecast horizon" value={horizon} onChange={setHorizon} options={HORIZONS} />
      </div>

      <Card>
        <h3 className="font-display font-semibold text-ink-900 mb-1">{crop.name} price forecast — next {horizon} days</h3>
        <p className="text-xs text-ink-400 mb-3">Shaded band shows the estimated forecast range</p>
        <div className="h-80 lg:h-96">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={chartRows} margin={{ top: 10, right: 12, left: -12, bottom: 0 }}>
              <defs>
                <linearGradient id="fRangeFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#C99A3E" stopOpacity={0.28} />
                  <stop offset="100%" stopColor="#C99A3E" stopOpacity={0.03} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="#E3E6E1" vertical={false} />
              <XAxis dataKey="label" tick={{ fontSize: 11, fill: '#7C877F' }} axisLine={{ stroke: '#E3E6E1' }} tickLine={false} minTickGap={24} />
              <YAxis tick={{ fontSize: 11, fill: '#7C877F' }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${Math.round(v / 100) / 10}k`} width={44} />
              <Tooltip formatter={(value: number, name: string) => [`₹${Number(value).toLocaleString('en-IN')}`, name]} contentStyle={{ borderRadius: 8, borderColor: '#E3E6E1', fontSize: 12 }} />
              <Legend formatter={(value) => <span className="text-xs text-ink-600">{value}</span>} iconType="plainline" iconSize={14} />
              <Area dataKey="range" name="Forecast range" stroke="none" fill="url(#fRangeFill)" connectNulls />
              <Line type="monotone" dataKey="historical" name="Recent price" stroke="#0F3D2E" strokeWidth={2} dot={false} connectNulls />
              <Line type="monotone" dataKey="forecast" name="Forecast price" stroke="#B7852E" strokeWidth={2} strokeDasharray="5 4" dot={false} connectNulls />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card padded={false}>
        <div className="p-5 pb-3">
          <h3 className="font-display font-semibold text-ink-900">Forecast Table</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[560px]">
            <thead>
              <tr className="text-left text-xs text-ink-400 uppercase tracking-wide border-y border-line">
                <th className="font-medium py-2.5 px-5">Date</th>
                <th className="font-medium py-2.5 px-3">Expected Price</th>
                <th className="font-medium py-2.5 px-3">Lower Range</th>
                <th className="font-medium py-2.5 px-3">Upper Range</th>
                <th className="font-medium py-2.5 px-5">Confidence</th>
              </tr>
            </thead>
            <tbody>
              {forecastPoints.map((p) => (
                <tr key={p.date} className="border-b border-line last:border-0">
                  <td className="py-3 px-5 font-medium text-ink-900">{formatDate(p.date)}</td>
                  <td className="py-3 px-3 num text-ink-700">₹{p.price?.toLocaleString('en-IN')}</td>
                  <td className="py-3 px-3 num text-ink-500">₹{p.lower?.toLocaleString('en-IN')}</td>
                  <td className="py-3 px-3 num text-ink-500">₹{p.upper?.toLocaleString('en-IN')}</td>
                  <td className="py-3 px-5"><Badge tone="brand">{p.confidencePct}%</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <p className="text-xs text-ink-400 leading-relaxed">
        Methodology: forecast generated using historical market trends and estimated market indicators. This prototype uses mock data — production forecasts will be generated by a trained ML model on real market data.
      </p>
    </div>
  )
}
