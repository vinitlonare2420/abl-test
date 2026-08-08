import { useState } from 'react'
import Sidebar from './components/layout/Sidebar'
import Header from './components/layout/Header'
import MarketTicker from './components/layout/MarketTicker'
import MobileNavDrawer, { BottomTabBar } from './components/layout/MobileNav'
import Dashboard from './pages/Dashboard'
import Forecast from './pages/Forecast'
import MarketPrices from './pages/MarketPrices'
import MarketComparisonPage from './pages/MarketComparisonPage'
import SimulatorPage from './pages/SimulatorPage'
import Insights from './pages/Insights'
import Settings from './pages/Settings'
import { defaultCropId, defaultMarketId } from './data/mockMarkets'

export type Page = 'dashboard' | 'prices' | 'forecast' | 'comparison' | 'simulator' | 'insights' | 'settings'

export default function App() {
  const [page, setPage] = useState<Page>('dashboard')
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const [cropId, setCropId] = useState(defaultCropId)
  const [marketId, setMarketId] = useState(defaultMarketId)

  function navigate(p: Page) {
    setPage(p)
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }

  const selection = { cropId, marketId, onCropChange: setCropId, onMarketChange: setMarketId }

  return (
    <div className="min-h-screen flex bg-white">
      <Sidebar page={page} onNavigate={navigate} />
      <MobileNavDrawer open={mobileNavOpen} page={page} onNavigate={navigate} onClose={() => setMobileNavOpen(false)} />

      <div className="flex-1 min-w-0 flex flex-col">
        <Header onNavigate={navigate} onOpenMobileNav={() => setMobileNavOpen(true)} />
        <MarketTicker />

        <main className="flex-1 px-4 py-5 lg:px-8 lg:py-7 pb-20 lg:pb-7 max-w-[1400px] w-full mx-auto">
          {page === 'dashboard' && <Dashboard {...selection} />}
          {page === 'prices' && <MarketPrices {...selection} />}
          {page === 'forecast' && <Forecast {...selection} />}
          {page === 'comparison' && <MarketComparisonPage {...selection} />}
          {page === 'simulator' && <SimulatorPage {...selection} />}
          {page === 'insights' && <Insights {...selection} />}
          {page === 'settings' && <Settings {...selection} />}
        </main>
      </div>

      <BottomTabBar page={page} onNavigate={navigate} />
    </div>
  )
}
