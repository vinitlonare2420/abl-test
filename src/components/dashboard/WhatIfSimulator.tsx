import { useMemo, useState } from 'react'
import { ArrowUp, ArrowDown, Minus, SlidersHorizontal } from 'lucide-react'
import Card from '../common/Card'
import { computeScenario } from '../../data/mockForecast'
import type { ScenarioInputs } from '../../types/forecast'

const RAINFALL_OPTIONS: ScenarioInputs['rainfall'][] = ['Below Normal', 'Normal', 'Above Normal']

function Slider({ label, value, onChange }: { label: string; value: number; onChange: (v: number) => void }) {
  return (
    <div>
      <div className="flex items-center justify-between text-xs font-medium text-ink-500 mb-1.5">
        <span>{label}</span>
        <span className="num text-ink-900 font-semibold">{value > 0 ? `+${value}` : value}%</span>
      </div>
      <input
        type="range"
        min={-20}
        max={20}
        step={1}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-forest-600"
        aria-label={label}
      />
      <div className="flex justify-between text-[10px] text-ink-400 mt-0.5">
        <span>-20%</span>
        <span>+20%</span>
      </div>
    </div>
  )
}

export default function WhatIfSimulator({ cropId, marketId }: { cropId: string; marketId: string }) {
  const [inputs, setInputs] = useState<ScenarioInputs>({
    supplyChangePct: 0,
    demandChangePct: 0,
    exportChangePct: 0,
    rainfall: 'Normal',
  })

  const result = useMemo(() => computeScenario(cropId, marketId, inputs), [cropId, marketId, inputs])
  const TrendIcon = result.trend === 'up' ? ArrowUp : result.trend === 'down' ? ArrowDown : Minus
  const trendColor = result.trend === 'up' ? 'text-positive' : result.trend === 'down' ? 'text-negative' : 'text-ink-500'

  return (
    <Card>
      <div className="flex items-center gap-2 mb-1">
        <SlidersHorizontal size={16} className="text-forest-600" />
        <h3 className="font-display font-semibold text-ink-900">What happens if market conditions change?</h3>
      </div>
      <p className="text-xs text-ink-400 mb-5">Adjust the sliders to see how the forecast might shift</p>

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="flex flex-col gap-5">
          <Slider label="Supply Change" value={inputs.supplyChangePct} onChange={(v) => setInputs((s) => ({ ...s, supplyChangePct: v }))} />
          <Slider label="Demand Change" value={inputs.demandChangePct} onChange={(v) => setInputs((s) => ({ ...s, demandChangePct: v }))} />
          <Slider label="Export Change" value={inputs.exportChangePct} onChange={(v) => setInputs((s) => ({ ...s, exportChangePct: v }))} />

          <div>
            <p className="text-xs font-medium text-ink-500 mb-1.5">Rainfall</p>
            <div className="flex gap-2">
              {RAINFALL_OPTIONS.map((opt) => (
                <button
                  key={opt}
                  onClick={() => setInputs((s) => ({ ...s, rainfall: opt }))}
                  className={`flex-1 rounded-md border px-2.5 py-2 text-xs font-medium transition-colors ${
                    inputs.rainfall === opt ? 'bg-forest-700 text-white border-forest-700' : 'bg-white text-ink-600 border-line hover:border-forest-500'
                  }`}
                  aria-pressed={inputs.rainfall === opt}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-panel rounded-card p-5 flex flex-col gap-4 justify-center">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-ink-500">Current forecast</p>
              <p className="num text-xl font-semibold text-ink-900 mt-0.5">₹{result.currentForecast.toLocaleString('en-IN')}</p>
            </div>
            <div className="text-right">
              <p className="text-xs font-medium text-ink-500">Scenario forecast</p>
              <p className="num text-xl font-semibold text-forest-700 mt-0.5">₹{result.scenarioForecast.toLocaleString('en-IN')}</p>
            </div>
          </div>

          <div className="h-px bg-line" />

          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-ink-500">Estimated impact</p>
              <p className={`num text-lg font-semibold mt-0.5 ${trendColor}`}>
                {result.impactPct > 0 ? '+' : ''}{result.impactPct}%
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs font-medium text-ink-500">Trend</p>
              <p className={`flex items-center justify-end gap-1 text-sm font-semibold mt-0.5 ${trendColor}`}>
                <TrendIcon size={15} />
                {result.trend === 'up' ? 'Price likely to increase' : result.trend === 'down' ? 'Price likely to decrease' : 'Little expected change'}
              </p>
            </div>
          </div>

          <p className="text-[11px] text-ink-400 leading-relaxed pt-1 border-t border-line">
            Scenario simulation — not a guaranteed prediction.
          </p>
        </div>
      </div>
    </Card>
  )
}
