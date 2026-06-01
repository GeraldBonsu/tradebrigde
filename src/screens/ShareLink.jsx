import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { MARKETS, fmtMoney } from '../data/mockData';
import { tk, SANS, MONO } from '../lib/tokens';
import { ScreenHeader, Card, SectionLabel } from '../components/layout/Screen';
import { QRCode } from '../components/ui/QRCode';
import Button from '../components/ui/Button';

export default function ShareLink() {
  const navigate = useNavigate();
  const { selectedMarket, txn } = useApp();
  const mk = selectedMarket || 'GH';
  const m = MARKETS[mk];
  const [toast, setToast] = useState('');

  const url = 'pay.tradebridge.africa/' + (txn?.linkId || 'TB').toLowerCase();

  function copy() {
    navigator.clipboard?.writeText(`https://${url}`).catch(() => {});
    setToast('Link copied');
    setTimeout(() => setToast(''), 1600);
  }

  function share(channel) {
    setToast(`Opening ${channel}…`);
    setTimeout(() => setToast(''), 1500);
  }

  const channels = [
    { id: 'wa', name: 'WhatsApp', bg: '#25D366', fg: '#fff', icon: (
      <svg width="22" height="22" viewBox="0 0 24 24">
        <path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15l-1.3 4.7 4.8-1.3A10 10 0 1 0 12 2zm0 2a8 8 0 0 1 6.8 12.2l-.3.5.7 2.5-2.6-.7-.5.3A8 8 0 1 1 12 4zm-3 3.6c-.2 0-.5 0-.7.4-.3.4-1 1-1 2.4s1 2.8 1.2 3 2 3.1 5 4.3c2.5 1 3 .8 3.5.7.6 0 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4l-.7-.4-2-1c-.3-.1-.5-.1-.7.2l-.7.9c-.1.2-.3.2-.5.1-.3-.1-1.3-.5-2.5-1.5-.9-.8-1.5-1.8-1.7-2.1-.1-.3 0-.4.1-.5l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.5-.4-.5-.6-.5z"/>
      </svg>
    )},
    { id: 'ig', name: 'Instagram', bg: '#E1306C', fg: '#fff', icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" stroke="currentColor" strokeWidth="2"/>
        <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2"/>
        <circle cx="17.2" cy="6.8" r="1.3" fill="currentColor"/>
      </svg>
    )},
    { id: 'sms', name: 'SMS', bg: tk.teal, fg: '#fff', icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path d="M4 5h16a1.5 1.5 0 0 1 1.5 1.5V16A1.5 1.5 0 0 1 20 17.5H9l-4.5 3.5V17.5H4A1.5 1.5 0 0 1 2.5 16V6.5A1.5 1.5 0 0 1 4 5z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
      </svg>
    )},
    { id: 'copy', name: 'Copy link', bg: tk.cream, fg: tk.teal, line: true, icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <rect x="9" y="9" width="11" height="11" rx="2.5" stroke="currentColor" strokeWidth="2"/>
        <path d="M5 15V6a2 2 0 0 1 2-2h9" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    )},
  ];

  return (
    <div style={{ minHeight: '100dvh', background: tk.cream, fontFamily: SANS, maxWidth: 430, margin: '0 auto', display: 'flex', flexDirection: 'column' }}>
      {/* Toast */}
      {toast && (
        <div style={{
          position: 'fixed', left: '50%', transform: 'translateX(-50%)',
          bottom: 120, zIndex: 150, pointerEvents: 'none',
        }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: tk.tealDark, color: tk.cream,
            padding: '11px 18px', borderRadius: 999, fontSize: 14, fontWeight: 500,
            boxShadow: '0 8px 24px rgba(0,0,0,0.25)',
            animation: 'tb-rise .25s ease',
          }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M5 13l4 4 10-11" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            {toast}
          </div>
        </div>
      )}

      <div style={{ flex: 1, padding: '18px 18px 8px', overflowY: 'auto', scrollbarWidth: 'none' }}>
        <ScreenHeader
          title="Share your link"
          onBack={() => navigate('/seller/create')}
          sub="Send it anywhere — buyers don't need an account"
        />

        {/* Success banner */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 10,
          background: tk.successSoft, color: '#13643F',
          padding: '11px 14px', borderRadius: 14, fontSize: 13.5, fontWeight: 600,
          marginBottom: 16,
        }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M5 13l4 4 10-11" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Link created · {txn?.linkId}
        </div>

        {/* QR card */}
        <Card style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }} pad={20}>
          <div style={{ padding: 10, background: '#fff', borderRadius: 16, border: '1px solid ' + tk.line }}>
            <QRCode seed={txn?.linkId || 'tb'} size={172} />
          </div>
          <div style={{ marginTop: 14, fontSize: 15.5, fontWeight: 600, color: tk.ink }}>{txn?.title}</div>
          <span style={{ fontFamily: SANS, fontWeight: 700, color: tk.teal, fontSize: 22, letterSpacing: -0.3 }}>
            <span style={{ fontSize: 14, opacity: 0.7 }}>{m.symbol}</span>
            {fmtMoney(txn?.amount || 0)}
          </span>

          {/* URL row */}
          <div style={{
            marginTop: 12, display: 'flex', alignItems: 'center', gap: 8,
            background: tk.creamHi, border: '1px solid ' + tk.line,
            borderRadius: 999, padding: '9px 9px 9px 15px', width: '100%',
          }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" style={{ color: tk.ink3, flexShrink: 0 }}>
              <path d="M9.5 14.5l5-5M8 11l-2.5 2.5a3.5 3.5 0 0 0 5 5L13 16M16 13l2.5-2.5a3.5 3.5 0 0 0-5-5L11 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span style={{ fontFamily: '"Geist Mono", monospace', fontSize: 12.5, color: tk.ink2, flex: 1, textAlign: 'left', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {url}
            </span>
            <button
              onClick={copy}
              style={{
                border: 'none', background: tk.teal, color: '#fff',
                borderRadius: 999, padding: '7px 14px', fontSize: 13, fontWeight: 600,
                cursor: 'pointer', flexShrink: 0,
              }}
            >
              Copy
            </button>
          </div>
        </Card>

        {/* Share channels */}
        <div style={{ marginTop: 18 }}>
          <SectionLabel style={{ marginBottom: 11 }}>Share via</SectionLabel>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            {channels.map(c => (
              <button
                key={c.id}
                onClick={c.id === 'copy' ? copy : () => share(c.name)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 11, padding: '13px 14px',
                  cursor: 'pointer', borderRadius: 15, background: tk.paper,
                  border: '1px solid ' + tk.line,
                  WebkitTapHighlightColor: 'transparent',
                }}
              >
                <span style={{
                  width: 38, height: 38, borderRadius: 11,
                  background: c.bg, color: c.fg,
                  display: 'grid', placeItems: 'center',
                  border: c.line ? '1px solid ' + tk.tealLine : 'none',
                  flexShrink: 0,
                }}>
                  {c.icon}
                </span>
                <span style={{ fontWeight: 600, fontSize: 14, color: tk.ink }}>{c.name}</span>
              </button>
            ))}
          </div>
        </div>

        <div style={{
          marginTop: 16, padding: '12px 14px',
          background: tk.tealSoft, borderRadius: 14, display: 'flex', gap: 9, marginBottom: 8,
        }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" style={{ color: tk.teal, flexShrink: 0, marginTop: 1 }}>
            <path d="M12 2.5l8 3v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10v-6z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
          </svg>
          <div style={{ fontSize: 12.5, color: tk.teal, lineHeight: 1.45 }}>
            You'll be notified the moment a buyer pays. Their money is held safely until they confirm.
          </div>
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
          onClick={() => navigate('/pay/demo')}
          iconRight={
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          }
        >
          Open link as the buyer
        </Button>
        <Button variant="ghost" onClick={() => navigate('/seller/order')}>
          View order status
        </Button>
      </div>
    </div>
  );
}
