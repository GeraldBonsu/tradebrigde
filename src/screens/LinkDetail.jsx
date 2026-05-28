import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import AppShell from '../components/layout/AppShell'
import TopBar from '../components/layout/TopBar'
import Button from '../components/ui/Button'
import { useApp } from '../context/AppContext'
import { formatCurrency } from '../lib/locale'
import { cn } from '../lib/cn'

const STATUS_CONFIG = {
  active: { label: 'Active', color: 'text-forest-600 bg-forest-50 border-forest-200' },
  paid: { label: 'Paid', color: 'text-gold-700 bg-gold-50 border-gold-200' },
  expired: { label: 'Expired', color: 'text-ink-light bg-sand-100 border-sand-200' },
  cancelled: { label: 'Cancelled', color: 'text-red-600 bg-red-50 border-red-100' },
}

export default function LinkDetail() {
  const { linkId } = useParams()
  const navigate = useNavigate()
  const { getLink, getTransaction, cancelLink } = useApp()
  const [copied, setCopied] = useState(false)
  const [showCancel, setShowCancel] = useState(false)

  const link = getLink(linkId)

  if (!link) {
    return (
      <AppShell noNav>
        <TopBar title="Payment Link" back />
        <div className="flex flex-col items-center justify-center min-h-[60vh] px-6 text-center">
          <span className="text-5xl mb-4">🔍</span>
          <p className="font-display font-semibold text-ink">Link not found</p>
          <p className="text-sm text-ink-muted mt-1">This payment link doesn't exist.</p>
        </div>
      </AppShell>
    )
  }

  const txn = link.transactionId ? getTransaction(link.transactionId) : null
  const statusConfig = STATUS_CONFIG[link.status] || STATUS_CONFIG.active
  const paymentUrl = `tradebridge.app/pay/${link.id}`
  const fullUrl = `https://tradebridge.app/pay/${link.id}`

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(fullUrl)
    } catch {
      // fallback for environments without clipboard API
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  function handleWhatsApp() {
    const message = encodeURIComponent(
      `Hi! I've created a secure payment link for your order:\n\n📦 *${link.description}*\n💰 Amount: ${formatCurrency(link.amount, link.country)}\n🔒 Protected by TradeBridge escrow\n\n${fullUrl}\n\nClick the link to pay safely. Funds will only be released once you confirm receipt.`
    )
    window.open(`https://wa.me/?text=${message}`, '_blank')
  }

  function handleCancel() {
    cancelLink(link.id)
    setShowCancel(false)
  }

  return (
    <AppShell noNav>
      <TopBar title="Payment Link" back />

      <div className="px-4 py-4 pb-10 space-y-4">
        {/* Status + description */}
        <div className="bg-white rounded-2xl shadow-card border border-sand-100 p-4">
          <div className="flex items-start justify-between gap-3 mb-3">
            <div className="flex-1 min-w-0">
              <p className="font-display font-semibold text-ink text-base leading-snug">{link.description}</p>
              <p className="text-xs text-ink-muted mt-1">{formatCurrency(link.amount, link.country)}</p>
            </div>
            <span className={cn('text-[10px] font-bold px-2.5 py-1 rounded-full border flex-shrink-0', statusConfig.color)}>
              {statusConfig.label}
            </span>
          </div>
          <p className="text-xs text-ink-muted">
            Created {new Date(link.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
            {link.expiresAt && (
              <> · Expires {new Date(link.expiresAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}</>
            )}
          </p>
        </div>

        {/* QR Code */}
        {link.status === 'active' && (
          <div className="bg-white rounded-2xl shadow-card border border-sand-100 p-5 flex flex-col items-center">
            <p className="text-xs font-semibold text-ink-muted mb-4 uppercase tracking-wider">Scan to Pay</p>
            <div className="bg-white p-3 rounded-xl border-2 border-sand-200 shadow-sm">
              <img
                src={`https://placehold.co/180x180/1a1a1a/ffffff?text=QR+Code`}
                alt="Payment QR Code"
                className="h-44 w-44 rounded-lg"
              />
            </div>
            <p className="text-[10px] text-ink-muted mt-3 text-center">
              Buyer scans this QR or uses the link below
            </p>
          </div>
        )}

        {/* Link URL */}
        {link.status === 'active' && (
          <div className="bg-sand-50 border border-sand-200 rounded-2xl p-4">
            <p className="text-xs font-semibold text-ink-muted mb-2 uppercase tracking-wider">Payment Link</p>
            <div className="flex items-center gap-2 bg-white rounded-xl border border-sand-200 px-3 py-2.5">
              <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4 text-terra-400 flex-shrink-0">
                <path d="M12.9 7.1a4 4 0 010 5.66l-1.42 1.41a4 4 0 01-5.66-5.66l.71-.7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M7.1 12.9a4 4 0 010-5.66l1.42-1.41a4 4 0 015.66 5.66l-.71.7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
              <span className="text-xs text-ink flex-1 truncate font-mono">{paymentUrl}</span>
            </div>

            <div className="flex gap-2 mt-3">
              <button
                onClick={handleCopy}
                className={cn(
                  'flex-1 flex items-center justify-center gap-1.5 h-10 rounded-xl border text-xs font-semibold transition-all',
                  copied
                    ? 'border-forest-300 bg-forest-50 text-forest-600'
                    : 'border-sand-300 bg-white text-ink hover:border-terra-300 hover:text-terra-600'
                )}
              >
                {copied ? (
                  <>
                    <svg viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5"><path d="M3 8l3 3 7-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    Copied!
                  </>
                ) : (
                  <>
                    <svg viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5"><rect x="5" y="5" width="9" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.2" /><path d="M11 5V3.5A1.5 1.5 0 009.5 2h-6A1.5 1.5 0 002 3.5v6A1.5 1.5 0 003.5 11H5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" /></svg>
                    Copy Link
                  </>
                )}
              </button>
              <button
                onClick={handleWhatsApp}
                className="flex-1 flex items-center justify-center gap-1.5 h-10 rounded-xl border border-[#25D366]/30 bg-[#25D366]/10 text-[#128C7E] text-xs font-semibold hover:bg-[#25D366]/20 transition-all"
              >
                <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
                  <path d="M10 2C5.58 2 2 5.58 2 10c0 1.49.41 2.89 1.12 4.09L2 18l4.09-1.09A7.96 7.96 0 0010 18c4.42 0 8-3.58 8-8s-3.58-8-8-8zm3.92 11.08c-.16.45-1.6.88-1.97.9-.37.03-.72.17-2.43-.5-2.05-.82-3.36-2.9-3.46-3.04-.1-.13-.8-1.07-.8-2.04 0-.97.51-1.45.69-1.65.18-.2.39-.25.52-.25.13 0 .26 0 .37.01.12.01.28-.05.44.34.16.39.54 1.32.59 1.42.05.1.08.21.02.34-.07.13-.1.21-.2.32-.1.11-.21.24-.3.32-.1.09-.2.18-.09.35.11.17.5.83 1.07 1.35.73.65 1.35.85 1.52.95.17.1.27.08.37-.05.1-.13.43-.5.55-.67.12-.17.24-.14.4-.08.16.06 1.02.48 1.2.57.17.09.28.13.32.2.04.08.04.47-.12.92z" />
                </svg>
                Share via WhatsApp
              </button>
            </div>
          </div>
        )}

        {/* Transaction summary (if paid) */}
        {txn && (
          <div className="bg-white rounded-2xl shadow-card border border-sand-100 p-4">
            <p className="text-xs font-semibold text-ink-muted mb-3 uppercase tracking-wider">Payment Received</p>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-10 w-10 rounded-xl bg-gold-50 flex items-center justify-center flex-shrink-0 font-display font-bold text-gold-700 text-sm">
                {txn.buyerName.split(' ')[0][0]}{txn.buyerName.split(' ')[1]?.[0] || ''}
              </div>
              <div>
                <p className="font-medium text-ink text-sm">{txn.buyerName}</p>
                <p className="text-xs text-ink-muted">{txn.buyerPhone}</p>
              </div>
            </div>
            <div className="bg-sand-50 rounded-xl p-3 space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="text-ink-muted">Amount paid</span>
                <span className="font-semibold text-ink">{formatCurrency(txn.totalPaid, txn.country)}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-ink-muted">You receive</span>
                <span className="font-semibold text-forest-600">{formatCurrency(txn.sellerNet, txn.country)}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-ink-muted">Paid via</span>
                <span className="font-semibold text-ink">{txn.paymentProvider}</span>
              </div>
            </div>
            <Button
              onClick={() => navigate(`/orders/${txn.id}`)}
              variant="secondary"
              size="sm"
              className="w-full mt-3"
            >
              View Transaction
            </Button>
          </div>
        )}

        {/* Cancel option */}
        {link.status === 'active' && !showCancel && (
          <button
            onClick={() => setShowCancel(true)}
            className="w-full text-xs text-ink-light hover:text-red-500 transition-colors py-2"
          >
            Cancel this link
          </button>
        )}

        {showCancel && (
          <div className="bg-red-50 border border-red-100 rounded-2xl p-4">
            <p className="text-sm font-semibold text-ink mb-1">Cancel this link?</p>
            <p className="text-xs text-ink-muted mb-4">The link will stop working and buyers won't be able to pay. This can't be undone.</p>
            <div className="flex gap-2">
              <button
                onClick={() => setShowCancel(false)}
                className="flex-1 h-10 rounded-xl border border-sand-200 bg-white text-xs font-semibold text-ink hover:bg-sand-50 transition-all"
              >
                Keep Link
              </button>
              <button
                onClick={handleCancel}
                className="flex-1 h-10 rounded-xl bg-red-500 text-white text-xs font-semibold hover:bg-red-600 active:scale-[0.98] transition-all"
              >
                Yes, Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </AppShell>
  )
}
