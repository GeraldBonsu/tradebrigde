import { tk, SANS } from '../../lib/tokens';

export function Screen({ children, bg, footer, pad = true, scrollable = true }) {
  return (
    <div style={{ minHeight: '100dvh', display: 'flex', flexDirection: 'column', background: bg || tk.cream, position: 'relative' }}>
      <div style={{
        flex: 1,
        overflowY: scrollable ? 'auto' : 'hidden',
        scrollbarWidth: 'none',
        paddingLeft: pad ? 18 : 0,
        paddingRight: pad ? 18 : 0,
        paddingBottom: footer ? 8 : 34,
      }}>
        {children}
      </div>
      {footer && (
        <div style={{
          padding: '12px 18px',
          paddingBottom: 'max(30px, calc(30px + env(safe-area-inset-bottom)))',
          background: bg || tk.cream,
          borderTop: '1px solid ' + tk.line2,
          boxShadow: '0 -8px 20px -12px rgba(16,32,30,0.12)',
          flexShrink: 0,
        }}>
          {footer}
        </div>
      )}
    </div>
  );
}

export function ScreenHeader({ title, onBack, trailing, sub }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 10,
      padding: '10px 0 12px',
      fontFamily: SANS,
    }}>
      {onBack ? (
        <button
          onClick={onBack}
          style={{
            width: 38, height: 38, borderRadius: 12, flexShrink: 0,
            border: '1px solid ' + tk.line, background: tk.paper,
            color: tk.ink, display: 'grid', placeItems: 'center', cursor: 'pointer',
          }}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path d="M15 6l-6 6 6 6" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      ) : <div style={{ width: 2 }} />}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{
          fontSize: 18, fontWeight: 600, letterSpacing: -0.4, color: tk.ink,
          whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
        }}>{title}</div>
        {sub && <div style={{ fontSize: 12.5, color: tk.ink3, marginTop: 1 }}>{sub}</div>}
      </div>
      {trailing}
    </div>
  );
}

export function SectionLabel({ children, style }) {
  return (
    <div style={{
      fontSize: 12.5, fontWeight: 600, color: tk.ink3,
      textTransform: 'uppercase', letterSpacing: 0.6, ...style,
    }}>
      {children}
    </div>
  );
}

export function Card({ children, style, pad = 16, onClick }) {
  return (
    <div
      onClick={onClick}
      style={{
        background: tk.paper, borderRadius: 18, border: '1px solid ' + tk.line,
        padding: pad, boxShadow: '0 1px 2px rgba(16,32,30,0.04)',
        cursor: onClick ? 'pointer' : 'default',
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export function StatusPill({ status, size = 'md' }) {
  const statuses = {
    awaiting:  { label: 'Awaiting payment', tone: 'neutral' },
    paid_held: { label: 'Paid — held', tone: 'amber' },
    released:  { label: 'Released', tone: 'success' },
    disputed:  { label: 'Disputed', tone: 'danger' },
    expired:   { label: 'Expired', tone: 'neutral' },
    cancelled: { label: 'Cancelled', tone: 'neutral' },
  };
  const m = statuses[status] || statuses.awaiting;
  const toneMap = {
    neutral: { fg: tk.ink2, bg: '#F0EDE4', dot: tk.ink3 },
    amber:   { fg: tk.accentInk, bg: tk.accentSoft, dot: tk.accent },
    success: { fg: '#13643F', bg: tk.successSoft, dot: tk.success },
    danger:  { fg: tk.danger, bg: tk.dangerSoft, dot: tk.danger },
  };
  const map = toneMap[m.tone];
  const sm = size === 'sm';
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      background: map.bg, color: map.fg,
      fontSize: sm ? 11.5 : 13, fontWeight: 600,
      padding: sm ? '3px 9px 3px 7px' : '5px 12px 5px 9px',
      borderRadius: 999, letterSpacing: -0.1, whiteSpace: 'nowrap',
    }}>
      <span style={{
        width: sm ? 6 : 7, height: sm ? 6 : 7, borderRadius: 999, background: map.dot,
        animation: status === 'paid_held' ? 'tb-pulse 1.8s infinite' : 'none',
        flexShrink: 0,
      }} />
      {m.label}
    </span>
  );
}

export function PhotoSlot({ h = 150, label = 'product photo', icon = true, r = 16 }) {
  return (
    <div style={{
      height: h, borderRadius: r, position: 'relative', overflow: 'hidden',
      background: `repeating-linear-gradient(135deg, ${tk.tealSoft} 0 12px, ${tk.creamHi} 12px 24px)`,
      border: '1px solid ' + tk.tealLine,
      display: 'grid', placeItems: 'center',
    }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, color: tk.teal, opacity: 0.7 }}>
        {icon && (
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
            <path d="M4 8h3l1.5-2.2h7L17 8h3a1.5 1.5 0 0 1 1.5 1.5V18A1.5 1.5 0 0 1 20 19.5H4A1.5 1.5 0 0 1 2.5 18V9.5A1.5 1.5 0 0 1 4 8z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
            <circle cx="12" cy="13" r="3.4" stroke="currentColor" strokeWidth="2"/>
          </svg>
        )}
        <span style={{ fontSize: 11.5, letterSpacing: 0.3, fontFamily: '"Geist Mono", monospace' }}>{label}</span>
      </div>
    </div>
  );
}

export function VerifiedChip({ size = 'md' }) {
  const sm = size === 'sm';
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, color: tk.teal, fontSize: sm ? 12 : 13, fontWeight: 600 }}>
      <svg width={sm ? 14 : 16} height={sm ? 14 : 16} viewBox="0 0 24 24" fill="none">
        <path d="M12 2l2.4 1.8 3 .2.9 2.9 2.2 2-1 2.8 1 2.8-2.2 2-.9 2.9-3 .2L12 22l-2.4-1.8-3-.2-.9-2.9-2.2-2 1-2.8-1-2.8 2.2-2 .9-2.9 3-.2z" fill={tk.teal}/>
        <path d="M8.5 12.2l2.3 2.3 4.6-4.8" stroke="#fff" strokeWidth="2.1" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
      Verified
    </span>
  );
}
