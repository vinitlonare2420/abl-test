import { LayoutDashboard, LineChart, TrendingUp, GitCompareArrows, SlidersHorizontal, Newspaper, Settings as SettingsIcon, Sprout, X } from 'lucide-react'
import type { Page } from '../../App'

const NAV: { id: Page; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'prices', label: 'Market Prices', icon: LineChart },
  { id: 'forecast', label: 'Forecast', icon: TrendingUp },
  { id: 'comparison', label: 'Market Comparison', icon: GitCompareArrows },
  { id: 'simulator', label: 'What-if Simulator', icon: SlidersHorizontal },
  { id: 'insights', label: 'Insights', icon: Newspaper },
  { id: 'settings', label: 'Settings', icon: SettingsIcon },
]

// Bottom tab bar (mobile) — a compact, always-visible subset.
const TAB_NAV = NAV.slice(0, 5)

export function BottomTabBar({ page, onNavigate }: { page: Page; onNavigate: (p: Page) => void }) {
  return (
    <nav
      className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t border-line grid grid-cols-5 pb-[env(safe-area-inset-bottom)]"
      aria-label="Bottom navigation"
    >
      {TAB_NAV.map((item) => {
        const Icon = item.icon
        const active = page === item.id
        return (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            aria-current={active ? 'page' : undefined}
            className={`flex flex-col items-center justify-center gap-0.5 py-2 text-[10px] font-medium ${active ? 'text-forest-700' : 'text-ink-400'}`}
          >
            <Icon size={18} />
            {item.label === 'Market Comparison' ? 'Compare' : item.label === 'What-if Simulator' ? 'Simulate' : item.label}
          </button>
        )
      })}
    </nav>
  )
}

export default function MobileNavDrawer({ open, page, onNavigate, onClose }: { open: boolean; page: Page; onNavigate: (p: Page) => void; onClose: () => void }) {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-40 lg:hidden">
      <div className="absolute inset-0 bg-ink-900/40" onClick={onClose} />
      <div className="absolute left-0 top-0 bottom-0 w-72 bg-white shadow-lg flex flex-col">
        <div className="h-16 flex items-center justify-between px-4 border-b border-line">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md bg-forest-700 flex items-center justify-center">
              <Sprout size={16} className="text-white" />
            </div>
            <span className="font-display font-semibold text-[15px] text-ink-900">AgriPulse</span>
          </div>
          <button onClick={onClose} aria-label="Close menu" className="text-ink-500">
            <X size={20} />
          </button>
        </div>
        <nav className="flex-1 px-3 py-4 flex flex-col gap-0.5" aria-label="Mobile navigation">
          {NAV.map((item) => {
            const Icon = item.icon
            const active = page === item.id
            return (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id)
                  onClose()
                }}
                className={`flex items-center gap-2.5 rounded-md px-3 py-2.5 text-sm font-medium text-left ${
                  active ? 'bg-forest-50 text-forest-700' : 'text-ink-600 hover:bg-panel'
                }`}
              >
                <Icon size={16} className={active ? 'text-forest-600' : 'text-ink-400'} />
                {item.label}
              </button>
            )
          })}
        </nav>
      </div>
    </div>
  )
}
