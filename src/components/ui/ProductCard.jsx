import { useNavigate } from 'react-router-dom'
import { formatCurrency } from '../../lib/locale'
import { cn } from '../../lib/cn'
import RatingStars from './RatingStars'
import VerifiedBadge from './VerifiedBadge'
import EscrowBadge from './EscrowBadge'
import { SELLERS } from '../../data/mockData'

export default function ProductCard({ product, className }) {
  const navigate = useNavigate()
  const seller = SELLERS.find(s => s.id === product.sellerId)

  return (
    <button
      onClick={() => navigate(`/product/${product.id}`)}
      className={cn(
        'group w-full text-left bg-white rounded-2xl shadow-card overflow-hidden',
        'hover:shadow-card-hover transition-shadow duration-200 active:scale-[0.98] transition-transform',
        className
      )}
    >
      <div className="relative overflow-hidden" style={{ aspectRatio: '4/5' }}>
        <img
          src={product.images[0]}
          alt={product.title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        <div className="absolute bottom-2 left-2">
          <EscrowBadge variant="pill" />
        </div>
        {product.stock <= 5 && (
          <div className="absolute top-2 right-2 bg-terra-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
            Only {product.stock} left
          </div>
        )}
      </div>

      <div className="p-3">
        <p className="text-terra-500 font-display font-bold text-base leading-none">
          {formatCurrency(product.price, product.country)}
        </p>
        <p className="text-ink font-medium text-sm mt-1 leading-snug line-clamp-2">
          {product.title}
        </p>
        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center gap-1 min-w-0">
            <span className="text-xs text-ink-muted truncate">{seller?.shopName}</span>
            {seller?.verified && <VerifiedBadge size="icon" />}
          </div>
          <RatingStars rating={product.rating} size="sm" />
        </div>
      </div>
    </button>
  )
}
