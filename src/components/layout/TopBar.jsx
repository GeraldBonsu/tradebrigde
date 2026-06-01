import { useNavigate } from 'react-router-dom';
import { tk, SANS } from '../../lib/tokens';

export default function TopBar({ title, subtitle, back, right, transparent }) {
  const navigate = useNavigate();
  return (
    <header style={{
      display: 'flex', alignItems: 'center', height: 56, padding: '0 16px', gap: 12,
      position: 'sticky', top: 0, zIndex: 30,
      background: transparent ? 'transparent' : tk.cream,
      borderBottom: transparent ? 'none' : '1px solid ' + tk.line2,
      fontFamily: SANS,
    }}>
      {back && (
        <button
          onClick={() => navigate(-1)}
          style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            height: 38, width: 38, borderRadius: 12, flexShrink: 0, cursor: 'pointer',
            border: '1px solid ' + tk.line, background: tk.paper, color: tk.ink,
          }}
        >
          <svg viewBox="0 0 24 24" fill="none" width="20" height="20">
            <path d="M15 6l-6 6 6 6" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      )}
      <div style={{ flex: 1, minWidth: 0 }}>
        {title && (
          <h1 style={{
            fontWeight: 600, fontSize: subtitle ? 16 : 18, color: tk.ink,
            letterSpacing: -0.4, lineHeight: 1, whiteSpace: 'nowrap',
            overflow: 'hidden', textOverflow: 'ellipsis',
          }}>
            {title}
          </h1>
        )}
        {subtitle && <p style={{ fontSize: 12, color: tk.ink3, marginTop: 1 }}>{subtitle}</p>}
      </div>
      {right && <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>{right}</div>}
    </header>
  );
}
