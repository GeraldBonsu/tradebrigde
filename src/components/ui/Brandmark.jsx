import { tk } from '../../lib/tokens';

export function Brandmark({ size = 40, mono = false, color, accent, cap = true }) {
  const c = color || (mono ? tk.ink : tk.teal);
  const a = accent || tk.accent;
  return (
    <svg width={size} height={size} viewBox="0 0 130 124" fill="none" aria-label="TradeBridge">
      <path d="M 25 70 Q 25 24 65 24 Q 105 24 105 70" stroke={c} strokeWidth={13} fill="none" strokeLinecap="round" />
      <rect x="17" y="66" width="15" height="48" rx="3.5" fill={c} />
      <rect x="98" y="66" width="15" height="48" rx="3.5" fill={c} />
      <rect x="9" y="112" width="112" height="7" rx="3" fill={c} />
      {cap && <path d="M 51 6 L 79 6 L 79 28 Q 79 40 65 46 Q 51 40 51 28 Z" fill={mono ? c : a} />}
    </svg>
  );
}

export function Wordmark({ size = 22, color, light = false }) {
  const c = light ? tk.cream : (color || tk.teal);
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: size * 0.42 }}>
      <Brandmark size={size * 1.7} color={c} accent={light ? 'rgba(255,255,255,0.85)' : tk.accent} />
      <span style={{
        fontFamily: '"Geist", sans-serif', fontWeight: 600, fontSize: size,
        letterSpacing: -0.7, color: c,
      }}>TradeBridge</span>
    </div>
  );
}

export function TrustShield({ size = 64, variant = 'lock', tone = 'teal', animate = false }) {
  const fill = tone === 'amber' ? tk.accent : tone === 'success' ? tk.success : tk.teal;
  const gradEnd = tone === 'amber' ? tk.accentDark : tone === 'success' ? '#13643F' : tk.tealDeep;
  const gradId = `shg-${tone}-${size}`;

  return (
    <div style={{
      width: size, height: size, position: 'relative',
      animation: animate ? 'tb-pop .5s cubic-bezier(.2,1.1,.5,1) both' : 'none',
    }}>
      <svg width={size} height={size} viewBox="0 0 64 72" fill="none">
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={fill} />
            <stop offset="1" stopColor={gradEnd} />
          </linearGradient>
        </defs>
        <path d="M32 2 L60 12 V34 C60 52 48 64 32 70 C16 64 4 52 4 34 V12 Z" fill={`url(#${gradId})`} />
        <path d="M32 2 L60 12 V34 C60 52 48 64 32 70 C16 64 4 52 4 34 V12 Z"
          fill="none" stroke="#fff" strokeOpacity="0.18" strokeWidth="1.4" />
        {variant === 'lock' && (
          <g>
            <path d="M25 31 V26 a7 7 0 0 1 14 0 V31" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" />
            <rect x="21" y="31" width="22" height="18" rx="4" fill="#fff" />
            <circle cx="32" cy="39" r="2.6" fill={fill} />
            <rect x="30.6" y="40" width="2.8" height="6" rx="1.4" fill={fill} />
          </g>
        )}
        {variant === 'check' && (
          <path
            d="M21 37 L29 45 L44 28" fill="none" stroke="#fff" strokeWidth="5"
            strokeLinecap="round" strokeLinejoin="round"
            style={animate ? { strokeDasharray: 60, strokeDashoffset: 60, animation: 'tb-draw .5s .22s ease forwards' } : {}}
          />
        )}
        {variant === 'shield' && (
          <path d="M32 18 L46 23 V35 C46 45 40 52 32 55 C24 52 18 45 18 35 V23 Z"
            fill="none" stroke="#fff" strokeWidth="3" />
        )}
      </svg>
    </div>
  );
}
