import { useNavigate, useParams } from 'react-router-dom'
import AppShell from '../components/layout/AppShell'
import Button from '../components/ui/Button'
import EscrowBadge from '../components/ui/EscrowBadge'
import VerifiedBadge from '../components/ui/VerifiedBadge'
import { useApp } from '../context/AppContext'
import { formatCurrency } from '../lib/locale'
import { calculateFees } from '../lib/escrow'

export default function PaymentPage() {
  const { linkId } = useParams()
  const navigate = useNavigate()
  const { getLink } = useApp()

  const link = getLink(linkId)

  if (!link) {
    return (
      <AppShell noNav>
        <div className="flex flex-col items-center justify-center min-h-screen px-6 text-center">
          <span className="text-5xl mb-4">🔍</span>
          <p className="font-display font-semibold text-ink text-lg">Link not found</p>
          <p className="text-sm text-ink-muted mt-2">This payment link doesn't exist or has been removed.</p>
        </div>
      </AppShell>
    )
  }

  if (link.status === 'expired' || link.status === 'cancelled') {
    return (
      <AppShell noNav>
        <div className="flex flex-col items-center justify-center min-h-screen px-6 text-center">
          <span className="text-5xl mb-4">⏰</span>
          <p className="font-display font-semibold text-ink text-lg">
            {link.status === 'expired' ? 'Link has expired' : 'Link was cancelled'}
          </p>
          <p className="text-sm text-ink-muted mt-2">
            Please ask the seller to create a new payment link.
          </p>
        </div>
      </AppShell>
    )
  }

  if (link.status === 'paid') {
    return (
      <AppShell noNav>
        <div className="flex flex-col items-center justify-center min-h-screen px-6 text-center">
          <span className="text-5xl mb-4">✅</span>
          <p className="font-display font-semibold text-ink text-lg">Already paid</p>
          <p className="text-sm text-ink-muted mt-2">This payment has already been completed.</p>
        </div>
      </AppShell>
    )
  }

  const fees = calculateFees(link.amount)
  const countryFlagMap = { GH: '🇬🇭', TZ: '🇹🇿' }
  const flag = countryFlagMap[link.country] || ''

  const expiryNotice = link.expiresAt
    ? (() => {
        const diff = new Date(link.expiresAt) - Date.now()
        if (diff <= 0) return 'This link has expired'
        const hours = Math.floor(diff / 3600000)
        if (hours < 24) return `Expires in ${hours}h`
        const days = Math.floor(hours / 24)
        return `Expires in ${days} day${days > 1 ? 's' : ''}`
      })()
    : null

  return (
    <AppShell noNav>
      <div className="flex flex-col min-h-screen">
        {/* Header */}
        <header className="flex items-center justify-between px-5 pt-8 pb-4">
          <div>
            <h1 className="font-display font-bold text-xl text-ink">TradeBridge</h1>
            <p className="text-[10px] text-ink-muted">Secure escrow payments</p>
          </div>
          <EscrowBadge variant="pill" />
        </header>

        <div className="px-4 flex-1 space-y-4 pb-10">
          {/* Expiry notice */}
          {expiryNotice && (
            <div className="flex items-center gap-2 bg-gold-50 border border-gold-100 rounded-xl px-3 py-2">
              <svg viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5 text-gold-600 flex-shrink-0">
                <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.2" />
                <path d="M8 5v3.5l2 1.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
              </svg>
              <span className="text-xs text-gold-700 font-medium">{expiryNotice}</span>
            </div>
          )}

          {/* Seller info */}
          <div className="bg-white rounded-2xl shadow-card border border-sand-100 p-4 flex items-center gap-3">
            <div className="h-12 w-12 rounded-2xl bg-terra-50 flex items-center justify-center flex-shrink-0">
              <span className="text-2xl">{flag}</span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5">
                <p className="font-display font-semibold text-ink text-sm">Gerald's Marketplace</p>
                <VerifiedBadge size="xs" />
              </div>
              <p className="text-xs text-ink-muted mt-0.5">Verified seller · TradeBridge</p>
            </div>
          </div>

          {/* Payment card */}
          <div className="bg-gradient-to-br from-terra-500 to-terra-700 rounded-3xl p-5 relative overflow-hidden grain">
            <div className="absolute inset-0 opacity-20" style={{ background: 'radial-gradient(circle at 85% 15%, #E8A020, transparent 55%)' }} />
            <div className="relative">
              <div className="flex items-center gap-2 mb-3">
                <div className="h-8 w-8 rounded-xl bg-white/20 flex items-center justify-center">
                  <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4 text-white">
                    <path d="M12 2L3 6v5c0 4.375 2.708 8.458 7 9.583C14.292 19.458 17 15.375 17 11V6L12 2z" stroke="currentColor" strokeWidth="1.5" />
                    <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <span className="text-white/80 text-xs font-medium">Escrow Protected</span>
              </div>
              <p className="font-display font-bold text-white text-xl leading-snug">{link.description}</p>
              {link.notes && (
                <p className="text-white/70 text-xs mt-1.5 leading-relaxed">{link.notes}</p>
              )}
              <div className="mt-4 pt-4 border-t border-white/20">
                <p className="text-white/70 text-xs">Total (incl. 5% escrow fee)</p>
                <p className="font-display font-bold text-white text-3xl mt-0.5">
                  {formatCurrency(fees.total, link.country)}
                </p>
              </div>
            </div>
          </div>

          {/* Fee breakdown */}
          <div className="bg-white rounded-2xl shadow-card border border-sand-100 p-4">
            <p className="text-xs font-semibold text-ink-muted mb-3 uppercase tracking-wider">Fee Breakdown</p>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-ink-muted">Item price</span>
                <span className="font-medium text-ink">{formatCurrency(link.amount, link.country)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-ink-muted">Escrow service fee</span>
                <span className="font-medium text-ink">{formatCurrency(fees.commission, link.country)}</span>
              </div>
              <div className="flex justify-between text-sm pt-2 border-t border-sand-100">
                <span className="font-semibold text-ink">Total</span>
                <span className="font-display font-bold text-terra-500">{formatCurrency(fees.total, link.country)}</span>
              </div>
            </div>
          </div>

          {/* Escrow trust strip */}
          <div className="bg-forest-50 border border-forest-100 rounded-2xl p-4">
            <div className="flex items-start gap-3">
              <div className="h-8 w-8 rounded-xl bg-forest-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4 text-forest-600">
                  <path d="M12 2L3 6v5c0 4.375 2.708 8.458 7 9.583C14.292 19.458 17 15.375 17 11V6L12 2z" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div>
                <p className="text-xs font-semibold text-forest-700 mb-1">How escrow protects you</p>
                <p className="text-xs text-forest-600/80 leading-relaxed">
                  Your payment is held securely by TradeBridge — not the seller — until you confirm you've received your item. If anything goes wrong, raise a dispute and we'll help resolve it.
                </p>
              </div>
            </div>
          </div>

          <Button
            onClick={() => navigate(`/pay/${link.id}/checkout`)}
            size="lg"
            className="w-full"
          >
            Pay Securely with TradeBridge
          </Button>

          <p className="text-center text-[10px] text-ink-light">
            Protected by TradeBridge escrow · {flag} {link.country === 'GH' ? 'Ghana' : 'Tanzania'}
          </p>
        </div>
      </div>
    </AppShell>
  )
}
