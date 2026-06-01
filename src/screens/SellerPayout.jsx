import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { MARKETS, balances, fmtMoney, providerById } from '../data/mockData';
import { tk, SANS, MONO } from '../lib/tokens';
import { Card, ScreenHeader, SectionLabel } from '../components/layout/Screen';
import { TrustShield } from '../components/ui/Brandmark';
import { ProviderLogo } from '../components/ui/ProviderSelector';
import Button from '../components/ui/Button';

export default function SellerPayout() {
  const navigate = useNavigate();
  const { selectedMarket, txn } = useApp();
  const mk = selectedMarket || 'GH';
  const m = MARKETS[mk];
  const bal = balances(mk, txn);
  const [phase, setPhase] = useState('ready'); // ready | processing | done
  const prov = providerById(mk, m.seller.provider);

  if (phase === 'done') {
    return (
      <div style={{ minHeight: '100dvh', background: tk.cream, fontFamily: SANS, maxWidth: 430, margin: '0 auto', display: 'flex', flexDirection: 'column' }}>
        <div style={{ flex: 1, padding: '52px 18px 8px', overflowY: 'auto' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', paddingTop: 40, gap: 16 }}>
            <TrustShield size={84} variant="check" tone="success" animate />
            <div style={{ fontSize: 23, fontWeight: 600, color: tk.ink, letterSpacing: -0.5 }}>Payout sent</div>
            <span style={{ fontFamily: SANS, fontWeight: 700, color: tk.success, fontSize: 34, letterSpacing: -0.5 }}>
              <span style={{ fontSize: 21, opacity: 0.7 }}>{m.symbol}</span>
              {fmtMoney(bal.available)}
            </span>
            <div style={{ fontSize: 14, color: tk.ink2, lineHeight: 1.5, maxWidth: 280 }}>
              Sent to your {prov.name} wallet ({m.dial} {m.seller.phone}). It usually arrives within a minute.
            </div>
          </div>
        </div>
        <div style={{ padding: '12px 18px', paddingBottom: 'max(30px, calc(30px + env(safe-area-inset-bottom)))', background: tk.cream, borderTop: '1px solid ' + tk.line2, flexShrink: 0 }}>
          <Button variant="teal" onClick={() => navigate('/seller')}>Back to dashboard</Button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100dvh', background: tk.cream, fontFamily: SANS, maxWidth: 430, margin: '0 auto', display: 'flex', flexDirection: 'column' }}>
      <div style={{ flex: 1, padding: '18px 18px 8px', overflowY: 'auto' }}>
        <ScreenHeader title="Withdraw funds" onBack={() => navigate('/seller')} />

        <Card pad={18} style={{ marginTop: 4, textAlign: 'center' }}>
          <div style={{ fontSize: 13, color: tk.ink3, marginBottom: 6 }}>Available to withdraw</div>
          <span style={{ fontFamily: SANS, fontWeight: 700, color: tk.teal, fontSize: 38, letterSpacing: -0.8 }}>
            <span style={{ fontSize: 24, opacity: 0.7 }}>{m.symbol}</span>
            {fmtMoney(bal.available)}
          </span>
        </Card>

        <SectionLabel style={{ margin: '20px 0 10px' }}>To</SectionLabel>
        <Card pad={13}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <ProviderLogo p={prov} size={42} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14.5, fontWeight: 600, color: tk.ink }}>{prov.name}</div>
              <div style={{ fontSize: 12.5, color: tk.ink3, fontFamily: '"Geist Mono", monospace' }}>
                {m.dial} {m.seller.phone}
              </div>
            </div>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" style={{ color: tk.teal }}>
              <path d="M5 13l4 4 10-11" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </Card>
      </div>

      <div style={{ padding: '12px 18px', paddingBottom: 'max(30px, calc(30px + env(safe-area-inset-bottom)))', background: tk.cream, borderTop: '1px solid ' + tk.line2, flexShrink: 0 }}>
        <Button
          variant="primary"
          disabled={phase === 'processing' || bal.available <= 0}
          loading={phase === 'processing'}
          onClick={() => {
            setPhase('processing');
            setTimeout(() => setPhase('done'), 1900);
          }}
        >
          {phase === 'processing' ? 'Sending…' : `Withdraw ${m.symbol}${fmtMoney(bal.available)}`}
        </Button>
      </div>
    </div>
  );
}
