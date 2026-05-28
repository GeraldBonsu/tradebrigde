import { useNavigate } from 'react-router-dom'
import AppShell from '../components/layout/AppShell'
import TopBar from '../components/layout/TopBar'
import Button from '../components/ui/Button'
import VerifiedBadge from '../components/ui/VerifiedBadge'
import { useApp } from '../context/AppContext'
import { SELLER_STATS } from '../data/mockData'
import { formatCurrency } from '../lib/locale'
import { requestPayout, STATUS_LABELS } from '../lib/escrow'
import { cn } from '../lib/cn'
import { useState } from 'react'

const LINK_STATUS_STYLES = {
  active: 'text-forest-600 bg-forest-50 border-forest-100',
  paid: 'text-gold-700 bg-gold-50 border-gold-100',
  expired: 'text-ink-light bg-sand-100 border-sand-200',
  cancelled: 'text-red-600 bg-red-50 border-red-100',
}

export default function SellerHome() {
  const navigate = useNavigate()
  const { currentUser, getSellerLinks, getSellerTransactions } = useApp()
  const [payoutLoading, setPayoutLoading] = useState(false)
  const [toast, setToast] = useState(null)

  const links = getSellerLinks()
  const transactions = getSellerTransactions().slice(0, 5)

  function showToast(msg) {
    setToast(msg)
    setTimeout(() => setToast(null), 3000)
  }

  async function handlePayout() {
    setPayoutLoading(true)
    await requestPayout(currentUser.id, SELLER_STATS.availableToWithdraw)
    setPayoutLoading(false)
    showToast(`GHS ${SELLER_STATS.availableToWithdraw.toLocaleString()} payout requested!`)
  }

  return (
    <AppShell>
      <TopBar
        title={currentUser.shopName}
        subtitle="Seller Dashboard"
        right={<VerifiedBadge size="sm" />}
      />

      {toast && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-sm bg-ink text-white text-sm font-medium px-4 py-3 rounded-xl shadow-lg animate-slide-up text-center">
          {toast}
        </div>
      )}

      <div className="px-4 py-4 space-y-4">
        {/* Earnings card */}
        <div className="bg-gradient-to-br from-terra-500 to-terra-700 rounded-3xl p-5 relative overflow-hidden grain">
          <div className="absolute inset-0 opacity-20" style={{ background: 'radial-gradient(circle at 80% 10%, #E8A020, transparent 60%)' }} />
          <div className="relative">
            <p className="text-white/70 text-sm font-medium">Available to Withdraw</p>
            <p className="font-display font-bold text-white text-4xl mt-1">
              GHS {SELLER_STATS.availableToWithdraw.toLocaleString()}
            </p>
            <div className="flex items-center gap-3 mt-3 flex-wrap">
              <div className="bg-white/15 rounded-xl px-3 py-2">
                <p className="text-white/70 text-[10px]">In Escrow</p>
                <p className="text-white font-display font-bold text-sm">GHS {SELLER_STATS.heldInEscrow.toLocaleString()}</p>
              </div>
              <div className="bg-white/15 rounded-xl px-3 py-2">
                <p className="text-white/70 text-[10px]">This Month</p>
                <p className="text-white font-display font-bold text-sm">GHS {SELLER_STATS.netEarnings.toLocaleString()}</p>
              </div>
              <div className="bg-white/15 rounded-xl px-3 py-2">
                <p className="text-white/70 text-[10px]">Commission</p>
                <p className="text-white font-display font-bold text-sm">−GHS {SELLER_STATS.commissionPaid}</p>
              </div>
            </div>
            <Button onClick={handlePayout} loading={payoutLoading} variant="secondary" className="mt-4 shadow-btn-gold">
              Request Payout
            </Button>
          </div>
        </div>

        {/* Quick stats */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: 'Total', value: SELLER_STATS.totalTransactions },
            { label: 'Pending', value: SELLER_STATS.pendingTransactions, accent: true },
            { label: 'Released', value: SELLER_STATS.completedTransactions },
          ].map(s => (
            <div key={s.label} className="bg-white rounded-2xl shadow-card border border-sand-100 p-3 text-center">
              <p className={cn('font-display font-bold text-2xl', s.accent ? 'text-terra-500' : 'text-ink')}>{s.value}</p>
              <p className="text-[10px] text-ink-muted mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Payment Links */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-display font-semibold text-ink">Payment Links</h2>
            <button onClick={() => navigate('/seller/new')} className="text-xs text-terra-500 font-semibold hover:underline">
              + New Link
            </button>
          </div>

          {links.length === 0 ? (
            <div className="bg-white rounded-2xl border border-dashed border-sand-300 p-8 text-center">
              <span className="text-4xl mb-3 block">🔗</span>
              <p className="font-display font-semibold text-ink text-sm">No payment links yet</p>
              <p className="text-xs text-ink-muted mt-1 mb-4">Create a link to start receiving payments</p>
              <Button onClick={() => navigate('/seller/new')} size="sm">Create First Link</Button>
            </div>
          ) : (
            <div className="space-y-2">
              {links.map(link => (
                <button
                  key={link.id}
                  onClick={() => navigate(`/seller/link/${link.id}`)}
                  className="w-full text-left bg-white rounded-2xl shadow-card border border-sand-100 p-4 flex items-center gap-3 hover:shadow-card-hover active:scale-[0.99] transition-all"
                >
                  <div className="h-10 w-10 rounded-xl bg-terra-50 flex items-center justify-center text-xl flex-shrink-0">
                    🔗
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-ink text-sm truncate">{link.description}</p>
                    <p className="text-xs text-ink-muted mt-0.5">
                      {formatCurrency(link.amount, link.country)} ·{' '}
                      {new Date(link.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-1 flex-shrink-0">
                    <span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-full border', LINK_STATUS_STYLES[link.status] || LINK_STATUS_STYLES.active)}>
                      {link.status.charAt(0).toUpperCase() + link.status.slice(1)}
                    </span>
                    <svg viewBox="0 0 16 16" fill="none" className="h-4 w-4 text-ink-light">
                      <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Recent Transactions */}
        {transactions.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-display font-semibold text-ink">Recent Transactions</h2>
              <button onClick={() => navigate('/orders')} className="text-xs text-terra-500 font-semibold hover:underline">
                View all
              </button>
            </div>
            <div className="space-y-2">
              {transactions.map(txn => {
                const statusInfo = STATUS_LABELS[txn.status] || STATUS_LABELS.held
                return (
                  <button
                    key={txn.id}
                    onClick={() => navigate(`/orders/${txn.id}`)}
                    className="w-full text-left bg-white rounded-2xl shadow-card border border-sand-100 p-4 flex items-center gap-3 hover:shadow-card-hover active:scale-[0.99] transition-all"
                  >
                    <div className="h-10 w-10 rounded-xl bg-sand-100 flex items-center justify-center flex-shrink-0 font-display font-bold text-ink-muted text-sm">
                      {txn.buyerName.split(' ')[0][0]}{txn.buyerName.split(' ')[1]?.[0] || ''}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-ink text-sm truncate">{txn.buyerName}</p>
                      <p className="text-xs text-ink-muted mt-0.5 truncate">{txn.description}</p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="font-display font-bold text-terra-500 text-sm">
                        {formatCurrency(txn.totalPaid, txn.country)}
                      </p>
                      <span className={cn('text-[10px] font-semibold px-1.5 py-0.5 rounded-full mt-0.5 inline-block', statusInfo.color)}>
                        {statusInfo.label}
                      </span>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        )}
      </div>

      {/* FAB */}
      <button
        onClick={() => navigate('/seller/new')}
        className="fixed bottom-20 right-5 h-14 w-14 rounded-full bg-terra-500 text-white shadow-btn flex items-center justify-center hover:bg-terra-600 active:scale-95 transition-all z-30"
        title="New Payment Link"
      >
        <svg viewBox="0 0 20 20" fill="none" className="h-6 w-6">
          <path d="M10 4v12M4 10h12" stroke="white" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>
    </AppShell>
  )
}
