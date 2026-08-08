import { useState } from 'react'
import { Check } from 'lucide-react'
import Card from '../components/common/Card'
import Select from '../components/common/Select'
import Button from '../components/common/Button'
import { crops, markets } from '../data/mockMarkets'

interface Props {
  cropId: string
  marketId: string
  onCropChange: (id: string) => void
  onMarketChange: (id: string) => void
}

function Toggle({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`relative w-10 h-6 rounded-full transition-colors ${checked ? 'bg-forest-600' : 'bg-line'}`}
    >
      <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${checked ? 'translate-x-4' : ''}`} />
    </button>
  )
}

export default function Settings({ cropId, marketId, onCropChange, onMarketChange }: Props) {
  const [name, setName] = useState('Ramesh Patil')
  const [phone, setPhone] = useState('+91 98xxxxxx21')
  const [language, setLanguage] = useState('english')
  const [priceAlerts, setPriceAlerts] = useState(true)
  const [forecastAlerts, setForecastAlerts] = useState(true)
  const [weeklyDigest, setWeeklyDigest] = useState(false)
  const [saved, setSaved] = useState(false)

  function handleSave() {
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  return (
    <div className="flex flex-col gap-6 max-w-2xl">
      <div>
        <h1 className="font-display text-xl font-semibold text-ink-900">Settings</h1>
        <p className="text-sm text-ink-500 mt-0.5">Manage your profile, preferences, and alerts.</p>
      </div>

      <Card>
        <h3 className="font-display font-semibold text-ink-900 mb-4">Profile</h3>
        <div className="grid sm:grid-cols-2 gap-4">
          <label className="flex flex-col gap-1">
            <span className="text-xs font-medium text-ink-500">Full name</span>
            <input value={name} onChange={(e) => setName(e.target.value)} className="border border-line rounded-md px-3 py-2 text-sm focus:border-forest-500 outline-none" />
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-xs font-medium text-ink-500">Phone number</span>
            <input value={phone} onChange={(e) => setPhone(e.target.value)} className="border border-line rounded-md px-3 py-2 text-sm focus:border-forest-500 outline-none" />
          </label>
        </div>
      </Card>

      <Card>
        <h3 className="font-display font-semibold text-ink-900 mb-4">Preferences</h3>
        <div className="grid sm:grid-cols-2 gap-4">
          <Select label="Preferred crop" value={cropId} onChange={onCropChange} options={crops.map((c) => ({ value: c.id, label: c.name }))} />
          <Select label="Preferred market" value={marketId} onChange={onMarketChange} options={markets.map((m) => ({ value: m.id, label: m.name }))} />
          <Select
            label="Language"
            value={language}
            onChange={setLanguage}
            options={[
              { value: 'english', label: 'English' },
              { value: 'marathi', label: 'मराठी' },
              { value: 'hindi', label: 'हिन्दी' },
            ]}
          />
        </div>
      </Card>

      <Card>
        <h3 className="font-display font-semibold text-ink-900 mb-4">Notifications</h3>
        <div className="flex flex-col divide-y divide-line">
          <div className="flex items-center justify-between py-3">
            <div>
              <p className="text-sm font-medium text-ink-900">Price alerts</p>
              <p className="text-xs text-ink-500 mt-0.5">Get notified when prices move sharply in your preferred market.</p>
            </div>
            <Toggle checked={priceAlerts} onChange={setPriceAlerts} />
          </div>
          <div className="flex items-center justify-between py-3">
            <div>
              <p className="text-sm font-medium text-ink-900">Forecast alerts</p>
              <p className="text-xs text-ink-500 mt-0.5">Get notified when the sell/wait recommendation changes.</p>
            </div>
            <Toggle checked={forecastAlerts} onChange={setForecastAlerts} />
          </div>
          <div className="flex items-center justify-between py-3">
            <div>
              <p className="text-sm font-medium text-ink-900">Weekly digest</p>
              <p className="text-xs text-ink-500 mt-0.5">A weekly summary of market insights for your crops.</p>
            </div>
            <Toggle checked={weeklyDigest} onChange={setWeeklyDigest} />
          </div>
        </div>
      </Card>

      <div className="flex items-center gap-3">
        <Button variant="primary" onClick={handleSave}>Save changes</Button>
        {saved && (
          <span className="flex items-center gap-1 text-sm text-positive font-medium">
            <Check size={15} /> Saved
          </span>
        )}
      </div>
    </div>
  )
}
