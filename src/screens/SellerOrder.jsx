import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { MARKETS, fmtMoney, providerById, ESCROW_STEPS } from '../data/mockData';
import { tk, SANS, MONO } from '../lib/tokens';
import { Card, ScreenHeader, SectionLabel, StatusPill, PhotoSlot } from '../components/layout/Screen';
import Avatar from '../components/ui/Avatar';
import EscrowStepper from '../components/ui/EscrowStepper';
import { FeeBreakdown } from '../components/ui/FeeBreakdown';
import Button from '../components/ui/Button';

export default function SellerOrder() {
  const navigate = useNavigate();
  const { selectedMarket, txn } = useApp();
  const mk = selectedMarket || 'GH';
  const m = MARKETS[mk];

  if (!txn) {
    return (
      <div style={{ minHeight: '100dvh', background: tk.cream, fontFamily: SANS, maxWidth: 430, margin: '0 auto', display: 'flex', flexDirection: 'column' }}>
        <div style={{ flex: 1, padding: 18 }}>
          <ScreenHeader title="Order detail" onBack={() => navigate('/seller')} />
          <div style={{ textAlign: 'center', paddingTop: 60, color: tk.ink3 }}>No active order yet.</div>
        </div>
      </div>
    );
  }

  const st = txn.status;
  const current = st === 'awaiting' ? 0 : st === 'released' ? 4 : 2;
  const disputed = st === 'disputed';
  const prov = txn.paidProvider ? providerById(mk, txn.paidProvider) : null;

  const steps = [
    { key: 'paid', label: 'Buyer paid', time: st !== 'awaiting' ? 'Today' + (prov ? ' · ' + prov.name : '') : 'Waiting for payment' },
    { key: 'held', label: 'Held in escrow', time: st !== 'awaiting' ? 'Funds secured by TradeBridge' : '' },
    { key: 'confirm', label: disputed ? 'Dispute under review' : 'Buyer confirming receipt', time: st === 'paid_held' ? 'Auto-releases in 7 days' : '' },
    { key: 'released', label: 'Released to you', time: st === 'released' ? `${m.symbol}${fmtMoney(Math.round(txn.amount * 0.98))} paid out` : '' },
  ];

  const footer = st === 'released' ? (
    <Button variant="primary" onClick={() => navigate('/seller/payout')}
      icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><rect x="3" y="6" width="18" height="13" rx="3" stroke="currentColor" strokeWidth="2"/><path d="M3 10h18" stroke="currentColor" strokeWidth="2"/><circle cx="16.5" cy="14.5" r="1.4" fill="currentColor"/></svg>}>
      Request payout
    </Button>
  ) : st === 'awaiting' ? (
    <Button variant="soft" onClick={() => navigate('/seller/share')}
      icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M9.5 14.5l5-5M8 11l-2.5 2.5a3.5 3.5 0 0 0 5 5L13 16M16 13l2.5-2.5a3.5 3.5 0 0 0-5-5L11 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>}>
      Share link again
    </Button>
  ) : disputed ? (
    <Button variant="teal" onClick={() => navigate('/pay/demo/tracking')}>Open dispute thread</Button>
  ) : (
    <Button variant="ghost" disabled>Waiting on buyer confirmation</Button>
  );

  return (
    <div style={{ minHeight: '100dvh', background: tk.cream, fontFamily: SANS, maxWidth: 430, margin: '0 auto', display: 'flex', flexDirection: 'column' }}>
      <div style={{ flex: 1, padding: '18px 18px 8px', overflowY: 'auto', scrollbarWidth: 'none' }}>
        <ScreenHeader
          title={txn.linkId}
          onBack={() => navigate('/seller')}
          trailing={<StatusPill status={st} size="sm" />}
        />

        {/* Item summary */}
        <Card pad={14} style={{ marginTop: 4 }}>
          <div style={{ display: 'flex', gap: 13 }}>
            {txn.photo && <div style={{ width: 64, flexShrink: 0 }}><PhotoSlot h={64} label="" icon={false} r={12} /></div>}
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 15, fontWeight: 600, color: tk.ink, letterSpacing: -0.2 }}>{txn.title}</div>
              <div style={{ fontSize: 12.5, color: tk.ink3, marginTop: 2, lineHeight: 1.35 }}>{txn.desc}</div>
              <div style={{ marginTop: 6 }}>
                <span style={{ fontFamily: SANS, fontWeight: 700, color: tk.teal, fontSize: 17, letterSpacing: -0.2 }}>
                  <span style={{ fontSize: 11, opacity: 0.7 }}>{m.symbol}</span>
                  {fmtMoney(txn.amount)}
                </span>
              </div>
            </div>
          </div>
        </Card>

        {/* Buyer */}
        <Card pad={14} style={{ marginTop: 12 }}>
          <SectionLabel style={{ marginBottom: 10 }}>Buyer</SectionLabel>
          {txn.buyer ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
              <Avatar name={txn.buyer.name} size={40} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14.5, fontWeight: 600, color: tk.ink }}>{txn.buyer.name}</div>
                <div style={{ fontSize: 12, color: tk.ink3, fontFamily: '"Geist Mono", monospace' }}>
                  {m.dial} {txn.buyer.phone}{prov ? ' · ' + prov.name : ''}
                </div>
              </div>
            </div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: 9, color: tk.ink3, fontSize: 13.5 }}>
              <span style={{ width: 36, height: 36, borderRadius: 10, border: '1.5px dashed ' + tk.line, display: 'grid', placeItems: 'center' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="8.5" r="3.8" stroke="currentColor" strokeWidth="2"/><path d="M5 20c1.2-3.6 4-5.3 7-5.3s5.8 1.7 7 5.3" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
              </span>
              No buyer yet — share your link to get paid.
            </div>
          )}
        </Card>

        {/* Timeline */}
        <Card pad={16} style={{ marginTop: 12 }}>
          <SectionLabel style={{ marginBottom: 14 }}>Status timeline</SectionLabel>
          <EscrowStepper orientation="vertical" current={current} disputed={disputed} steps={steps} />
        </Card>

        {/* Dispute log */}
        {disputed && (
          <Card pad={14} style={{ marginTop: 12, background: tk.dangerSoft, borderColor: 'transparent' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: tk.danger, fontWeight: 600, fontSize: 14 }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M12 3l9.5 16.5H2.5L12 3z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/><path d="M12 9.5v4.2M12 17h.01" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/></svg>
              Dispute raised by buyer
            </div>
            <div style={{ fontSize: 13, color: tk.ink2, marginTop: 6, lineHeight: 1.45 }}>
              Reason: <strong>Not as described.</strong> A TradeBridge mediator has joined the thread. Funds stay held until resolved.
            </div>
          </Card>
        )}

        {/* Fee note */}
        <Card pad={14} style={{ marginTop: 12, background: tk.creamHi }}>
          <FeeBreakdown market={m} amount={txn.amount} role="seller" />
        </Card>
      </div>

      <div style={{ padding: '12px 18px', paddingBottom: 'max(30px, calc(30px + env(safe-area-inset-bottom)))', background: tk.cream, borderTop: '1px solid ' + tk.line2, boxShadow: '0 -8px 20px -12px rgba(16,32,30,0.12)', flexShrink: 0 }}>
        {footer}
      </div>
    </div>
  );
}
