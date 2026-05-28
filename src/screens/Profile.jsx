import { useNavigate } from 'react-router-dom'
import AppShell from '../components/layout/AppShell'
import TopBar from '../components/layout/TopBar'
import Avatar from '../components/ui/Avatar'
import VerifiedBadge from '../components/ui/VerifiedBadge'
import { useApp } from '../context/AppContext'

const SETTINGS = [
  { icon: '🔔', label: 'Notifications', sublabel: 'Order updates, promotions' },
  { icon: '🌍', label: 'Language', sublabel: 'English' },
  { icon: '🔒', label: 'Privacy & Security', sublabel: 'Manage your data' },
  { icon: '💬', label: 'Help & Support', sublabel: 'FAQs, contact us' },
  { icon: '⭐', label: 'Rate TradeBridge', sublabel: 'Tell us what you think' },
]

export default function Profile() {
  const navigate = useNavigate()
  const { currentUser, switchRole } = useApp()

  return (
    <AppShell>
      <TopBar title="Profile" />

      <div className="px-4 py-4 space-y-4">
        {/* User card */}
        <div className="bg-white rounded-3xl shadow-card border border-sand-100 p-5">
          <div className="flex items-center gap-4">
            <Avatar name={currentUser.name} size="xl" />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <h2 className="font-display font-bold text-xl text-ink truncate">{currentUser.name}</h2>
                {currentUser.verified && <VerifiedBadge size="icon" />}
              </div>
              <p className="text-sm text-ink-muted mt-0.5">{currentUser.phone}</p>
              <p className="text-xs text-ink-muted">
                {currentUser.city}, {currentUser.country === 'GH' ? '🇬🇭 Ghana' : '🇹🇿 Tanzania'}
              </p>
            </div>
          </div>

          {currentUser.isSeller && (
            <div className="mt-4 pt-4 border-t border-sand-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-ink">{currentUser.shopName}</p>
                  <p className="text-xs text-ink-muted">Your seller shop</p>
                </div>
                <button
                  onClick={() => navigate('/sell')}
                  className="text-xs text-terra-500 font-semibold hover:underline"
                >
                  View Dashboard →
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Role toggle */}
        <div className="bg-white rounded-2xl shadow-card border border-sand-100 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-ink text-sm">
                {currentUser.isSeller ? 'Seller Mode Active' : 'Buyer Mode Active'}
              </p>
              <p className="text-xs text-ink-muted mt-0.5">
                {currentUser.isSeller ? 'Switch to shop as a buyer' : 'Switch to list and sell products'}
              </p>
            </div>
            <button
              onClick={() => {
                if (!currentUser.isSeller) navigate('/onboarding')
                else switchRole(false)
              }}
              className={`relative h-7 w-12 rounded-full transition-colors duration-200 ${currentUser.isSeller ? 'bg-terra-500' : 'bg-sand-300'}`}
            >
              <span
                className={`absolute top-0.5 h-6 w-6 rounded-full bg-white shadow transition-transform duration-200 ${currentUser.isSeller ? 'translate-x-5' : 'translate-x-0.5'}`}
              />
            </button>
          </div>
        </div>

        {/* Shortcuts */}
        <div className="bg-white rounded-2xl shadow-card border border-sand-100 overflow-hidden">
          <div className="grid grid-cols-2 divide-x divide-sand-100">
            <button
              onClick={() => navigate('/orders')}
              className="flex flex-col items-center py-5 hover:bg-sand-50 active:bg-sand-100 transition-colors"
            >
              <span className="text-2xl mb-1">📦</span>
              <span className="text-sm font-medium text-ink">My Orders</span>
            </button>
            <button
              onClick={() => navigate('/sell')}
              className="flex flex-col items-center py-5 hover:bg-sand-50 active:bg-sand-100 transition-colors"
            >
              <span className="text-2xl mb-1">🏪</span>
              <span className="text-sm font-medium text-ink">My Shop</span>
            </button>
          </div>
        </div>

        {/* Settings list */}
        <div className="bg-white rounded-2xl shadow-card border border-sand-100 overflow-hidden divide-y divide-sand-100">
          {SETTINGS.map((setting, i) => (
            <button
              key={i}
              className="w-full flex items-center gap-3 px-4 py-3.5 hover:bg-sand-50 active:bg-sand-100 transition-colors text-left"
            >
              <span className="text-xl flex-shrink-0 w-8">{setting.icon}</span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-ink">{setting.label}</p>
                <p className="text-xs text-ink-muted">{setting.sublabel}</p>
              </div>
              <svg viewBox="0 0 16 16" fill="none" className="h-4 w-4 text-ink-light flex-shrink-0">
                <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          ))}
        </div>

        {/* Version + about */}
        <div className="text-center py-2">
          <p className="text-xs text-ink-light">TradeBridge v0.1.0 · 🌍 Africa First</p>
          <p className="text-[10px] text-ink-light mt-0.5">Built for 🇬🇭 Ghana · 🇹🇿 Tanzania</p>
        </div>
      </div>
    </AppShell>
  )
}
