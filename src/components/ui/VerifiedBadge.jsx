import { cn } from '../../lib/cn'

export default function VerifiedBadge({ size = 'sm', className }) {
  if (size === 'icon') {
    return (
      <span
        title="Verified Seller"
        className={cn('inline-flex items-center justify-center h-4 w-4 rounded-full bg-forest-600', className)}
      >
        <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" fill="none">
          <path d="M2.5 6l2.5 2.5 4.5-5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    )
  }

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-forest-50 text-forest-700 border border-forest-100 font-medium',
        size === 'sm' ? 'text-xs' : 'text-sm',
        className
      )}
    >
      <svg viewBox="0 0 12 12" className="h-3 w-3 flex-shrink-0" fill="none">
        <circle cx="6" cy="6" r="5.5" fill="#1A5C2A" />
        <path d="M3 6l2.2 2.2 3.8-4.4" stroke="white" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      Verified
    </span>
  )
}
