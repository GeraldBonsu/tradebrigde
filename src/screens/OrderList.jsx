import { useNavigate } from 'react-router-dom'
import AppShell from '../components/layout/AppShell'
import TopBar from '../components/layout/TopBar'
import { useApp } from '../context/AppContext'
import { formatCurrency } from '../lib/locale'
import { STATUS_LABELS } from '../lib/escrow'
import { cn } from '../lib/cn'

export default function OrderList() {
  const navigate = useNavigate()
  const { getBuyerOrders, getProduct, getSeller } = useApp()
  const orders = getBuyerOrders()

  return (
    <AppShell>
      <TopBar title="My Orders" />

      <div className="px-4 py-4">
        {orders.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <span className="text-5xl mb-3">📦</span>
            <p className="font-display font-bold text-ink">No orders yet</p>
            <p className="text-sm text-ink-muted mt-1">Browse products and make your first purchase</p>
            <button
              onClick={() => navigate('/')}
              className="mt-4 text-terra-500 font-semibold text-sm hover:underline"
            >
              Browse now →
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {orders.map(order => {
              const product = getProduct(order.productId)
              const seller = getSeller(order.sellerId)
              const statusInfo = STATUS_LABELS[order.status] || STATUS_LABELS.held

              return (
                <button
                  key={order.id}
                  onClick={() => navigate(`/orders/${order.id}`)}
                  className="w-full text-left bg-white rounded-2xl shadow-card border border-sand-100 p-4 flex gap-3 hover:shadow-card-hover active:scale-[0.99] transition-all"
                >
                  {product && (
                    <img
                      src={product.images[0]}
                      alt={product.title}
                      className="h-16 w-16 rounded-xl object-cover flex-shrink-0"
                    />
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-ink text-sm leading-snug line-clamp-2">
                      {product?.title || 'Unknown product'}
                    </p>
                    <p className="text-xs text-ink-muted mt-0.5">{seller?.shopName}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-full', statusInfo.color)}>
                        {statusInfo.label}
                      </span>
                      <span className="text-[10px] text-ink-light">
                        {new Date(order.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}
                      </span>
                    </div>
                  </div>
                  <div className="flex-shrink-0 text-right">
                    <p className="font-display font-bold text-terra-500 text-base">
                      {formatCurrency(order.grossAmount, order.country)}
                    </p>
                    <svg viewBox="0 0 16 16" fill="none" className="h-4 w-4 text-ink-light ml-auto mt-2">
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
