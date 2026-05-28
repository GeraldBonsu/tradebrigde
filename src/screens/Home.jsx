import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import AppShell from '../components/layout/AppShell'
import ProductCard from '../components/ui/ProductCard'
import { CATEGORIES, PRODUCTS } from '../data/mockData'
import { cn } from '../lib/cn'

export default function Home() {
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('all')
  const [searchOpen, setSearchOpen] = useState(false)

  const filtered = useMemo(() => {
    return PRODUCTS.filter(p => {
      const matchCat = activeCategory === 'all' || p.category === activeCategory
      const q = searchQuery.toLowerCase().trim()
      const matchSearch = !q || p.title.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
      return matchCat && matchSearch
    })
  }, [activeCategory, searchQuery])

  return (
    <AppShell>
      {/* Header */}
      <header className="sticky top-0 z-30 bg-sand-50 border-b border-sand-200">
        {searchOpen ? (
          <div className="flex items-center gap-3 px-4 h-14">
            <button
              onClick={() => { setSearchOpen(false); setSearchQuery('') }}
              className="flex-shrink-0 text-ink-muted"
            >
              <svg viewBox="0 0 20 20" fill="none" className="h-5 w-5">
                <path d="M12.5 4L7 10l5.5 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <input
              autoFocus
              type="text"
              placeholder="Search products, categories..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="flex-1 bg-white border border-sand-200 rounded-xl px-3 h-9 text-sm text-ink placeholder:text-ink-light outline-none focus:border-terra-300 focus:ring-2 focus:ring-terra-100"
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} className="text-ink-light">
                <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
                  <path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z" />
                </svg>
              </button>
            )}
          </div>
        ) : (
          <div className="flex items-center justify-between px-4 h-14">
            <div>
              <h1 className="font-display font-bold text-xl text-ink leading-none">TradeBridge</h1>
              <p className="text-[11px] text-ink-muted mt-0.5">🇬🇭 Ghana · 🇹🇿 Tanzania</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setSearchOpen(true)}
                className="flex items-center justify-center h-9 w-9 rounded-xl bg-white border border-sand-200 shadow-card hover:bg-sand-50 active:scale-95 transition-all"
              >
                <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4 text-ink">
                  <circle cx="9" cy="9" r="5.5" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M13.5 13.5L17 17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </button>
              <button
                onClick={() => navigate('/orders')}
                className="flex items-center justify-center h-9 w-9 rounded-xl bg-white border border-sand-200 shadow-card hover:bg-sand-50 active:scale-95 transition-all relative"
              >
                <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4 text-ink">
                  <path d="M3 5h14M3 10h14M3 15h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
                <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-terra-500 text-white text-[9px] font-bold flex items-center justify-center">2</span>
              </button>
            </div>
          </div>
        )}

        {/* Category chips */}
        <div className="flex gap-2 px-4 pb-3 overflow-x-auto scrollbar-hide">
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={cn(
                'flex items-center gap-1.5 px-3 h-8 rounded-full text-sm font-medium whitespace-nowrap flex-shrink-0 transition-all duration-150 border',
                activeCategory === cat.id
                  ? 'bg-terra-500 text-white border-terra-500 shadow-btn'
                  : 'bg-white text-ink-muted border-sand-200 hover:border-terra-200 hover:text-terra-600'
              )}
            >
              <span>{cat.icon}</span>
              {cat.label}
            </button>
          ))}
        </div>
      </header>

      {/* Hero banner */}
      {activeCategory === 'all' && !searchQuery && (
        <div className="mx-4 mt-4 mb-2 rounded-3xl bg-gradient-to-br from-terra-500 to-terra-700 p-5 relative overflow-hidden grain">
          <div className="absolute inset-0 opacity-20" style={{ background: 'radial-gradient(circle at 80% 20%, #E8A020 0%, transparent 60%)' }} />
          <div className="relative">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-white/20 rounded-full text-white text-xs font-medium mb-2">
              🛡️ Escrow Protected
            </span>
            <h2 className="font-display font-bold text-white text-2xl leading-tight">
              Buy & sell with<br />confidence
            </h2>
            <p className="text-white/80 text-sm mt-1 leading-relaxed">
              Funds held safely until you confirm delivery.
            </p>
            <button
              onClick={() => navigate('/onboarding')}
              className="mt-3 inline-flex items-center gap-2 bg-white text-terra-600 font-semibold text-sm px-4 py-2 rounded-xl hover:bg-terra-50 active:scale-95 transition-all"
            >
              Start Selling
              <svg viewBox="0 0 16 16" fill="none" className="h-4 w-4">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>
      )}

      {/* Product grid */}
      <div className="px-4 py-4">
        {searchQuery && (
          <p className="text-sm text-ink-muted mb-3">
            {filtered.length} result{filtered.length !== 1 ? 's' : ''} for "<span className="text-ink font-medium">{searchQuery}</span>"
          </p>
        )}
        {!searchQuery && activeCategory !== 'all' && (
          <h2 className="font-display font-bold text-lg text-ink mb-3">
            {CATEGORIES.find(c => c.id === activeCategory)?.icon} {CATEGORIES.find(c => c.id === activeCategory)?.label}
          </h2>
        )}
        {!searchQuery && activeCategory === 'all' && (
          <h2 className="font-display font-bold text-lg text-ink mb-3">Featured Products</h2>
        )}

        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <span className="text-5xl mb-3">🔍</span>
            <p className="font-display font-semibold text-ink">No products found</p>
            <p className="text-sm text-ink-muted mt-1">Try a different search or category</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {filtered.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </AppShell>
  )
}
