import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { MARKETS } from '../data/mockData';
import { tk, SANS } from '../lib/tokens';
import { Wordmark } from '../components/ui/Brandmark';

export default function Launcher() {
  const navigate = useNavigate();
  const { selectMarket, selectedMarket } = useApp();

  function choose(mk) {
    selectMarket(mk);
    navigate('/seller/onboarding');
  }

  return (
    <div style={{
      minHeight: '100dvh', background: tk.canvas,
      display: 'flex', flexDirection: 'column',
      padding: '0 20px',
      maxWidth: 430, margin: '0 auto',
      fontFamily: SANS,
    }}>
      <div style={{ paddingTop: 64, paddingBottom: 32 }}>
        <Wordmark size={22} />
        <div style={{ marginTop: 28 }}>
          <div style={{ fontSize: 28, fontWeight: 700, color: tk.ink, letterSpacing: -0.8, lineHeight: 1.15 }}>
            Safe payments<br />for everyone.
          </div>
          <div style={{ fontSize: 15, color: tk.ink2, marginTop: 10, lineHeight: 1.55 }}>
            No bank account needed. Buyers pay with mobile money. Sellers receive once confirmed.
          </div>
        </div>
      </div>

      <div style={{ marginBottom: 24 }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: tk.ink3, marginBottom: 12, textTransform: 'uppercase', letterSpacing: 0.6 }}>
          Choose your country
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {['GH', 'TZ'].map(mk => {
            const m = MARKETS[mk];
            const sel = selectedMarket === mk;
            return (
              <button
                key={mk}
                onClick={() => choose(mk)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 16,
                  padding: '18px 20px', borderRadius: 18, cursor: 'pointer',
                  border: '1.5px solid ' + (sel ? tk.teal : tk.line),
                  background: sel ? tk.tealSoft : tk.paper,
                  textAlign: 'left', transition: 'all .14s',
                  WebkitTapHighlightColor: 'transparent',
                }}
              >
                <span style={{ fontSize: 36, lineHeight: 1 }}>{m.flag}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 17, fontWeight: 600, color: tk.ink, letterSpacing: -0.3 }}>{m.country}</div>
                  <div style={{ fontSize: 13, color: tk.ink3, marginTop: 3 }}>
                    {m.code} · {m.providers.map(p => p.name).join(', ')}
                  </div>
                </div>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" style={{ color: sel ? tk.teal : tk.ink3 }}>
                  <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            );
          })}
        </div>
      </div>

      <div style={{
        marginTop: 'auto', paddingBottom: 40,
        display: 'flex', gap: 9, padding: '16px 0 40px',
        borderTop: '1px solid ' + tk.line2,
      }}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" style={{ color: tk.teal, flexShrink: 0, marginTop: 2 }}>
          <path d="M12 2.5l8 3v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10v-6z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
        </svg>
        <div style={{ fontSize: 13, color: tk.teal, lineHeight: 1.5 }}>
          Payments are held in <strong>escrow</strong> — buyers pay TradeBridge, sellers receive only after confirmation.
        </div>
      </div>
    </div>
  );
}
