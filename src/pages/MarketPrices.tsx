import { useMemo, useState } from 'react'
import { Search, ArrowUpDown, ChevronLeft, ChevronRight, ArrowUp, ArrowDown } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import Card from '../components/common/Card'
import Select from '../components/common/Select'
import EmptyState from '../components/common/EmptyState'
import { crops, markets } from '../data/mockMarkets'
import { getAllPriceRecords, getPriceSeries } from '../data/mockPrices'
import type { PriceRecord } from '../types/market'

interface Props {
  cropId: string
  marketId: string
  onCropChange: (id: string) => void
  onMarketChange: (id: string) => void
}

type SortKey = 'date' | 'price' | 'arrivalTonnes' | 'changePct'
const PAGE_SIZE = 10

function formatDate(d: string) {
  return new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
}

export default function MarketPrices({ cropId: initialCropId, marketId: initialMarketId }: Props) {
  const [cropId, onCropChange] = useState(initialCropId)
  const [marketId, onMarketChange] = useState(initialMarketId)
  const [search, setSearch] = useState('')
  const [stateFilter, setStateFilter] = useState('all')
  const [dateFrom, setDateFrom] = useState('')
  const [dateTo, setDateTo] = useState('')
  const [sortKey, setSortKey] = useState<SortKey>('date')
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc')
  const [page, setPage] = useState(1)

  const states = ['all', ...Array.from(new Set(markets.map((m) => m.state)))]

  const filtered: PriceRecord[] = useMemo(() => {
    let rows = getAllPriceRecords()
    if (cropId !== 'all') rows = rows.filter((r) => r.cropId === cropId)
    if (marketId !== 'all') rows = rows.filter((r) => r.marketId === marketId)
    if (stateFilter !== 'all') rows = rows.filter((r) => markets.find((m) => m.id === r.marketId)?.state === stateFilter)
    if (dateFrom) rows = rows.filter((r) => r.date >= dateFrom)
    if (dateTo) rows = rows.filter((r) => r.date <= dateTo)
    if (search.trim()) {
      const q = search.trim().toLowerCase()
      rows = rows.filter((r) => {
        const cropName = crops.find((c) => c.id === r.cropId)?.name.toLowerCase() ?? ''
        const marketName = markets.find((m) => m.id === r.marketId)?.name.toLowerCase() ?? ''
        return cropName.includes(q) || marketName.includes(q)
      })
    }
    rows = [...rows].sort((a, b) => {
      const dir = sortDir === 'asc' ? 1 : -1
      if (sortKey === 'date') return a.date < b.date ? -1 * dir : a.date > b.date ? 1 * dir : 0
      return (a[sortKey] - b[sortKey]) * dir
    })
    return rows
  }, [cropId, marketId, stateFilter, dateFrom, dateTo, search, sortKey, sortDir])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const pageRows = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const chartData = useMemo(() => {
    if (cropId === 'all' || marketId === 'all') return []
    return getPriceSeries(cropId, marketId).slice(-60).map((r) => ({ label: formatDate(r.date).slice(0, 6), price: r.price }))
  }, [cropId, marketId])

  function toggleSort(key: SortKey) {
    if (sortKey === key) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))
    else {
      setSortKey(key)
      setSortDir('desc')
    }
    setPage(1)
  }

  function resetPage<T>(setter: (v: T) => void) {
    return (v: T) => {
      setter(v)
      setPage(1)
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-display text-xl font-semibold text-ink-900">Market Prices</h1>
        <p className="text-sm text-ink-500 mt-0.5">Browse and filter historical price records across crops and markets.</p>
      </div>

      <Card className="flex flex-col gap-4">
        <div className="flex flex-wrap items-end gap-3">
          <label className="relative flex-1 min-w-[200px]">
            <span className="text-xs font-medium text-ink-500 block mb-1">Search</span>
            <Search size={15} className="absolute left-3 top-[38px] text-ink-400" />
            <input
              value={search}
              onChange={(e) => resetPage(setSearch)(e.target.value)}
              placeholder="Search crop or market…"
              className="w-full bg-panel border border-transparent focus:border-forest-500 focus:bg-white rounded-md pl-9 pr-3 py-2 text-sm outline-none"
            />
          </label>
          <Select label="Crop" value={cropId} onChange={resetPage(onCropChange)} options={[{ value: 'all', label: 'All crops' }, ...crops.map((c) => ({ value: c.id, label: c.name }))]} />
          <Select label="Market" value={marketId} onChange={resetPage(onMarketChange)} options={[{ value: 'all', label: 'All markets' }, ...markets.map((m) => ({ value: m.id, label: m.name }))]} />
          <Select label="State" value={stateFilter} onChange={resetPage(setStateFilter)} options={states.map((s) => ({ value: s, label: s === 'all' ? 'All states' : s }))} />
          <label className="flex flex-col gap-1">
            <span className="text-xs font-medium text-ink-500">From</span>
            <input type="date" value={dateFrom} onChange={(e) => resetPage(setDateFrom)(e.target.value)} className="border border-line rounded-md px-2.5 py-2 text-sm" />
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-xs font-medium text-ink-500">To</span>
            <input type="date" value={dateTo} onChange={(e) => resetPage(setDateTo)(e.target.value)} className="border border-line rounded-md px-2.5 py-2 text-sm" />
          </label>
        </div>
      </Card>

      {chartData.length > 0 && (
        <Card>
          <h3 className="font-display font-semibold text-ink-900 mb-3">Price movement</h3>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 5, right: 12, left: -12, bottom: 0 }}>
                <CartesianGrid stroke="#E3E6E1" vertical={false} />
                <XAxis dataKey="label" tick={{ fontSize: 10, fill: '#7C877F' }} axisLine={{ stroke: '#E3E6E1' }} tickLine={false} minTickGap={30} />
                <YAxis tick={{ fontSize: 11, fill: '#7C877F' }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${Math.round(v / 100) / 10}k`} width={44} />
                <Tooltip formatter={(value: number) => [`₹${Number(value).toLocaleString('en-IN')}`, 'Price']} contentStyle={{ borderRadius: 8, borderColor: '#E3E6E1', fontSize: 12 }} />
                <Line type="monotone" dataKey="price" stroke="#0F3D2E" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
      )}

      <Card padded={false}>
        {pageRows.length === 0 ? (
          <EmptyState title="No price records found" description="Try widening your filters or clearing the date range." />
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-sm min-w-[680px]">
                <thead>
                  <tr className="text-left text-xs text-ink-400 uppercase tracking-wide border-y border-line">
                    <th className="font-medium py-2.5 px-5">
                      <button onClick={() => toggleSort('date')} className="flex items-center gap-1 hover:text-ink-700">Date <ArrowUpDown size={11} /></button>
                    </th>
                    <th className="font-medium py-2.5 px-3">Crop</th>
                    <th className="font-medium py-2.5 px-3">Market</th>
                    <th className="font-medium py-2.5 px-3">
                      <button onClick={() => toggleSort('price')} className="flex items-center gap-1 hover:text-ink-700">Price <ArrowUpDown size={11} /></button>
                    </th>
                    <th className="font-medium py-2.5 px-3">
                      <button onClick={() => toggleSort('arrivalTonnes')} className="flex items-center gap-1 hover:text-ink-700">Arrival <ArrowUpDown size={11} /></button>
                    </th>
                    <th className="font-medium py-2.5 px-5">
                      <button onClick={() => toggleSort('changePct')} className="flex items-center gap-1 hover:text-ink-700">Change <ArrowUpDown size={11} /></button>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {pageRows.map((r, i) => (
                    <tr key={`${r.cropId}-${r.marketId}-${r.date}-${i}`} className="border-b border-line last:border-0">
                      <td className="py-3 px-5 text-ink-700">{formatDate(r.date)}</td>
                      <td className="py-3 px-3 font-medium text-ink-900">{crops.find((c) => c.id === r.cropId)?.name}</td>
                      <td className="py-3 px-3 text-ink-700">{markets.find((m) => m.id === r.marketId)?.name}</td>
                      <td className="py-3 px-3 num text-ink-700">₹{r.price.toLocaleString('en-IN')}</td>
                      <td className="py-3 px-3 num text-ink-500">{r.arrivalTonnes} t</td>
                      <td className={`py-3 px-5 num font-medium ${r.changePct >= 0 ? 'text-positive' : 'text-negative'}`}>
                        <span className="inline-flex items-center gap-0.5">
                          {r.changePct >= 0 ? <ArrowUp size={11} /> : <ArrowDown size={11} />}
                          {Math.abs(r.changePct)}%
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex items-center justify-between px-5 py-3 border-t border-line text-xs text-ink-500">
              <span>Page {page} of {totalPages} · {filtered.length} records</span>
              <div className="flex gap-1">
                <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1} className="p-1.5 rounded-md border border-line disabled:opacity-40 hover:border-forest-500">
                  <ChevronLeft size={14} />
                </button>
                <button onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page === totalPages} className="p-1.5 rounded-md border border-line disabled:opacity-40 hover:border-forest-500">
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>
          </>
        )}
      </Card>
    </div>
  )
}
