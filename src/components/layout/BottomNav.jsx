import { useNavigate, useLocation } from 'react-router-dom';
import { tk, SANS } from '../../lib/tokens';

const TABS = [
  {
    id: 'home',
    label: 'Home',
    href: '/seller',
    icon: (active) => (
      <svg viewBox="0 0 24 24" fill="none" width="24" height="24">
        <path d="M3 12L12 3l9 9" stroke="currentColor" strokeWidth={active ? 2.2 : 1.5} strokeLinecap="round" strokeLinejoin="round" />
        <path d="M5 10v9a1 1 0 001 1h4v-5h4v5h4a1 1 0 001-1v-9" stroke="currentColor" strokeWidth={active ? 2.2 : 1.5} strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 'transactions',
    label: 'Orders',
    href: '/seller/order',
    icon: (active) => (
      <svg viewBox="0 0 24 24" fill="none" width="24" height="24">
        <rect x="4" y="4" width="16" height="16" rx="3" stroke="currentColor" strokeWidth={active ? 2.2 : 1.5} />
        <path d="M8 9h8M8 13h6M8 17h4" stroke="currentColor" strokeWidth={active ? 2.2 : 1.5} strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'profile',
    label: 'Profile',
    href: '/profile',
    icon: (active) => (
      <svg viewBox="0 0 24 24" fill="none" width="24" height="24">
        <circle cx="12" cy="8.5" r="3.8" stroke="currentColor" strokeWidth={active ? 2.2 : 1.5} />
        <path d="M5 20c1.2-3.6 4-5.3 7-5.3s5.8 1.7 7 5.3" stroke="currentColor" strokeWidth={active ? 2.2 : 1.5} strokeLinecap="round" />
      </svg>
    ),
  },
];

function isActive(href, pathname) {
  if (href === '/seller') return pathname === '/seller' || pathname === '/';
  return pathname.startsWith(href);
}

export default function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <nav style={{
      position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)',
      width: '100%', maxWidth: 430, zIndex: 40,
      background: tk.cream,
      borderTop: '1px solid ' + tk.line2,
      boxShadow: '0 -4px 20px rgba(16,32,30,0.08)',
      paddingBottom: 'max(0px, env(safe-area-inset-bottom))',
    }}>
      <div style={{ display: 'flex', alignItems: 'stretch' }}>
        {TABS.map((tab) => {
          const active = isActive(tab.href, location.pathname);
          return (
            <button
              key={tab.id}
              onClick={() => navigate(tab.href)}
              style={{
                flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center',
                justifyContent: 'center', gap: 4, paddingTop: 10, paddingBottom: 8,
                minHeight: 56, background: 'none', border: 'none', cursor: 'pointer',
                color: active ? tk.teal : tk.ink3,
                WebkitTapHighlightColor: 'transparent',
                fontFamily: SANS,
              }}
            >
              {tab.icon(active)}
              <span style={{ fontSize: 10, fontWeight: active ? 600 : 500, letterSpacing: -0.1 }}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
