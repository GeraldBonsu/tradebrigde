import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AppShell from '../components/layout/AppShell'
import Button from '../components/ui/Button'
import EscrowBadge from '../components/ui/EscrowBadge'
import { useApp } from '../context/AppContext'

const HOW_IT_WORKS = [
  {
    step: '01',
    icon: '🔗',
    title: 'Create a payment link',
    desc: 'Set the amount and what it\'s for. Get a shareable link in seconds.',
  },
  {
    step: '02',
    icon: '💸',
    title: 'Buyer pays securely',
    desc: 'They pay via mobile money. Funds are held in escrow — not with you.',
  },
  {
    step: '03',
    icon: '✅',
    title: 'Deliver, get paid',
    desc: 'Deliver your goods. Buyer confirms receipt. Funds released to you.',
  },
]

const TRUST_STATS = [
  { label: 'Escrow fee', value: '5%' },
  { label: 'Auto-release', value: '72h' },
  { label: 'Markets', value: '🇬🇭 🇹🇿' },
]

export default function Landing() {
  const navigate = useNavigate()
  const { currentUser } = useApp()
  const [linkInput, setLinkInput] = useState('')
  const [showInput, setShowInput] = useState(false)

  useEffect(() => {
    if (currentUser.isSeller) navigate('/seller', { replace: true })
  }, [currentUser.isSeller])

  function handlePayLink() {
    const trimmed = linkInput.trim()
    // Extract link ID from input (mock: accept "lnk-001" or full URL ending in lnk-xxx)
    const match = trimmed.match(/(lnk-[\w]+)/)
    if (match) {
      navigate(`/pay/${match[1]}`)
    } else if (trimmed) {
      navigate(`/pay/${trimmed}`)
    }
  }

  return (
    <AppShell noNav>
      <div className="flex flex-col min-h-screen">
        {/* Header */}
        <header className="flex items-center justify-between px-5 pt-8 pb-4">
          <div>
            <h1 className="font-display font-bold text-2xl text-ink">TradeBridge</h1>
            <p className="text-xs text-ink-muted">Escrow payments for Africa</p>
          </div>
          <button
            onClick={() => navigate('/onboarding')}
            className="text-sm font-semibold text-terra-500 hover:underline"
          >
            Sign up
          </button>
        </header>

        {/* Hero */}
        <div className="px-5 pt-4 pb-6">
          <div className="relative bg-gradient-to-br from-terra-500 to-terra-700 rounded-3xl p-6 overflow-hidden grain">
            <div className="absolute inset-0 opacity-20" style={{ background: 'radial-gradient(circle at 85% 15%, #E8A020, transparent 55%)' }} />
            <div className="relative">
              <EscrowBadge variant="pill" className="mb-4 bg-white/20 text-white border-white/30" />
              <h2 className="font-display font-bold text-white text-3xl leading-tight">
                Get paid safely.<br />Every time.
              </h2>
              <p className="text-white/80 text-sm mt-2 leading-relaxed">
                Share a payment link. Funds are held in escrow until your buyer confirms delivery. No trust required — just TradeBridge.
              </p>
              <div className="flex gap-2 mt-5 flex-wrap">
                <Button
                  onClick={() => navigate('/onboarding')}
                  variant="secondary"
                  className="shadow-btn-gold"
                >
                  Start Receiving Payments
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Pay a link */}
        <div className="px-5 mb-6">
          {!showInput ? (
            <button
              onClick={() => setShowInput(true)}
              className="w-full flex items-center gap-3 p-4 bg-white rounded-2xl border border-sand-200 shadow-card hover:border-terra-200 active:scale-[0.99] transition-all"
            >
              <div className="h-10 w-10 rounded-xl bg-terra-50 flex items-center justify-center flex-shrink-0">
                <svg viewBox="0 0 20 20" fill="none" className="h-5 w-5 text-terra-500">
                  <path d="M13 7H7m6 0a3 3 0 110 6H7m6-6V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2v-2m0 0H7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </div>
              <div className="text-left">
                <p className="font-semibold text-ink text-sm">I have a payment link</p>
                <p className="text-xs text-ink-muted">Pay a seller using TradeBridge escrow</p>
              </div>
              <svg viewBox="0 0 16 16" fill="none" className="h-4 w-4 text-ink-light ml-auto flex-shrink-0">
                <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          ) : (
            <div className="bg-white rounded-2xl border border-terra-200 shadow-card p-4">
              <p className="text-sm font-semibold text-ink mb-2">Paste your payment link</p>
              <div className="flex gap-2">
                <input
                  autoFocus
                  type="text"
                  placeholder="tradebridge.app/pay/lnk-001"
                  value={linkInput}
                  onChange={e => setLinkInput(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handlePayLink()}
                  className="flex-1 h-10 px-3 rounded-xl border border-sand-200 bg-sand-50 text-ink text-sm outline-none focus:border-terra-400 focus:ring-2 focus:ring-terra-100"
                />
                <Button onClick={handlePayLink} size="sm" disabled={!linkInput.trim()}>
                  Go
                </Button>
              </div>
              <button onClick={() => setShowInput(false)} className="text-xs text-ink-muted mt-2 hover:text-ink">Cancel</button>
            </div>
          )}
        </div>

        {/* Trust stats */}
        <div className="px-5 mb-6">
          <div className="grid grid-cols-3 gap-3">
            {TRUST_STATS.map(s => (
              <div key={s.label} className="bg-white rounded-2xl shadow-card border border-sand-100 p-3 text-center">
                <p className="font-display font-bold text-terra-500 text-lg">{s.value}</p>
                <p className="text-[10px] text-ink-muted mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* How it works */}
        <div className="px-5 mb-8">
          <h3 className="font-display font-bold text-ink text-lg mb-4">How TradeBridge works</h3>
          <div className="space-y-3">
            {HOW_IT_WORKS.map((step, i) => (
              <div key={i} className="flex gap-4 items-start bg-white rounded-2xl shadow-card border border-sand-100 p-4">
                <div className="flex-shrink-0 h-10 w-10 rounded-xl bg-terra-50 flex items-center justify-center text-xl">
                  {step.icon}
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-[10px] font-bold text-terra-400 font-display tracking-widest">STEP {step.step}</span>
                  </div>
                  <p className="font-display font-semibold text-ink text-sm">{step.title}</p>
                  <p className="text-xs text-ink-muted mt-0.5 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer CTA */}
        <div className="px-5 pb-10 mt-auto">
          <Button onClick={() => navigate('/onboarding')} size="lg" className="w-full">
            Start Receiving Payments
          </Button>
          <p className="text-center text-xs text-ink-light mt-3">
            TradeBridge · 🇬🇭 Ghana · 🇹🇿 Tanzania · Built for African commerce
          </p>
        </div>
      </div>
    </AppShell>
  )
}
