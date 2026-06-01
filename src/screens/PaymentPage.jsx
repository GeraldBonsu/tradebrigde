import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { MARKETS, fmtMoney, FEE_RATE } from '../data/mockData';
import { tk, SANS } from '../lib/tokens';
import { Card, PhotoSlot, VerifiedChip } from '../components/layout/Screen';
import { FeeBreakdown } from '../components/ui/FeeBreakdown';
import { TrustShield, Wordmark } from '../components/ui/Brandmark';
import EscrowBadge from '../components/ui/EscrowBadge';
import Button from '../components/ui/Button';

export default function PaymentPage() {
  const navigate = useNavigate();
  const { selectedMarket, txn } = useApp();
  const mk = selectedMarket || 'GH';
  const m = MARKETS[mk];
  const [explain, setExplain] = useState(false);

  const amount = txn?.amount || m.sampleAmount;
  const fee = Math.round(amount * FEE_RATE * 100) / 100;
  const title = txn?.title || m.item.title;
  const desc = txn?.desc || m.item.desc;
  const hasPhoto = txn?.photo ?? true;

  return (
    <div style={{ minHeight: '100dvh', background: tk.cream, fontFamily: SANS, maxWidth: 430, margin: '0 auto', display: 'flex', flexDirection: 'column' }}>
      <div style={{ flex: 1, overflowY: 'auto', scrollbarWidth: 'none', paddingBottom: 8 }}>
        {/* Dark teal hero */}
        <div style={{
          background: `linear-gradient(165deg, ${tk.tealDeep}, ${tk.tealDark})`,
          padding: '52px 18px 20px',
          color: tk.cream,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Wordmark size={16} light />
            <EscrowBadge size="sm" tone="light" />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 20 }}>
            <div style={{
              width: 48, height: 48, borderRadius: 48 * 0.32,
              background: tk.accent, color: tk.tealDark,
              display: 'grid', placeItems: 'center',
              fontWeight: 700, fontSize: 18, flexShrink: 0,
            }}>
              {m.seller.name.split(' ').map(w => w[0]).join('').toUpperCase()}
            </div>
            <div>
              <div style={{ fontSize: 17, fontWeight: 600, color: tk.cream, letterSpacing: -0.3 }}>
                {m.seller.biz}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 2 }}>
                <span style={{ fontSize: 13, color: 'rgba(245,240,230,0.7)' }}>{m.seller.name}</span>
                <VerifiedChip size="sm" />
              </div>
            </div>
          </div>
        </div>

        <div style={{ padding: '18px 18px 0' }}>
          <div style={{ fontSize: 12.5, color: tk.ink3, fontWeight: 600, marginBottom: 8 }}>
            You're paying for
          </div>
          {hasPhoto && <PhotoSlot h={160} label="item photo" />}
          <div style={{ fontSize: 18, fontWeight: 600, color: tk.ink, letterSpacing: -0.3, marginTop: hasPhoto ? 13 : 0 }}>
            {title}
          </div>
          <div style={{ fontSize: 13.5, color: tk.ink2, marginTop: 4, lineHeight: 1.45 }}>{desc}</div>

          {/* Fee breakdown */}
          <Card pad={16} style={{ marginTop: 16 }}>
            <FeeBreakdown market={m} amount={amount} role="buyer" />
          </Card>

          {/* Escrow explainer */}
          <button
            onClick={() => setExplain(!explain)}
            style={{
              width: '100%', marginTop: 14, textAlign: 'left', cursor: 'pointer',
              background: tk.tealSoft, border: 'none', borderRadius: 16, padding: 16,
              WebkitTapHighlightColor: 'transparent',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
              <TrustShield size={38} variant="lock" />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14.5, fontWeight: 600, color: tk.teal, letterSpacing: -0.2 }}>
                  How escrow protects you
                </div>
                <div style={{ fontSize: 12.5, color: tk.teal, opacity: 0.8 }}>
                  Your money is safe until you confirm
                </div>
              </div>
              <span style={{
                transform: explain ? 'rotate(90deg)' : 'none',
                transition: 'transform .2s', color: tk.teal,
              }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
            </div>
            {explain && (
              <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 12 }}>
                {[
                  ['1', 'You pay into escrow', 'Your money goes to TradeBridge — not the seller — and is held securely.'],
                  ['2', 'Seller delivers', 'They send your item or service knowing payment is guaranteed.'],
                  ['3', 'You confirm & release', 'Happy? Release the funds. A problem? Raise a dispute and we mediate.'],
                ].map(([n, t, d]) => (
                  <div key={n} style={{ display: 'flex', gap: 11 }}>
                    <span style={{
                      width: 24, height: 24, borderRadius: 999,
                      background: tk.teal, color: '#fff',
                      fontSize: 12.5, fontWeight: 700, display: 'grid', placeItems: 'center', flexShrink: 0,
                    }}>{n}</span>
                    <div>
                      <div style={{ fontSize: 13.5, fontWeight: 600, color: tk.ink }}>{t}</div>
                      <div style={{ fontSize: 12.5, color: tk.ink2, lineHeight: 1.4, marginTop: 1 }}>{d}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </button>
          <div style={{ height: 8 }} />
        </div>
      </div>

      {/* Footer */}
      <div style={{
        padding: '12px 18px',
        paddingBottom: 'max(30px, calc(30px + env(safe-area-inset-bottom)))',
        background: tk.cream,
        borderTop: '1px solid ' + tk.line2,
        boxShadow: '0 -8px 20px -12px rgba(16,32,30,0.12)',
        flexShrink: 0,
        display: 'flex', flexDirection: 'column', gap: 8,
      }}>
        <Button
          variant="primary"
          onClick={() => navigate('/pay/demo/checkout')}
          iconRight={
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          }
        >
          Pay {m.symbol}{fmtMoney(amount + fee)} safely
        </Button>
        <div style={{ textAlign: 'center', fontSize: 12, color: tk.ink3 }}>
          No account needed · Pay with mobile money
        </div>
      </div>
    </div>
  );
}
