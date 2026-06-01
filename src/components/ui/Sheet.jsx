import { tk } from '../../lib/tokens';

export function Sheet({ open, onClose, children, title }) {
  if (!open) return null;
  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, zIndex: 200, display: 'flex',
        flexDirection: 'column', justifyContent: 'flex-end',
        background: 'rgba(10,30,28,0.42)', backdropFilter: 'blur(2px)',
        animation: 'tb-rise .2s ease',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: tk.creamHi, borderRadius: '26px 26px 0 0',
          padding: '12px 20px 40px',
          boxShadow: '0 -10px 40px rgba(0,0,0,0.2)',
          animation: 'tb-rise .26s cubic-bezier(.2,.9,.3,1)',
        }}
      >
        <div style={{ width: 40, height: 5, borderRadius: 999, background: tk.line, margin: '0 auto 14px' }} />
        {title && (
          <div style={{ fontSize: 17, fontWeight: 600, color: tk.ink, marginBottom: 14, letterSpacing: -0.3 }}>
            {title}
          </div>
        )}
        {children}
      </div>
    </div>
  );
}
