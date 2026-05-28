import { useNavigate } from 'react-router-dom'
import AppShell from '../components/layout/AppShell'
import TopBar from '../components/layout/TopBar'
import { useApp } from '../context/AppContext'
import { formatCurrency } from '../lib/locale'
import { STATUS_LABELS } from '../lib/escrow'
import { cn } from '../lib/cn'

export default function OrderList() {
  const navigate = useNavigate()
  const { getSellerTransactions, currentUser } = useApp()
  const transactions = getSellerTransactions()

  return (
    <AppShell>
      <TopBar title="Transactions" />

      <div className="px-4 py-4">
        {transactions.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <span className="text-5xl mb-3">💸</span>
            <p className="font-display font-bold text-ink">No transactions yet</p>
            <p className="text-sm text-ink-muted mt-1">Share a payment link to receive your first payment</p>
            <button
              onClick={() => navigate('/seller/new')}
              className="mt-4 text-terra-500 font-semibold text-sm hover:underline"
            >
              Create a link →
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {transactions.map(txn => {
              const statusInfo = STATUS_LABELS[txn.status] || STATUS_LABELS.held

              return (
                <button
                  key={txn.id}
                  onClick={() => navigate(`/orders/${txn.id}`)}
                  className="w-full text-left bg-white rounded-2xl shadow-card border border-sand-100 p-4 flex gap-3 hover:shadow-card-hover active:scale-[0.99] transition-all"
                >
                  <div className="h-12 w-12 rounded-xl bg-sand-100 flex items-center justify-center flex-shrink-0 font-display font-bold text-ink-muted text-sm">
                    {txn.buyerName.split(' ')[0][0]}{txn.buyerName.split(' ')[1]?.[0] || ''}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-ink text-sm leading-snug truncate">{txn.description}</p>
                    <p className="text-xs text-ink-muted mt-0.5">{txn.buyerName}</p>
                    <div className="flex items-center gap-2 mt-1.5">
                      <span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-full', statusInfo.color)}>
                        {statusInfo.label}
                      </span>
                      <span className="text-[10px] text-ink-light">
                        {new Date(txn.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}
                      </span>
                    </div>
                  </div>
                  <div className="flex-shrink-0 text-right flex flex-col items-end justify-between">
                    <p className="font-display font-bold text-terra-500 text-base">
                      {formatCurrency(txn.totalPaid, txn.country)}
                    </p>
                    <svg viewBox="0 0 16 16" fill="none" className="h-4 w-4 text-ink-light">
                      <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </button>
              )
            })}
          </div>
        )}
      </div>
    </AppShell>
  )
}
