import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import AppShell from '../components/layout/AppShell'
import TopBar from '../components/layout/TopBar'
import Button from '../components/ui/Button'
import EscrowStepper from '../components/ui/EscrowStepper'
import { useApp } from '../context/AppContext'
import { formatCurrency } from '../lib/locale'
import { STATUS_LABELS, releaseEscrow, openDispute } from '../lib/escrow'
import { cn } from '../lib/cn'

function useCountdown(targetDate) {
  const [remaining, setRemaining] = useState(0)

  useEffect(() => {
    function update() {
      const diff = new Date(targetDate).getTime() - Date.now()
      setRemaining(Math.max(0, diff))
    }
    update()
    const id = setInterval(update, 1000)
    return () => clearInterval(id)
  }, [targetDate])

  const h = Math.floor(remaining / 3600000)
  const m = Math.floor((remaining % 3600000) / 60000)
  const s = Math.floor((remaining % 60000) / 1000)
  return { h, m, s, expired: remaining === 0 }
}

export default function OrderTracking() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { getTransaction, confirmReceipt, openDispute: ctxDispute } = useApp()
  const [disputeOpen, setDisputeOpen] = useState(false)
  const [disputeReason, setDisputeReason] = useState('')
  const [confirming, setConfirming] = useState(false)
  const [disputing, setDisputing] = useState(false)
  const [toast, setToast] = useState(null)

  const txn = getTransaction(id)
  const countdown = useCountdown(txn?.autoReleaseAt || new Date(Date.now() + 72 * 3600000).toISOString())

  if (!txn) {
    return (
      <AppShell>
        <TopBar title="Transaction" back />
        <div className="flex flex-col items-center justify-center py-24 gap-3 text-center px-6">
          <span className="text-5xl">😕</span>
          <p className="font-display font-bold text-ink">Transaction not found</p>
          <Button onClick={() => navigate('/orders')} variant="outline">View All Transactions</Button>
        </div>
      </AppShell>
    )
  }

  const statusInfo = STATUS_LABELS[txn.status] || STATUS_LABELS.held
  const canConfirm = txn.status === 'delivered' || txn.status === 'held'
  const isReleased = txn.status === 'released'
  const isDisputed = txn.status === 'disputed'

  function showToast(msg) {
    setToast(msg)
    setTimeout(() => setToast(null), 3000)
  }

  async function handleConfirm() {
    setConfirming(true)
    await releaseEscrow(txn.id)
    confirmReceipt(txn.id)
    setConfirming(false)
    showToast('Receipt confirmed! Funds released to seller.')
  }

  async function handleDispute() {
    if (!disputeReason.trim()) return
    setDisputing(true)
    await openDispute(txn.id, disputeReason)
    ctxDispute(txn.id)
    setDisputeOpen(false)
    setDisputing(false)
    showToast('Dispute raised. Our team will contact you within 24h.')
  }

  return (
    <AppShell>
      <TopBar title="Transaction" subtitle={`#${txn.id.slice(-8).toUpperCase()}`} back />

      {toast && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-sm bg-ink text-white text-sm font-medium px-4 py-3 rounded-xl shadow-lg animate-slide-up text-center">
          {toast}
        </div>
      )}

      <div className="px-4 py-4 space-y-4">
        {/* Transaction card */}
        <div className="bg-white rounded-2xl shadow-card border border-sand-100 p-4">
          <div className="flex items-start gap-3">
            <div className="h-12 w-12 rounded-xl bg-sand-100 flex items-center justify-center flex-shrink-0 font-display font-bold text-ink-muted text-sm">
              {txn.buyerName.split(' ')[0][0]}{txn.buyerName.split(' ')[1]?.[0] || ''}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-ink text-sm leading-snug">{txn.description}</p>
              <p className="text-xs text-ink-muted mt-0.5">from {txn.buyerName}</p>
            </div>
            <div className="text-right flex-shrink-0">
              <p className="font-display font-bold text-terra-500 text-base">
                {formatCurrency(txn.totalPaid, txn.country)}
              </p>
              <span className={cn('text-[10px] font-medium px-2 py-0.5 rounded-full mt-1 inline-block', statusInfo.color)}>
                {statusInfo.label}
              </span>
            </div>
          </div>
        </div>

        {/* Escrow stepper */}
        <div className="bg-white rounded-2xl shadow-card border border-sand-100 p-5">
          <p className="font-display font-semibold text-ink text-sm mb-4">Escrow Status</p>
          <EscrowStepper currentStep={isReleased ? 3 : isDisputed ? 2 : txn.escrowStep} />
          {isDisputed && (
            <div className="mt-4 flex items-center gap-2 bg-red-50 border border-red-100 rounded-xl px-3 py-2">
              <span>⚠️</span>
              <p className="text-xs text-red-700 font-medium">Dispute under review · Team responds within 24h</p>
            </div>
          )}
        </div>

        {/* Auto-release countdown */}
        {!isReleased && !isDisputed && (
          <div className="bg-sand-100 rounded-2xl p-4">
            <p className="text-xs text-ink-muted mb-2 font-medium">Auto-release in</p>
            {countdown.expired ? (
              <p className="text-sm text-ink font-medium">Processing payout…</p>
            ) : (
              <div className="flex items-center gap-2">
                {[
                  { label: 'Hours', val: countdown.h },
                  { label: 'Min', val: countdown.m },
                  { label: 'Sec', val: countdown.s },
                ].map(({ label, val }) => (
                  <div key={label} className="flex-1 bg-white rounded-xl py-2 text-center shadow-card">
                    <p className="font-display font-bold text-xl text-ink leading-none">
                      {String(val).padStart(2, '0')}
                    </p>
                    <p className="text-[10px] text-ink-light mt-0.5">{label}</p>
                  </div>
                ))}
              </div>
            )}
            <p className="text-[10px] text-ink-light mt-2 leading-relaxed">
              If the buyer doesn't confirm, funds auto-release to you after 72 hours.
            </p>
          </div>
        )}

        {/* Payment info */}
        <div className="bg-white rounded-2xl shadow-card border border-sand-100 p-4">
          <p className="font-display font-semibold text-ink text-sm mb-3">Payment Details</p>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-ink-muted">Item price</span>
              <span className="font-medium text-ink">{formatCurrency(txn.amount, txn.country)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-ink-muted">Escrow fee (5%)</span>
              <span className="font-medium text-ink">{formatCurrency(txn.escrowFee, txn.country)}</span>
            </div>
            <div className="flex justify-between border-t border-sand-100 pt-2">
              <span className="font-semibold text-ink">Total paid</span>
              <span className="font-display font-bold text-terra-500">{formatCurrency(txn.totalPaid, txn.country)}</span>
            </div>
            <div className="flex justify-between border-t border-sand-100 pt-2">
              <span className="text-ink-muted">You receive</span>
              <span className="font-semibold text-forest-600">{formatCurrency(txn.sellerNet, txn.country)}</span>
            </div>
            <div className="flex justify-between text-xs text-ink-muted pt-1 border-t border-sand-100">
              <span>via {txn.paymentProvider}</span>
              <span>{new Date(txn.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
            </div>
          </div>
        </div>

        {/* Actions */}
        {canConfirm && !isReleased && !isDisputed && (
          <div className="space-y-3">
            <Button
              onClick={handleConfirm}
              loading={confirming}
              size="lg"
              className="w-full"
            >
              ✓ Confirm Receipt & Release Funds
            </Button>
            <button
              onClick={() => setDisputeOpen(true)}
              className="w-full text-center text-sm text-red-600 font-medium py-2 hover:underline active:opacity-70"
            >
              Open a Dispute
            </button>
          </div>
        )}

        {isReleased && (
          <div className="bg-forest-50 border border-forest-100 rounded-2xl p-4 text-center">
            <span className="text-3xl">🎉</span>
            <p className="font-display font-semibold text-forest-700 mt-2">Payment Complete</p>
            <p className="text-xs text-forest-600 mt-1">Funds have been released to the seller</p>
          </div>
        )}
      </div>

      {/* Dispute modal */}
      {disputeOpen && (
        <div className="fixed inset-0 z-50 flex items-end">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setDisputeOpen(false)} />
          <div className="relative w-full max-w-[430px] mx-auto bg-white rounded-t-3xl p-6 animate-slide-up">
            <h2 className="font-display font-bold text-ink text-lg mb-1">Open a Dispute</h2>
            <p className="text-sm text-ink-muted mb-4">Describe the issue. Our team will review within 24 hours.</p>
            <textarea
              value={disputeReason}
              onChange={e => setDisputeReason(e.target.value)}
              placeholder="What's wrong? e.g. Item not received, item damaged, wrong item sent..."
              rows={4}
              className="w-full rounded-xl border border-sand-200 px-4 py-3 text-sm text-ink resize-none outline-none focus:border-terra-400 focus:ring-2 focus:ring-terra-100 bg-sand-50"
            />
            <div className="flex gap-3 mt-4">
              <Button onClick={() => setDisputeOpen(false)} variant="outline" className="flex-1">Cancel</Button>
              <Button
                onClick={handleDispute}
                loading={disputing}
                variant="danger"
                className="flex-1"
                disabled={!disputeReason.trim()}
              >
                Submit Dispute
              </Button>
            </div>
          </div>
        </div>
      )}
    </AppShell>
  )
}
