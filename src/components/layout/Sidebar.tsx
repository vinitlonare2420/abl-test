import { LayoutDashboard, LineChart, TrendingUp, GitCompareArrows, SlidersHorizontal, Newspaper, Settings as SettingsIcon, Sprout } from 'lucide-react'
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

export default function Sidebar({ page, onNavigate }: { page: Page; onNavigate: (p: Page) => void }) {
  return (
    <aside className="hidden lg:flex flex-col w-[248px] shrink-0 border-r border-line bg-white h-screen sticky top-0">
      <div className="h-16 flex items-center gap-2 px-5 border-b border-line">
        <div className="w-7 h-7 rounded-md bg-forest-700 flex items-center justify-center">
          <Sprout size={16} className="text-white" />
        </div>
        <span className="font-display font-semibold text-[15px] tracking-tight text-ink-900">AgriPulse</span>
      </div>
      <nav className="flex-1 px-3 py-4 flex flex-col gap-0.5" aria-label="Main navigation">
        {NAV.map((item) => {
          const Icon = item.icon
          const active = page === item.id
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              aria-current={active ? 'page' : undefined}
              className={`group flex items-center gap-2.5 rounded-md px-3 py-2 text-sm font-medium transition-colors text-left ${
                active ? 'bg-forest-50 text-forest-700' : 'text-ink-500 hover:bg-panel hover:text-ink-900'
              }`}
            >
              <Icon size={16} className={active ? 'text-forest-600' : 'text-ink-400 group-hover:text-ink-600'} />
              {item.label}
            </button>
          )
        })}
      </nav>
      <div className="px-5 py-4 border-t border-line">
        <p className="text-xs text-ink-400 leading-relaxed">"Know the market.<br />Time your sale."</p>
      </div>
    </aside>
  )
}
