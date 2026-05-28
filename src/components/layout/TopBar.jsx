import { useNavigate } from 'react-router-dom'
import { cn } from '../../lib/cn'

export default function TopBar({ title, subtitle, back, right, transparent, className }) {
  const navigate = useNavigate()

  return (
    <header
      className={cn(
        'flex items-center h-14 px-4 gap-3 sticky top-0 z-30',
        !transparent && 'bg-sand-50 border-b border-sand-200',
        className
      )}
    >
      {back && (
        <button
          onClick={() => navigate(-1)}
          className="flex items-center justify-center h-9 w-9 rounded-xl bg-white border border-sand-200 shadow-card flex-shrink-0 hover:bg-sand-50 active:scale-95 transition-all"
        >
          <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4 text-ink">
            <path d="M12.5 4L7 10l5.5 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      )}

      <div className="flex-1 min-w-0">
        {title && (
          <h1 className={cn('font-display font-bold text-ink leading-none', subtitle ? 'text-base' : 'text-lg')}>
            {title}
          </h1>
        )}
        {subtitle && <p className="text-xs text-ink-muted mt-0.5">{subtitle}</p>}
      </div>

      {right && <div className="flex items-center gap-2 flex-shrink-0">{right}</div>}
    </header>
  )
}
