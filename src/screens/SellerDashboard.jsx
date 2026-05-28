import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AppShell from '../components/layout/AppShell'
import TopBar from '../components/layout/TopBar'
import Button from '../components/ui/Button'
import VerifiedBadge from '../components/ui/VerifiedBadge'
import { useApp } from '../context/AppContext'
import { SELLER_STATS, SELLER_PRODUCTS, SELLER_ORDERS } from '../data/mockData'
import { formatCurrency } from '../lib/locale'
import { requestPayout } from '../lib/escrow'
import { STATUS_LABELS } from '../lib/escrow'
import { cn } from '../lib/cn'

function AddProductDrawer({ onClose, onAdd }) {
  const [form, setForm] = useState({ title: '', price: '', category: 'fashion', description: '' })

  function submit() {
    if (!form.title || !form.price) return
    onAdd({ ...form, price: parseFloat(form.price) })
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-[430px] mx-auto bg-white rounded-t-3xl p-6 animate-slide-up max-h-[85vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-display font-bold text-xl text-ink">Add Product</h2>
          <button onClick={onClose} className="text-ink-light hover:text-ink">
            <svg viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5">
              <path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z" />
            </svg>
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-ink mb-1.5">Product Name</label>
            <input
              type="text"
              placeholder="e.g. Handmade Kente Bag"
              value={form.title}
              onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
              className="w-full h-11 px-4 rounded-xl border border-sand-200 bg-sand-50 text-ink text-sm outline-none focus:border-terra-400 focus:ring-2 focus:ring-terra-100"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-ink mb-1.5">Price (GHS)</label>
            <input
              type="number"
              placeholder="0.00"
              value={form.price}
              onChange={e => setForm(f => ({ ...f, price: e.target.value }))}
              className="w-full h-11 px-4 rounded-xl border border-sand-200 bg-sand-50 text-ink text-sm outline-none focus:border-terra-400 focus:ring-2 focus:ring-terra-100"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-ink mb-1.5">Category</label>
            <select
              value={form.category}
              onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
              className="w-full h-11 px-4 rounded-xl border border-sand-200 bg-sand-50 text-ink text-sm outline-none focus:border-terra-400"
            >
              {['fashion', 'food', 'crafts', 'beauty', 'electronics', 'services'].map(c => (
                <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-ink mb-1.5">Description</label>
            <textarea
              placeholder="Describe your product..."
              value={form.description}
              onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
              rows={3}
              className="w-full px-4 py-3 rounded-xl border border-sand-200 bg-sand-50 text-ink text-sm outline-none focus:border-terra-400 focus:ring-2 focus:ring-terra-100 resize-none"
            />
          </div>
        </div>

        <Button onClick={submit} size="lg" className="w-full mt-5" disabled={!form.title || !form.price}>
          Add Product
        </Button>
      </div>
    </div>
  )
}

export default function SellerDashboard() {
  const navigate = useNavigate()
  const { currentUser } = useApp()
  const [activeTab, setActiveTab] = useState('products')
  const [products, setProducts] = useState(SELLER_PRODUCTS)
  const [showAddProduct, setShowAddProduct] = useState(false)
  const [payoutLoading, setPayoutLoading] = useState(false)
  const [toast, setToast] = useState(null)

  if (!currentUser.isSeller) {
    navigate('/onboarding')
    return null
  }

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

  function handleAddProduct(product) {
    setProducts(prev => [...prev, {
      ...product,
      id: `sp-${Date.now()}`,
      stock: 10,
      sales: 0,
      image: `https://placehold.co/72x72/C1440E/FEF3EE?text=${encodeURIComponent(product.title.slice(0, 6))}`,
    }])
    showToast('Product added successfully!')
  }

  return (
    <AppShell>
      <TopBar
        title={currentUser.shopName}
        subtitle="Seller Dashboard"
        right={
          <VerifiedBadge size="sm" />
        }
      />

      {/* Toast */}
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
              {formatCurrency(SELLER_STATS.availableToWithdraw, SELLER_STATS.currency === 'GHS' ? 'GH' : 'TZ')}
            </p>

            <div className="flex items-center gap-4 mt-3">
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
                <p className="text-white font-display font-bold text-sm">-GHS {SELLER_STATS.commissionPaid}</p>
              </div>
            </div>

            <Button
              onClick={handlePayout}
              loading={payoutLoading}
              variant="secondary"
              className="mt-4 shadow-btn-gold"
            >
              Request Payout
            </Button>
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: 'Total Orders', value: SELLER_STATS.totalOrders },
            { label: 'Pending', value: SELLER_STATS.pendingOrders, accent: true },
            { label: 'Completed', value: SELLER_STATS.completedOrders },
          ].map(stat => (
            <div key={stat.label} className="bg-white rounded-2xl shadow-card border border-sand-100 p-3 text-center">
              <p className={cn('font-display font-bold text-2xl', stat.accent ? 'text-terra-500' : 'text-ink')}>
                {stat.value}
              </p>
              <p className="text-[10px] text-ink-muted mt-0.5">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex bg-sand-100 rounded-xl p-1">
          {['products', 'orders'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                'flex-1 py-2 rounded-lg text-sm font-semibold transition-all',
                activeTab === tab ? 'bg-white text-ink shadow-card' : 'text-ink-muted hover:text-ink'
              )}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {activeTab === 'products' && (
          <>
            <div className="space-y-2">
              {products.map(p => (
                <div key={p.id} className="bg-white rounded-2xl shadow-card border border-sand-100 p-3 flex items-center gap-3">
                  <img src={p.image} alt={p.title} className="h-14 w-14 rounded-xl object-cover flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-ink text-sm truncate">{p.title}</p>
                    <p className="text-xs text-ink-muted mt-0.5">{p.sales} sold · {p.stock} in stock</p>
                    <p className="text-terra-500 font-display font-bold text-sm mt-0.5">GHS {p.price.toLocaleString()}</p>
                  </div>
                  <button className="h-8 w-8 rounded-lg border border-sand-200 flex items-center justify-center text-ink-muted hover:bg-sand-50 flex-shrink-0">
                    <svg viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5">
                      <path d="M11 2l3 3-9 9H2v-3L11 2z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>

            {/* FAB */}
            <button
              onClick={() => setShowAddProduct(true)}
              className="fixed bottom-24 right-6 h-14 w-14 rounded-full bg-terra-500 text-white shadow-btn flex items-center justify-center hover:bg-terra-600 active:scale-95 transition-all z-30"
            >
              <svg viewBox="0 0 20 20" fill="none" className="h-6 w-6">
                <path d="M10 4v12M4 10h12" stroke="white" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </>
        )}

        {activeTab === 'orders' && (
          <div className="space-y-2">
            {SELLER_ORDERS.map(order => {
              const statusInfo = STATUS_LABELS[order.status] || STATUS_LABELS.held
              return (
                <div key={order.id} className="bg-white rounded-2xl shadow-card border border-sand-100 p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-medium text-ink text-sm">{order.buyer}</p>
                      <p className="text-xs text-ink-muted mt-0.5">{order.product}</p>
                      <p className="text-[10px] text-ink-light mt-1">
                        {new Date(order.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}
                      </p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="font-display font-bold text-terra-500 text-sm">GHS {order.grossAmount.toFixed(2)}</p>
                      <p className="text-[10px] text-ink-light">net: GHS {(order.grossAmount * 0.95).toFixed(2)}</p>
                      <span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-full mt-1 inline-block', statusInfo.color)}>
                        {statusInfo.label}
                      </span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {showAddProduct && (
        <AddProductDrawer
          onClose={() => setShowAddProduct(false)}
          onAdd={handleAddProduct}
        />
      )}
    </AppShell>
  )
}
