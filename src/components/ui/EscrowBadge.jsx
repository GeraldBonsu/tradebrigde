import { cn } from '../../lib/cn'

function ShieldCheck({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M12 2L4 6v6c0 5.25 3.25 10.15 8 11.5C16.75 22.15 20 17.25 20 12V6L12 2z"
        fill="currentColor"
        opacity="0.15"
      />
      <path
        d="M12 2L4 6v6c0 5.25 3.25 10.15 8 11.5C16.75 22.15 20 17.25 20 12V6L12 2z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M9 12l2 2 4-4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function EscrowBadge({ variant = 'pill', className }) {
  if (variant === 'pill') {
    return (
      <span
        className={cn(
          'inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-terra-50 text-terra-600 border border-terra-100 text-xs font-medium',
          className
        )}
      >
        <ShieldCheck className="h-3 w-3" />
        Escrow Protected
      </span>
    )
  }

  if (variant === 'banner') {
    return (
      <div
        className={cn(
          'flex items-center gap-3 px-4 py-3 bg-terra-50 border border-terra-100 rounded-2xl',
          className
        )}
      >
        <ShieldCheck className="h-8 w-8 text-terra-500 flex-shrink-0" />
        <div>
          <p className="text-sm font-semibold text-terra-700 font-display">Escrow Protection</p>
          <p className="text-xs text-terra-600 mt-0.5 leading-relaxed">
            Your payment is held safely until you confirm delivery
          </p>
        </div>
      </div>
    )
  }

  if (variant === 'inline') {
    return (
      <div className={cn('flex items-center gap-2', className)}>
        <ShieldCheck className="h-5 w-5 text-terra-500 flex-shrink-0" />
        <span className="text-sm text-ink-muted">
          <span className="font-semibold text-terra-600">Escrow Protected</span> — funds released only after you confirm
        </span>
      </div>
    )
  }

  return null
}
