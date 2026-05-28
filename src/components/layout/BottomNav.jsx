import { useNavigate, useLocation } from 'react-router-dom'
import { cn } from '../../lib/cn'

const TABS = [
  {
    id: 'browse',
    label: 'Browse',
    href: '/',
    icon: (active) => (
      <svg viewBox="0 0 24 24" fill={active ? 'none' : 'none'} className="h-6 w-6">
        <circle cx="11" cy="11" r="7.5" stroke="currentColor" strokeWidth={active ? 2 : 1.5} />
        <path d="M17 17l3.5 3.5" stroke="currentColor" strokeWidth={active ? 2 : 1.5} strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'orders',
    label: 'Orders',
    href: '/orders',
    icon: (active) => (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
        <rect x="4" y="4" width="16" height="16" rx="3" stroke="currentColor" strokeWidth={active ? 2 : 1.5} />
        <path d="M8 9h8M8 13h6M8 17h4" stroke="currentColor" strokeWidth={active ? 2 : 1.5} strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'sell',
    label: 'Sell',
    href: '/sell',
    icon: (active) => (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
        <rect x="3" y="3" width="18" height="18" rx="4" stroke="currentColor" strokeWidth={active ? 2 : 1.5} />
        <path d="M12 8v8M8 12h8" stroke="currentColor" strokeWidth={active ? 2 : 1.5} strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'profile',
    label: 'Profile',
    href: '/profile',
    icon: (active) => (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
        <circle cx="12" cy="8" r="3.5" stroke="currentColor" strokeWidth={active ? 2 : 1.5} />
        <path d="M5 20c0-3.87 3.13-7 7-7s7 3.13 7 7" stroke="currentColor" strokeWidth={active ? 2 : 1.5} strokeLinecap="round" />
      </svg>
    ),
  },
]

function isActive(href, pathname) {
  if (href === '/') return pathname === '/' || pathname === ''
  return pathname.startsWith(href)
}

export default function BottomNav() {
  const navigate = useNavigate()
  const location = useLocation()

  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-40 bg-white border-t border-sand-200 shadow-bottom safe-bottom">
      <div className="flex items-stretch">
        {TABS.map((tab) => {
          const active = isActive(tab.href, location.pathname)
          return (
            <button
              key={tab.id}
              onClick={() => navigate(tab.href)}
              className={cn(
                'flex-1 flex flex-col items-center justify-center gap-1 pt-2 pb-1 min-h-[56px] transition-colors duration-150',
                active ? 'text-terra-500' : 'text-ink-light hover:text-ink-muted'
              )}
            >
              {tab.icon(active)}
              <span
                className={cn(
                  'text-[10px] font-medium leading-none',
                  active ? 'text-terra-500' : 'text-ink-light'
                )}
              >
                {tab.label}
              </span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
