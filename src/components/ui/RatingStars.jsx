import { cn } from '../../lib/cn'

export default function RatingStars({ rating = 0, count, size = 'sm', className }) {
  const full = Math.floor(rating)
  const half = rating % 1 >= 0.5

  return (
    <span className={cn('inline-flex items-center gap-1', className)}>
      <span className={cn('flex items-center', size === 'sm' ? 'gap-0.5' : 'gap-1')}>
        {Array.from({ length: 5 }, (_, i) => {
          const filled = i < full
          const isHalf = !filled && i === full && half
          return (
            <svg
              key={i}
              viewBox="0 0 16 16"
              className={cn(size === 'sm' ? 'h-3 w-3' : 'h-4 w-4')}
              fill={filled ? '#E8A020' : isHalf ? 'url(#half)' : 'none'}
              stroke={filled || isHalf ? '#E8A020' : '#D4B592'}
              strokeWidth="1.5"
            >
              {isHalf && (
                <defs>
                  <linearGradient id="half">
                    <stop offset="50%" stopColor="#E8A020" />
                    <stop offset="50%" stopColor="none" />
                  </linearGradient>
                </defs>
              )}
              <path d="M8 1l1.85 3.75L14 5.4l-3 2.92.71 4.13L8 10.4l-3.71 2.05L5 8.32 2 5.4l4.15-.65z" />
            </svg>
          )
        })}
      </span>
      {rating > 0 && (
        <span className={cn('font-medium text-ink-soft', size === 'sm' ? 'text-xs' : 'text-sm')}>
          {rating.toFixed(1)}
          {count != null && (
            <span className="font-normal text-ink-light ml-0.5">({count})</span>
          )}
        </span>
      )}
    </span>
  )
}
