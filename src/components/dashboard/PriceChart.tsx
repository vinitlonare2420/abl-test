import { useMemo, useState } from 'react'
import {
  ComposedChart,
  Area,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceDot,
} from 'recharts'
import Card from '../common/Card'
import { getPriceSeries, getCurrentPrice } from '../../data/mockPrices'
import { generateForecast } from '../../data/mockForecast'

type RangeKey = '7D' | '30D' | '90D' | '1Y'
const RANGES: { key: RangeKey; days: number }[] = [
  { key: '7D', days: 7 },
  { key: '30D', days: 30 },
  { key: '90D', days: 90 },
  { key: '1Y', days: 90 },
]

function formatDate(d: string) {
  const dt = new Date(d)
  return dt.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })
}

interface ChartRow {
  date: string
  label: string
  historical: number | null
  forecast: number | null
  range?: [number, number]
}

export default function PriceChart({ cropId, marketId }: { cropId: string; marketId: string }) {
  const [range, setRange] = useState<RangeKey>('30D')
  const days = RANGES.find((r) => r.key === range)!.days

  const rows: ChartRow[] = useMemo(() => {
    const history = getPriceSeries(cropId, marketId).slice(-days)
    const current = getCurrentPrice(cropId, marketId)
    const forecast = generateForecast(cropId, marketId, 7).filter((p) => p.type === 'forecast')

    const histRows: ChartRow[] = history.map((r) => ({
      date: r.date,
      label: formatDate(r.date),
      historical: r.price,
      forecast: null,
    }))

    const bridge: ChartRow = { date: current.date, label: formatDate(current.date), historical: current.price, forecast: current.price }
    if (histRows.length) histRows[histRows.length - 1] = bridge

    const forecastRows: ChartRow[] = forecast.map((p) => ({
      date: p.date,
      label: formatDate(p.date),
      historical: null,
      forecast: p.price,
      range: p.lower !== undefined && p.upper !== undefined ? [p.lower, p.upper] : undefined,
    }))

    return [...histRows, ...forecastRows]
  }, [cropId, marketId, days])

  const current = getCurrentPrice(cropId, marketId)
  const currentRow = rows.find((r) => r.date === current.date)

  return (
    <Card>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-1">
        <div>
          <h3 className="font-display font-semibold text-ink-900">Price Trend &amp; Forecast</h3>
          <p className="text-xs text-ink-400 mt-0.5">Historical prices and the projected 7-day forecast range</p>
        </div>
        <div className="flex gap-1 bg-panel rounded-md p-1">
          {RANGES.map((r) => (
            <button
              key={r.key}
              onClick={() => setRange(r.key)}
              className={`px-2.5 py-1 text-xs font-semibold rounded ${range === r.key ? 'bg-white text-forest-700 shadow-sm' : 'text-ink-500 hover:text-ink-900'}`}
            >
              {r.key}
            </button>
          ))}
        </div>
      </div>

      <div className="h-72 lg:h-80 mt-3" role="img" aria-label={`Chart of historical and forecast prices for the selected crop and market over ${range}`}>
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={rows} margin={{ top: 10, right: 12, left: -12, bottom: 0 }}>
            <defs>
              <linearGradient id="rangeFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#C99A3E" stopOpacity={0.28} />
                <stop offset="100%" stopColor="#C99A3E" stopOpacity={0.03} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="#E3E6E1" vertical={false} />
            <XAxis dataKey="label" tick={{ fontSize: 11, fill: '#7C877F' }} axisLine={{ stroke: '#E3E6E1' }} tickLine={false} minTickGap={28} />
            <YAxis
              tick={{ fontSize: 11, fill: '#7C877F' }}
              axisLine={false}
              tickLine={false}
              domain={['dataMin - 100', 'dataMax + 100']}
              tickFormatter={(v) => `₹${Math.round(v / 100) / 10}k`}
              width={44}
            />
            <Tooltip
              formatter={(value: number, name: string) => [`₹${Number(value).toLocaleString('en-IN')}`, name]}
              labelFormatter={(label) => label}
              contentStyle={{ borderRadius: 8, borderColor: '#E3E6E1', fontSize: 12 }}
            />
            <Legend
              formatter={(value) => <span className="text-xs text-ink-600">{value}</span>}
              iconType="plainline"
              iconSize={14}
            />
            <Area
              dataKey="range"
              name="Forecast range"
              stroke="none"
              fill="url(#rangeFill)"
              connectNulls
              activeDot={false}
            />
            <Line
              type="monotone"
              dataKey="historical"
              name="Historical price"
              stroke="#0F3D2E"
              strokeWidth={2}
              dot={false}
              connectNulls
            />
            <Line
              type="monotone"
              dataKey="forecast"
              name="Forecast price"
              stroke="#B7852E"
              strokeWidth={2}
              strokeDasharray="5 4"
              dot={false}
              connectNulls
            />
            {currentRow && (
              <ReferenceDot x={currentRow.label} y={current.price} r={5} fill="#0F3D2E" stroke="#fff" strokeWidth={2} />
            )}
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}
