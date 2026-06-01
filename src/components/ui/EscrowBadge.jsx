import { tk } from '../../lib/tokens';

function ShieldIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M12 2.5l8 3v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10v-6z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
    </svg>
  );
}

export default function EscrowBadge({ size = 'md', tone = 'teal' }) {
  const sm = size === 'sm';
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: sm ? 6 : 8,
      background: tone === 'light' ? 'rgba(255,255,255,0.14)' : tk.tealSoft,
      color: tone === 'light' ? tk.cream : tk.teal,
      padding: sm ? '5px 11px 5px 8px' : '7px 14px 7px 10px',
      borderRadius: 999, fontWeight: 600, fontSize: sm ? 12 : 13.5, letterSpacing: -0.1,
    }}>
      <ShieldIcon size={sm ? 14 : 16} />
      Escrow Protected
    </span>
  );
}
