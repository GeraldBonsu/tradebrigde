import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import AppShell from '../components/layout/AppShell'
import Button from '../components/ui/Button'
import RatingStars from '../components/ui/RatingStars'
import VerifiedBadge from '../components/ui/VerifiedBadge'
import EscrowBadge from '../components/ui/EscrowBadge'
import Avatar from '../components/ui/Avatar'
import { useApp } from '../context/AppContext'
import { formatCurrency } from '../lib/locale'

export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { getProduct, getSeller } = useApp()
  const [imgIdx, setImgIdx] = useState(0)

  const product = getProduct(id)
  if (!product) {
    return (
      <AppShell>
        <div className="flex flex-col items-center justify-center min-h-screen gap-3">
          <span className="text-5xl">😕</span>
          <p className="font-display font-bold text-ink">Product not found</p>
          <Button onClick={() => navigate('/')} variant="outline">Go Back</Button>
        </div>
      </AppShell>
    )
  }

  const seller = getSeller(product.sellerId)
  const price = formatCurrency(product.price, product.country)

  return (
    <AppShell>
      {/* Back button floating */}
      <div className="sticky top-0 z-30 px-4 pt-4 flex justify-between pointer-events-none">
        <button
          onClick={() => navigate(-1)}
          className="pointer-events-auto flex items-center justify-center h-9 w-9 rounded-xl bg-white/90 backdrop-blur border border-sand-200 shadow-card hover:bg-white active:scale-95 transition-all"
        >
          <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4 text-ink">
            <path d="M12.5 4L7 10l5.5 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <button className="pointer-events-auto flex items-center justify-center h-9 w-9 rounded-xl bg-white/90 backdrop-blur border border-sand-200 shadow-card hover:bg-white active:scale-95 transition-all">
          <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4 text-ink">
            <path d="M8 4l7 6-7 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M15 10H4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      {/* Image gallery */}
      <div className="-mt-14 relative bg-sand-100" style={{ aspectRatio: '4/5', maxHeight: 380 }}>
        <img
          src={product.images[imgIdx]}
          alt={product.title}
          loading="lazy"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-sand-50 via-transparent to-transparent opacity-80" />

        {/* Dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5">
          {product.images.map((_, i) => (
            <button
              key={i}
              onClick={() => setImgIdx(i)}
              className={`rounded-full transition-all duration-200 ${i === imgIdx ? 'w-5 h-2 bg-terra-500' : 'w-2 h-2 bg-white/60'}`}
            />
          ))}
        </div>

        {/* Thumbnail strip */}
        {product.images.length > 1 && (
          <div className="absolute bottom-12 right-3 flex flex-col gap-1.5">
            {product.images.map((img, i) => (
              <button
                key={i}
                onClick={() => setImgIdx(i)}
                className={`h-12 w-12 rounded-lg overflow-hidden border-2 transition-all ${i === imgIdx ? 'border-terra-500 scale-105' : 'border-white/60'}`}
              >
                <img src={img} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="px-4 -mt-4 pb-6">
        {/* Price + Stock */}
        <div className="flex items-start justify-between gap-2 mb-2">
          <p className="font-display font-bold text-3xl text-terra-500">{price}</p>
          <span className="text-xs text-ink-muted bg-sand-100 px-2 py-1 rounded-lg mt-1">
            {product.stock} in stock
          </span>
        </div>

        {/* Title */}
        <h1 className="font-display font-bold text-xl text-ink leading-snug">{product.title}</h1>

        {/* Rating */}
        <div className="mt-2">
          <RatingStars rating={product.rating} count={product.reviewCount} size="md" />
        </div>

        {/* Seller card */}
        {seller && (
          <div className="mt-4 flex items-center gap-3 p-3 bg-white rounded-2xl border border-sand-200 shadow-card">
            <Avatar name={seller.name} size="md" />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5">
                <p className="font-semibold text-ink text-sm truncate">{seller.shopName}</p>
                {seller.verified && <VerifiedBadge size="icon" />}
              </div>
              <p className="text-xs text-ink-muted mt-0.5">{seller.city}, {seller.country === 'GH' ? '🇬🇭 Ghana' : '🇹🇿 Tanzania'}</p>
            </div>
            <div className="text-right flex-shrink-0">
              <RatingStars rating={seller.rating} size="sm" />
              <p className="text-[10px] text-ink-light mt-0.5">{seller.totalSales} sales</p>
            </div>
          </div>
        )}

        {/* Description */}
        <div className="mt-4">
          <h3 className="font-display font-semibold text-ink mb-1.5">About this item</h3>
          <p className="text-sm text-ink-muted leading-relaxed">{product.description}</p>
        </div>

        {/* Escrow banner */}
        <EscrowBadge variant="banner" className="mt-4" />

        {/* Buy CTA */}
        <Button
          onClick={() => navigate(`/checkout/${product.id}`)}
          size="lg"
          className="w-full mt-4"
        >
          <svg viewBox="0 0 20 20" fill="none" className="h-5 w-5 flex-shrink-0">
            <path d="M10 2L3 6v5c0 4.375 2.708 8.458 7 9.583C14.292 19.458 17 15.375 17 11V6L10 2z"
              fill="white" opacity="0.2" />
            <path d="M10 2L3 6v5c0 4.375 2.708 8.458 7 9.583C14.292 19.458 17 15.375 17 11V6L10 2z"
              stroke="white" strokeWidth="1.5" strokeLinejoin="round" />
            <path d="M7 10l2 2 4-4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Buy with Escrow Protection
        </Button>

        {/* Escrow fee note */}
        <p className="text-center text-xs text-ink-light mt-2">
          Total includes 5% escrow service fee · Auto-released after 72h
        </p>

        {/* Reviews */}
        {product.reviews?.length > 0 && (
          <div className="mt-6">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-display font-semibold text-ink">Reviews</h3>
              <RatingStars rating={product.rating} count={product.reviewCount} />
            </div>
            <div className="flex flex-col gap-3">
              {product.reviews.map(review => (
                <div key={review.id} className="bg-white rounded-2xl p-4 shadow-card border border-sand-100">
                  <div className="flex items-center justify-between mb-1.5">
                    <p className="font-medium text-sm text-ink">{review.reviewer}</p>
                    <RatingStars rating={review.rating} size="sm" />
                  </div>
                  <p className="text-sm text-ink-muted leading-relaxed">{review.comment}</p>
                  <p className="text-[10px] text-ink-light mt-1.5">
                    {new Date(review.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </AppShell>
  )
}
