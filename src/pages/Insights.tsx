import { TrendingUp, AlertCircle, Radio, FlaskConical } from 'lucide-react'
import Card from '../components/common/Card'
import Badge from '../components/common/Badge'
import { crops, markets } from '../data/mockMarkets'
import { getInsights } from '../data/mockInsights'

interface Props {
  cropId: string
  marketId: string
}

export default function Insights({ cropId, marketId }: Props) {
  const crop = crops.find((c) => c.id === cropId)!
  const market = markets.find((m) => m.id === marketId)!
  const insights = getInsights(crop.name, market.name, market.state)

  const summary = insights.find((i) => i.kind === 'summary')!
  const signals = insights.filter((i) => i.kind === 'signal')
  const alerts = insights.filter((i) => i.kind === 'alert')

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="font-display text-xl font-semibold text-ink-900">Insights</h1>
          <p className="text-sm text-ink-500 mt-0.5">Market intelligence for {crop.name} in {market.name}, {market.state}.</p>
        </div>
        <Badge tone="warning" className="gap-1.5">
          <FlaskConical size={12} /> Simulated / demo insights
        </Badge>
      </div>

      <Card className="bg-forest-50/70 border-forest-100">
        <div className="flex items-center gap-2 mb-1.5">
          <TrendingUp size={16} className="text-forest-700" />
          <h3 className="font-display font-semibold text-ink-900">Market Summary</h3>
        </div>
        <p className="text-sm text-ink-700 leading-relaxed">{summary.body}</p>
        <p className="text-xs text-ink-400 mt-2">{summary.timestamp}</p>
      </Card>

      <div>
        <div className="flex items-center gap-2 mb-3">
          <Radio size={15} className="text-forest-600" />
          <h2 className="font-display font-semibold text-ink-900">Key Signals</h2>
        </div>
        <div className="grid sm:grid-cols-2 gap-3">
          {signals.map((s) => (
            <Card key={s.id} className="flex flex-col gap-1.5">
              <p className="text-sm font-semibold text-ink-900">{s.title}</p>
              <p className="text-xs text-ink-500 leading-relaxed">{s.body}</p>
              <p className="text-[11px] text-ink-400 mt-1">{s.timestamp}</p>
            </Card>
          ))}
        </div>
      </div>

      <div>
        <div className="flex items-center gap-2 mb-3">
          <AlertCircle size={15} className="text-warning" />
          <h2 className="font-display font-semibold text-ink-900">Market Alerts</h2>
        </div>
        <div className="flex flex-col gap-2.5">
          {alerts.map((a) => (
            <Card key={a.id} className="flex items-start gap-3 !p-4">
              <span className="w-7 h-7 rounded-full bg-[#FBF1DE] text-warning flex items-center justify-center shrink-0">
                <AlertCircle size={14} />
              </span>
              <div className="flex-1">
                <p className="text-sm font-medium text-ink-900">{a.title}</p>
                <p className="text-xs text-ink-500 mt-0.5">{a.body}</p>
              </div>
              <span className="text-[11px] text-ink-400 whitespace-nowrap">{a.timestamp}</span>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
