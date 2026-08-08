import { useState } from 'react'
import { FlaskConical, X } from 'lucide-react'

export default function DemoModeBadge() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-1.5 rounded-full border border-grain-400/50 bg-grain-50 text-grain-600 px-2.5 py-1 text-xs font-semibold hover:bg-grain-100 transition-colors"
      >
        <FlaskConical size={12} />
        DEMO MODE
      </button>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink-900/40 px-4" onClick={() => setOpen(false)}>
          <div className="bg-white rounded-card border border-line max-w-sm w-full p-5 shadow-lg" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between gap-3 mb-2">
              <div className="w-8 h-8 rounded-full bg-grain-50 text-grain-600 flex items-center justify-center shrink-0">
                <FlaskConical size={15} />
              </div>
              <button onClick={() => setOpen(false)} className="text-ink-400 hover:text-ink-900">
                <X size={16} />
              </button>
            </div>
            <p className="text-sm font-semibold text-ink-900 mb-1.5">This is a demo prototype</p>
            <p className="text-sm text-ink-500 leading-relaxed">
              This prototype uses simulated data for demonstration. Production version will connect to verified agricultural and market data sources.
            </p>
          </div>
        </div>
      )}
    </>
  )
}
