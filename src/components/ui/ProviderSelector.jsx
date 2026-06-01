import { tk, SANS } from '../../lib/tokens';

export function ProviderLogo({ p, size = 40 }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: size * 0.28,
      background: p.bg, color: p.fg,
      display: 'grid', placeItems: 'center',
      fontWeight: 800, fontSize: size * 0.36, flexShrink: 0,
      letterSpacing: -0.5, fontFamily: SANS,
      boxShadow: 'inset 0 0 0 1px rgba(0,0,0,0.05)',
    }}>
      {p.mono}
    </div>
  );
}

export function ProviderSelector({ providers, value, onChange }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {providers.map(p => {
        const sel = value === p.id;
        return (
          <button
            key={p.id}
            onClick={() => onChange(p.id)}
            style={{
              display: 'flex', alignItems: 'center', gap: 13,
              padding: '12px 14px', borderRadius: 15,
              background: sel ? tk.tealSoft : tk.paper,
              cursor: 'pointer',
              border: '1.5px solid ' + (sel ? tk.teal : tk.line),
              textAlign: 'left', transition: 'all .14s', width: '100%',
            }}
          >
            <ProviderLogo p={p} size={42} />
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600, fontSize: 15.5, color: tk.ink, letterSpacing: -0.2 }}>{p.name}</div>
              <div style={{ fontSize: 12.5, color: tk.ink3 }}>{p.tag}</div>
            </div>
            <span style={{
              width: 22, height: 22, borderRadius: 999,
              border: '2px solid ' + (sel ? tk.teal : tk.line),
              background: sel ? tk.teal : 'transparent',
              display: 'grid', placeItems: 'center',
            }}>
              {sel && (
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
                  <path d="M5 13l4 4 10-11" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
}
