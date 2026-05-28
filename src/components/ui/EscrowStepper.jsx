import { cn } from '../../lib/cn'

const STEPS = [
  {
    label: 'Paid',
    sublabel: 'Payment received',
    icon: (
      <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4">
        <rect x="2" y="5" width="16" height="12" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M2 9h16" stroke="currentColor" strokeWidth="1.5" />
        <path d="M5 13h3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: 'Held',
    sublabel: 'Funds secured',
    icon: (
      <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4">
        <rect x="5" y="9" width="10" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M7 9V7a3 3 0 016 0v2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: 'Delivered',
    sublabel: 'Item on its way',
    icon: (
      <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4">
        <path d="M2 7l8-4 8 4v8l-8 4-8-4V7z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M10 3v14M2 7l8 4 8-4" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    label: 'Released',
    sublabel: 'Funds to seller',
    icon: (
      <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4">
        <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.5" />
        <path d="M6.5 10l2.5 2.5 4.5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
]

export default function EscrowStepper({ currentStep = 0, compact = false }) {
  return (
    <div className={cn('flex items-center w-full', compact ? 'gap-0' : 'gap-0')}>
      {STEPS.map((step, i) => {
        const completed = i < currentStep
        const active = i === currentStep
        const upcoming = i > currentStep

        return (
          <div key={i} className="flex items-center flex-1 min-w-0">
            <div className="flex flex-col items-center flex-shrink-0">
              <div
                className={cn(
                  'flex items-center justify-center rounded-full transition-all duration-300',
                  compact ? 'h-8 w-8' : 'h-10 w-10',
                  completed && 'bg-forest-600 text-white',
                  active && 'bg-terra-500 text-white ring-4 ring-terra-100',
                  upcoming && 'bg-sand-100 text-ink-light border border-sand-200'
                )}
              >
                {completed ? (
                  <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4">
                    <path d="M4 10l4.5 4.5 7.5-9" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ) : (
                  step.icon
                )}
              </div>
              {!compact && (
                <div className="mt-1.5 text-center">
                  <p className={cn('text-xs font-semibold font-display leading-none', active ? 'text-terra-600' : completed ? 'text-forest-700' : 'text-ink-light')}>
                    {step.label}
                  </p>
                  <p className="text-[10px] text-ink-light mt-0.5 whitespace-nowrap">{step.sublabel}</p>
                </div>
              )}
            </div>
            {i < STEPS.length - 1 && (
              <div className={cn('flex-1 h-0.5 mx-1 transition-all duration-300', i < currentStep ? 'bg-forest-600' : 'bg-sand-200')} />
            )}
          </div>
        )
      })}
    </div>
  )
}
