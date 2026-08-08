import { useEffect, useRef, useState } from 'react'
import { Search, Bell, Globe, ChevronDown, Sprout, Clock, Menu, User, LogOut, HelpCircle } from 'lucide-react'
import DemoModeBadge from '../common/DemoModeBadge'
import type { Page } from '../../App'

const LANGUAGES = ['English', 'मराठी', 'हिन्दी']

const NOTIFICATIONS = [
  { id: 1, title: 'Nagpur tomato price up 6.2%', time: '1h ago' },
  { id: 2, title: 'Forecast updated for Soybean · Amravati', time: '3h ago' },
  { id: 3, title: 'Price alert triggered: Onion · Nashik', time: '1d ago' },
]

export default function Header({ onNavigate, onOpenMobileNav }: { onNavigate: (p: Page) => void; onOpenMobileNav: () => void }) {
  const [langOpen, setLangOpen] = useState(false)
  const [lang, setLang] = useState(LANGUAGES[0])
  const [notifOpen, setNotifOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setLangOpen(false)
        setNotifOpen(false)
        setProfileOpen(false)
      }
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-line">
      <div className="h-16 flex items-center gap-3 px-4 lg:px-6">
        <button className="lg:hidden text-ink-700" onClick={onOpenMobileNav} aria-label="Open menu">
          <Menu size={20} />
        </button>

        <div className="lg:hidden flex items-center gap-1.5">
          <div className="w-6 h-6 rounded-md bg-forest-700 flex items-center justify-center">
            <Sprout size={13} className="text-white" />
          </div>
          <span className="font-display font-semibold text-sm text-ink-900">AgriPulse</span>
        </div>

        <div className="hidden md:flex items-center gap-2 flex-1 max-w-md ml-1">
          <label className="relative w-full">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" />
            <input
              type="search"
              placeholder="Search crops, markets, mandis…"
              aria-label="Search crops, markets, mandis"
              className="w-full bg-panel border border-transparent focus:border-forest-500 focus:bg-white rounded-md pl-9 pr-3 py-2 text-sm placeholder:text-ink-400 outline-none"
            />
          </label>
        </div>

        <div className="hidden md:flex items-center gap-1.5 text-xs text-ink-500 ml-auto mr-2 px-2.5 py-1.5 rounded-full bg-panel">
          <Clock size={12} />
          Data updated 2 hours ago
        </div>

        <div className="flex items-center gap-1 md:gap-2 ml-auto md:ml-0" ref={ref}>
          <div className="relative">
            <button
              onClick={() => setLangOpen((v) => !v)}
              className="hidden sm:flex items-center gap-1 text-ink-500 hover:text-ink-900 rounded-md px-2 py-2 text-sm"
              aria-haspopup="listbox"
              aria-expanded={langOpen}
            >
              <Globe size={16} />
              <span className="text-xs font-medium">{lang}</span>
              <ChevronDown size={13} />
            </button>
            {langOpen && (
              <div className="absolute right-0 mt-1 w-32 bg-white border border-line rounded-md shadow-card py-1 z-40">
                {LANGUAGES.map((l) => (
                  <button
                    key={l}
                    onClick={() => {
                      setLang(l)
                      setLangOpen(false)
                    }}
                    className={`w-full text-left px-3 py-1.5 text-sm hover:bg-panel ${l === lang ? 'text-forest-700 font-medium' : 'text-ink-700'}`}
                  >
                    {l}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="relative">
            <button
              onClick={() => setNotifOpen((v) => !v)}
              className="relative text-ink-500 hover:text-ink-900 rounded-md p-2"
              aria-haspopup="true"
              aria-expanded={notifOpen}
              aria-label="Notifications"
            >
              <Bell size={17} />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-negative" />
            </button>
            {notifOpen && (
              <div className="absolute right-0 mt-1 w-72 bg-white border border-line rounded-md shadow-card py-1.5 z-40">
                <p className="px-3 py-1.5 text-xs font-semibold text-ink-400 uppercase tracking-wide">Notifications</p>
                {NOTIFICATIONS.map((n) => (
                  <div key={n.id} className="px-3 py-2 hover:bg-panel">
                    <p className="text-sm text-ink-900">{n.title}</p>
                    <p className="text-xs text-ink-400 mt-0.5">{n.time}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="relative">
            <button
              onClick={() => setProfileOpen((v) => !v)}
              className="flex items-center gap-1.5 rounded-md pl-1 pr-1.5 py-1 hover:bg-panel"
              aria-haspopup="true"
              aria-expanded={profileOpen}
            >
              <span className="w-7 h-7 rounded-full bg-forest-100 text-forest-700 flex items-center justify-center text-xs font-semibold">
                RP
              </span>
              <ChevronDown size={13} className="text-ink-400 hidden sm:block" />
            </button>
            {profileOpen && (
              <div className="absolute right-0 mt-1 w-48 bg-white border border-line rounded-md shadow-card py-1 z-40">
                <p className="px-3 py-2 text-sm text-ink-900 font-medium border-b border-line">Ramesh Patil</p>
                <button onClick={() => onNavigate('settings')} className="w-full flex items-center gap-2 text-left px-3 py-2 text-sm text-ink-700 hover:bg-panel">
                  <User size={14} /> Profile settings
                </button>
                <button className="w-full flex items-center gap-2 text-left px-3 py-2 text-sm text-ink-700 hover:bg-panel">
                  <HelpCircle size={14} /> Help & support
                </button>
                <button className="w-full flex items-center gap-2 text-left px-3 py-2 text-sm text-ink-700 hover:bg-panel border-t border-line">
                  <LogOut size={14} /> Sign out
                </button>
              </div>
            )}
          </div>

          <div className="hidden sm:block ml-1">
            <DemoModeBadge />
          </div>
        </div>
      </div>
      <div className="md:hidden flex items-center gap-1.5 text-xs text-ink-500 px-4 pb-2">
        <Clock size={12} />
        Data updated 2 hours ago
      </div>
    </header>
  )
}
