import { tk } from '../../lib/tokens';
import { fmtMoney, FEE_RATE } from '../../data/mockData';

export function FeeBreakdown({ market, amount, role = 'buyer' }) {
  const fee = Math.round(amount * FEE_RATE * 100) / 100;
  const total = role === 'buyer' ? amount + fee : amount - fee;

  const row = (label, val, opts = {}) => (
    <div style={{
      display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
      padding: opts.total ? '13px 0 0' : '7px 0',
      borderTop: opts.total ? '1px dashed ' + tk.line : 'none',
    }}>
      <span style={{
        fontSize: opts.total ? 15 : 14, color: opts.total ? tk.ink : tk.ink2,
        fontWeight: opts.total ? 600 : 500, display: 'inline-flex', alignItems: 'center', gap: 6,
      }}>
        {label}
        {opts.badge}
      </span>
      <span className="tnum" style={{
        fontSize: opts.total ? 18 : 14.5, fontWeight: opts.total ? 700 : 600,
        color: opts.total ? tk.teal : tk.ink, letterSpacing: -0.3,
      }}>
        {market.symbol}{fmtMoney(val)}
      </span>
    </div>
  );

  return (
    <div>
      {row(role === 'buyer' ? 'Item amount' : 'Buyer pays', amount)}
      {row('TradeBridge escrow fee', fee, {
        badge: (
          <span style={{
            background: tk.tealSoft, color: tk.teal, fontSize: 11,
            fontWeight: 700, padding: '1px 6px', borderRadius: 6,
          }}>2%</span>
        ),
      })}
      {role === 'seller' && (
        <div style={{ fontSize: 11.5, color: tk.ink3, marginTop: -2, marginBottom: 4 }}>
          Deducted on release
        </div>
      )}
      {row(role === 'buyer' ? 'Total to pay' : 'You receive', total, { total: true })}
    </div>
  );
}
