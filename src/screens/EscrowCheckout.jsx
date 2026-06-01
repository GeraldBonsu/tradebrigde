import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { MARKETS, fmtMoney, FEE_RATE, providerById } from '../data/mockData';
import { tk, SANS, MONO } from '../lib/tokens';
import { ScreenHeader, SectionLabel, Card } from '../components/layout/Screen';
import { TrustShield } from '../components/ui/Brandmark';
import { ProviderSelector, ProviderLogo } from '../components/ui/ProviderSelector';
import { Field } from '../components/ui/Field';
import EscrowBadge from '../components/ui/EscrowBadge';
import Button from '../components/ui/Button';

export default function EscrowCheckout() {
  const navigate = useNavigate();
  const { selectedMarket, txn, buyerPay } = useApp();
  const mk = selectedMarket || 'GH';
  const m = MARKETS[mk];

  const amount = txn?.amount || m.sampleAmount;
  const fee = Math.round(amount * FEE_RATE * 100) / 100;
  const total = amount + fee;

  const [prov, setProv] = useState(m.providers[0].id);
  const [phone, setPhone] = useState('');
  const [phase, setPhase] = useState('form'); // form | push | pin | success
  const [pin, setPin] = useState('');
  const provObj = providerById(mk, prov);

  useEffect(() => {
    if (phase === 'success') {
      const t = setTimeout(() => {
        buyerPay({ provId: prov, phone: phone || m.buyer.phone });
        navigate('/pay/demo/tracking');
      }, 1500);
      return () => clearTimeout(t);
    }
  }, [phase]);

  const pushOverlay = (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 220,
      background: 'rgba(7,41,37,0.55)', backdropFilter: 'blur(3px)',
      display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
      maxWidth: 430, left: '50%', transform: 'translateX(-50%)',
    }}>
      <div style={{
        background: tk.paper, borderRadius: '26px 26px 0 0',
        padding: '22px 22px 40px',
        animation: 'tb-rise .26s cubic-bezier(.2,.9,.3,1)',
        fontFamily: SANS,
      }}>
        {phase === 'push' && (
          <div style={{ textAlign: 'center' }}>
            <ProviderLogo p={provObj} size={56} />
            <div style={{ fontSize: 17, fontWeight: 600, color: tk.ink, marginTop: 14 }}>
              Check your phone
            </div>
            <div style={{ fontSize: 13.5, color: tk.ink2, marginTop: 6, lineHeight: 1.45, maxWidth: 290, marginInline: 'auto' }}>
              We sent a {provObj.name} prompt to{' '}
              <strong style={{ fontFamily: '"Geist Mono", monospace' }}>{m.dial} {phone || m.buyer.phone}</strong>.
              Approve it to pay <strong>{m.symbol}{fmtMoney(total)}</strong>.
            </div>
            {/* Simulated USSD prompt */}
            <div style={{
              marginTop: 18, textAlign: 'left',
              background: tk.tealDark, color: tk.cream, borderRadius: 14, padding: 16,
              fontFamily: '"Geist Mono", monospace', fontSize: 12.5, lineHeight: 1.6,
            }}>
              <div style={{ opacity: 0.6, fontSize: 10.5, letterSpacing: 1, marginBottom: 6 }}>{provObj.ussd}</div>
              {provObj.name} payment request<br />
              Pay: TradeBridge Escrow<br />
              Amount: {m.symbol}{fmtMoney(total)}<br />
              Ref: {txn?.linkId || 'TB-DEMO'}<br />
              <span style={{ color: tk.accent }}>Enter PIN to confirm</span>
            </div>
            <div style={{ marginTop: 16 }}>
              <Button variant="teal" onClick={() => setPhase('pin')}>Enter PIN</Button>
            </div>
            <button
              onClick={() => setPhase('form')}
              style={{ marginTop: 10, background: 'none', border: 'none', color: tk.ink3, fontSize: 13, cursor: 'pointer', width: '100%' }}
            >
              Cancel
            </button>
          </div>
        )}

        {phase === 'pin' && (
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 16, fontWeight: 600, color: tk.ink }}>
              Enter your {provObj.name} PIN
            </div>
            <div style={{ fontSize: 12.5, color: tk.ink3, marginTop: 4 }}>Demo — any 4 digits</div>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center', margin: '20px 0' }}>
              {[0, 1, 2, 3].map(i => (
                <div key={i} style={{
                  width: 48, height: 56, borderRadius: 12,
                  border: '1.5px solid ' + (pin.length === i ? tk.teal : tk.line),
                  background: tk.creamHi, display: 'grid', placeItems: 'center', fontSize: 26,
                }}>
                  {pin[i] ? '•' : ''}
                </div>
              ))}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10 }}>
              {[1,2,3,4,5,6,7,8,9,'',0,'⌫'].map((k, i) => k === '' ? <div key={i} /> : (
                <button
                  key={i}
                  onClick={() => {
                    if (k === '⌫') {
                      setPin(pin.slice(0, -1));
                    } else if (pin.length < 4) {
                      const np = pin + k;
                      setPin(np);
                      if (np.length === 4) setTimeout(() => setPhase('success'), 350);
                    }
                  }}
                  style={{
                    height: 50, borderRadius: 13, border: 'none',
                    background: k === '⌫' ? 'transparent' : tk.creamHi,
                    fontSize: 20, fontWeight: 600, color: tk.ink,
                    cursor: 'pointer', fontFamily: SANS,
                  }}
                >
                  {k}
                </button>
              ))}
            </div>
          </div>
        )}

        {phase === 'success' && (
          <div style={{ textAlign: 'center', padding: '10px 0' }}>
            <TrustShield size={76} variant="check" tone="success" animate />
            <div style={{ fontSize: 18, fontWeight: 600, color: tk.ink, marginTop: 14 }}>
              Payment held in escrow
            </div>
            <div style={{ fontSize: 13.5, color: tk.ink2, marginTop: 5 }}>
              {m.symbol}{fmtMoney(total)} secured safely
            </div>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div style={{ minHeight: '100dvh', background: tk.cream, fontFamily: SANS, maxWidth: 430, margin: '0 auto', display: 'flex', flexDirection: 'column', position: 'relative' }}>
      {phase !== 'form' && pushOverlay}

      <div style={{ flex: 1, padding: '18px 18px 8px', overflowY: 'auto', scrollbarWidth: 'none' }}>
        <ScreenHeader
          title="Pay with mobile money"
          onBack={() => navigate('/pay/demo')}
          sub={`${m.country} · ${m.code}`}
        />

        {/* Amount recap */}
        <Card pad={15} style={{ marginTop: 4, background: tk.tealDeep, borderColor: 'transparent', color: tk.cream }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: 12.5, color: 'rgba(245,240,230,0.7)' }}>Total to pay</div>
              <span style={{ fontFamily: SANS, fontWeight: 700, color: tk.cream, fontSize: 26, letterSpacing: -0.3 }}>
                <span style={{ fontSize: 16, opacity: 0.7 }}>{m.symbol}</span>
                {fmtMoney(total)}
              </span>
            </div>
            <EscrowBadge size="sm" tone="light" />
          </div>
        </Card>

        <SectionLabel style={{ margin: '20px 0 11px' }}>Choose your provider</SectionLabel>
        <ProviderSelector providers={m.providers} value={prov} onChange={setProv} />

        <div style={{ marginTop: 16 }}>
          <Field
            label="Your mobile money number"
            prefix={m.dial}
            value={phone}
            onChange={setPhone}
            placeholder={m.buyer.phone}
            inputMode="tel"
            mono
          />
        </div>

        <div style={{ marginTop: 14, display: 'flex', gap: 8, alignItems: 'center', justifyContent: 'center', color: tk.ink3, fontSize: 12 }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <path d="M12 2.5l8 3v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10v-6z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
          </svg>
          Secured by TradeBridge escrow · {provObj.ussd}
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
      }}>
        <Button
          variant="primary"
          disabled={phone.length < 6}
          onClick={() => setPhase('push')}
        >
          Pay {m.symbol}{fmtMoney(total)}
        </Button>
      </div>
    </div>
  );
}
