import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { MARKETS, fmtMoney, providerById, DISPUTE_REASONS, ESCROW_STEPS } from '../data/mockData';
import { tk, SANS, MONO } from '../lib/tokens';
import { Card, ScreenHeader, SectionLabel, StatusPill, VerifiedChip, PhotoSlot } from '../components/layout/Screen';
import { TrustShield } from '../components/ui/Brandmark';
import { Sheet } from '../components/ui/Sheet';
import EscrowStepper from '../components/ui/EscrowStepper';
import Button from '../components/ui/Button';

function useCountdown(target) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const ms = Math.max(0, (target || 0) - now);
  const d = Math.floor(ms / 86400000);
  const h = Math.floor(ms / 3600000) % 24;
  const mn = Math.floor(ms / 60000) % 60;
  const s = Math.floor(ms / 1000) % 60;
  return { d, h, mn, s };
}

export default function OrderTracking() {
  const navigate = useNavigate();
  const { selectedMarket, txn, confirmReceipt, openDispute } = useApp();
  const mk = selectedMarket || 'GH';
  const m = MARKETS[mk];

  const [confirm, setConfirm] = useState(false);
  const [disputing, setDisputing] = useState(false);
  const [reason, setReason] = useState('notdesc');
  const [evidence, setEvidence] = useState(false);
  const [msg, setMsg] = useState('');
  const [thread, setThread] = useState([
    { who: 'system', text: 'Dispute opened. Funds remain held in escrow while we review.' },
    { who: 'buyer', text: `The ${txn?.title?.toLowerCase() || 'item'} doesn't match what was shown.` },
    { who: 'mediator', name: 'TradeBridge Mediator', text: "Hi, I'm Ama from TradeBridge. I've reviewed your dispute and contacted the seller. We'll respond within 24 hours." },
  ]);

  const { d, h, mn, s } = useCountdown(txn?.autoReleaseAt);

  const prov = txn?.paidProvider ? providerById(mk, txn.paidProvider) : null;
  const status = txn?.status || 'paid_held';
  const released = status === 'released';
  const disputed = status === 'disputed';

  function doRelease() {
    setConfirm(false);
    confirmReceipt();
  }

  function submitDispute() {
    const reasonLabel = (DISPUTE_REASONS.find(r => r.id === reason) || {}).label || '';
    openDispute(reason, reasonLabel);
    setDisputing(false);
  }

  function sendMsg() {
    if (!msg.trim()) return;
    setThread([...thread, { who: 'buyer', text: msg }]);
    setMsg('');
  }

  if (released) {
    return (
      <div style={{ minHeight: '100dvh', background: tk.cream, fontFamily: SANS, maxWidth: 430, margin: '0 auto', display: 'flex', flexDirection: 'column' }}>
        <div style={{ flex: 1, padding: '18px 18px 8px', overflowY: 'auto' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', paddingTop: 36, gap: 16 }}>
            <TrustShield size={92} variant="check" tone="success" animate />
            <div style={{ fontSize: 24, fontWeight: 600, color: tk.ink, letterSpacing: -0.5 }}>Funds released</div>
            <div style={{ fontSize: 14.5, color: tk.ink2, lineHeight: 1.5, maxWidth: 290 }}>
              {m.seller.name} has been paid <strong>{m.symbol}{fmtMoney(Math.round((txn?.amount || 0) * 0.98))}</strong>. Thanks for shopping safely with escrow.
            </div>
            <Card pad={16} style={{ width: '100%', marginTop: 6 }}>
              <EscrowStepper current={4} steps={ESCROW_STEPS} />
            </Card>
          </div>
        </div>
        <div style={{ padding: '12px 18px', paddingBottom: 'max(30px, calc(30px + env(safe-area-inset-bottom)))', background: tk.cream, borderTop: '1px solid ' + tk.line2, flexShrink: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
          <Button variant="primary" onClick={() => navigate('/seller/order')}>See it from the seller's side</Button>
          <Button variant="ghost" onClick={() => navigate('/seller')}>Back to home</Button>
        </div>
      </div>
    );
  }

  if (disputed) {
    const reasonLabel = (DISPUTE_REASONS.find(r => r.id === (txn?.dispute?.reason || 'notdesc')) || {}).label || '';
    return (
      <div style={{ minHeight: '100dvh', background: tk.cream, fontFamily: SANS, maxWidth: 430, margin: '0 auto', display: 'flex', flexDirection: 'column' }}>
        <div style={{ flexShrink: 0 }}>
          <div style={{ padding: '18px 18px 0' }}>
            <ScreenHeader
              title="Dispute"
              onBack={() => navigate(-1)}
              sub={`${txn?.linkId || 'DEMO'} · ${reasonLabel}`}
              trailing={<StatusPill status="disputed" size="sm" />}
            />
          </div>
          <div style={{ margin: '0 18px 8px', padding: '11px 14px', background: tk.accentSoft, borderRadius: 13, display: 'flex', gap: 9, alignItems: 'center' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" style={{ color: tk.accentInk, flexShrink: 0 }}>
              <path d="M12 2.5l8 3v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10v-6z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
            </svg>
            <div style={{ fontSize: 12.5, color: tk.accentInk, lineHeight: 1.4 }}>
              <strong>{m.symbol}{fmtMoney(txn?.amount || 0)}</strong> held safely while TradeBridge mediates.
            </div>
          </div>
        </div>
        <div style={{ flex: 1, overflow: 'auto', padding: '8px 18px', display: 'flex', flexDirection: 'column', gap: 12, scrollbarWidth: 'none' }}>
          {thread.map((t, i) => {
            if (t.who === 'system') return (
              <div key={i} style={{ textAlign: 'center', margin: '4px 0' }}>
                <span style={{ fontSize: 11.5, color: tk.ink3, background: tk.creamHi, padding: '5px 12px', borderRadius: 999 }}>{t.text}</span>
              </div>
            );
            const mine = t.who === 'buyer';
            const isMed = t.who === 'mediator';
            return (
              <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: mine ? 'flex-end' : 'flex-start', gap: 3 }}>
                {!mine && <span style={{ fontSize: 11.5, color: isMed ? tk.teal : tk.ink3, fontWeight: 600, marginLeft: 4 }}>{isMed ? t.name : m.seller.name}</span>}
                <div style={{
                  maxWidth: '82%', padding: '10px 13px',
                  borderRadius: mine ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
                  background: mine ? tk.teal : isMed ? tk.tealSoft : tk.paper,
                  color: mine ? '#fff' : tk.ink,
                  border: mine ? 'none' : '1px solid ' + tk.line,
                  fontSize: 13.5, lineHeight: 1.45,
                }}>{t.text}</div>
              </div>
            );
          })}
        </div>
        <div style={{ padding: '10px 14px', paddingBottom: 'max(30px, calc(30px + env(safe-area-inset-bottom)))', borderTop: '1px solid ' + tk.line2, background: tk.cream, display: 'flex', gap: 9, alignItems: 'center', flexShrink: 0 }}>
          <input
            value={msg}
            onChange={(e) => setMsg(e.target.value)}
            placeholder="Message the mediator…"
            onKeyDown={(e) => e.key === 'Enter' && sendMsg()}
            style={{ flex: 1, height: 46, border: '1.5px solid ' + tk.line, borderRadius: 999, padding: '0 16px', outline: 'none', fontFamily: SANS, fontSize: 14, background: tk.paper }}
          />
          <button onClick={sendMsg} style={{ width: 46, height: 46, borderRadius: 999, border: 'none', background: tk.teal, color: '#fff', display: 'grid', placeItems: 'center', cursor: 'pointer', flexShrink: 0 }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
    );
  }

  if (disputing) {
    return (
      <div style={{ minHeight: '100dvh', background: tk.cream, fontFamily: SANS, maxWidth: 430, margin: '0 auto', display: 'flex', flexDirection: 'column' }}>
        <div style={{ flex: 1, padding: '18px 18px 8px', overflowY: 'auto' }}>
          <ScreenHeader title="Something went wrong" onBack={() => setDisputing(false)} sub="Your funds stay protected" />
          <div style={{ fontSize: 13.5, color: tk.ink2, lineHeight: 1.5, marginBottom: 16 }}>
            Tell us what happened. Your money stays held in escrow — it won't go to the seller while this is open.
          </div>
          <SectionLabel style={{ marginBottom: 10 }}>What's the problem?</SectionLabel>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
            {DISPUTE_REASONS.map(r => {
              const sel = reason === r.id;
              return (
                <button key={r.id} onClick={() => setReason(r.id)} style={{
                  display: 'flex', alignItems: 'center', gap: 12, textAlign: 'left', cursor: 'pointer',
                  padding: '13px 14px', borderRadius: 14,
                  background: sel ? tk.dangerSoft : tk.paper,
                  border: '1.5px solid ' + (sel ? tk.danger : tk.line),
                }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14.5, fontWeight: 600, color: tk.ink }}>{r.label}</div>
                    <div style={{ fontSize: 12.5, color: tk.ink3, marginTop: 1 }}>{r.desc}</div>
                  </div>
                  <span style={{
                    width: 22, height: 22, borderRadius: 999,
                    border: '2px solid ' + (sel ? tk.danger : tk.line),
                    background: sel ? tk.danger : 'transparent',
                    display: 'grid', placeItems: 'center', flexShrink: 0,
                  }}>
                    {sel && <svg width="13" height="13" viewBox="0 0 24 24" fill="none"><path d="M5 13l4 4 10-11" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"/></svg>}
                  </span>
                </button>
              );
            })}
          </div>
          <SectionLabel style={{ margin: '20px 0 10px' }}>Add evidence (optional)</SectionLabel>
          <div onClick={() => setEvidence(!evidence)} style={{ cursor: 'pointer' }}>
            {evidence ? <PhotoSlot h={110} label="evidence.jpg" /> : (
              <div style={{ height: 64, borderRadius: 14, border: '1.5px dashed ' + tk.line, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 9, color: tk.ink3, fontSize: 14 }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M4 8h3l1.5-2.2h7L17 8h3a1.5 1.5 0 0 1 1.5 1.5V18A1.5 1.5 0 0 1 20 19.5H4A1.5 1.5 0 0 1 2.5 18V9.5A1.5 1.5 0 0 1 4 8z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/><circle cx="12" cy="13" r="3.4" stroke="currentColor" strokeWidth="2"/></svg>
                Upload a photo or screenshot
              </div>
            )}
          </div>
        </div>
        <div style={{ padding: '12px 18px', paddingBottom: 'max(30px, calc(30px + env(safe-area-inset-bottom)))', background: tk.cream, borderTop: '1px solid ' + tk.line2, flexShrink: 0 }}>
          <Button variant="danger" onClick={submitDispute} disabled={!reason}>Submit dispute</Button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100dvh', background: tk.cream, fontFamily: SANS, maxWidth: 430, margin: '0 auto', display: 'flex', flexDirection: 'column', position: 'relative' }}>
      <Sheet open={confirm} onClose={() => setConfirm(false)} title="Release the funds?">
        <div style={{ fontSize: 14, color: tk.ink2, lineHeight: 1.5, marginBottom: 16 }}>
          Only confirm once you've received <strong>{txn?.title}</strong> and you're happy. This pays {m.seller.name} <strong>{m.symbol}{fmtMoney(Math.round((txn?.amount || 0) * 0.98))}</strong> and can't be undone.
        </div>
        <Button variant="primary" onClick={doRelease}>Yes, release {m.symbol}{fmtMoney(txn?.amount || 0)}</Button>
        <Button variant="ghost" style={{ marginTop: 9 }} onClick={() => setConfirm(false)}>Not yet</Button>
      </Sheet>

      <div style={{ flex: 1, padding: '18px 18px 8px', overflowY: 'auto', scrollbarWidth: 'none' }}>
        <ScreenHeader
          title="Track your order"
          onBack={() => navigate('/seller')}
          sub={txn?.linkId}
          trailing={<StatusPill status="paid_held" size="sm" />}
        />

        {/* Money held card */}
        <Card pad={18} style={{ marginTop: 4, textAlign: 'center', background: `linear-gradient(160deg, ${tk.tealDeep}, ${tk.tealDark})`, borderColor: 'transparent' }}>
          <TrustShield size={56} variant="lock" tone="amber" />
          <div style={{ fontSize: 15.5, fontWeight: 600, color: tk.cream, marginTop: 10 }}>Your money is held safely</div>
          <span style={{ fontFamily: SANS, fontWeight: 700, color: tk.cream, fontSize: 30, letterSpacing: -0.5 }}>
            <span style={{ fontSize: 18, opacity: 0.7 }}>{m.symbol}</span>
            {fmtMoney(txn?.amount || 0)}
          </span>
          <div style={{ fontSize: 12.5, color: 'rgba(245,240,230,0.7)', marginTop: 4 }}>
            Paid via {prov?.name || '—'} · held in escrow
          </div>
        </Card>

        <Card pad={16} style={{ marginTop: 12 }}>
          <EscrowStepper current={2} steps={ESCROW_STEPS} />
        </Card>

        {/* Countdown */}
        <Card pad={15} style={{ marginTop: 12, background: tk.accentSoft, borderColor: 'transparent' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
            <span style={{ width: 40, height: 40, borderRadius: 11, background: tk.accent, color: tk.tealDark, display: 'grid', placeItems: 'center', flexShrink: 0 }}>
              <svg width="21" height="21" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="2"/>
                <path d="M12 8v4.5l3 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: tk.accentInk }}>Auto-releases in</div>
              <div className="mono tnum" style={{ fontSize: 18, fontWeight: 600, color: tk.accentInk, letterSpacing: -0.3 }}>
                {d}d {String(h).padStart(2,'0')}h {String(mn).padStart(2,'0')}m {String(s).padStart(2,'0')}s
              </div>
            </div>
          </div>
          <div style={{ fontSize: 12, color: tk.accentInk, opacity: 0.85, marginTop: 9, lineHeight: 1.4 }}>
            If you take no action, funds release automatically so the seller isn't left waiting.
          </div>
        </Card>

        {txn && (
          <Card pad={14} style={{ marginTop: 12 }}>
            <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
              {txn.photo && <div style={{ width: 52, flexShrink: 0 }}><PhotoSlot h={52} label="" icon={false} r={12} /></div>}
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: tk.ink }}>{txn.title}</div>
                <div style={{ fontSize: 12.5, color: tk.ink3 }}>from {m.seller.biz}</div>
              </div>
              <VerifiedChip size="sm" />
            </div>
          </Card>
        )}
      </div>

      {/* Footer */}
      <div style={{
        padding: '12px 18px',
        paddingBottom: 'max(30px, calc(30px + env(safe-area-inset-bottom)))',
        background: tk.cream,
        borderTop: '1px solid ' + tk.line2,
        boxShadow: '0 -8px 20px -12px rgba(16,32,30,0.12)',
        flexShrink: 0,
        display: 'flex', flexDirection: 'column', gap: 9,
      }}>
        <Button
          variant="primary"
          onClick={() => setConfirm(true)}
          icon={
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none">
              <path d="M5 13l4 4 10-11" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          }
        >
          Confirm I received this
        </Button>
        <button
          onClick={() => setDisputing(true)}
          style={{ background: 'none', border: 'none', color: tk.ink3, fontSize: 13.5, fontWeight: 500, cursor: 'pointer', padding: 4 }}
        >
          Something went wrong?
        </button>
      </div>
    </div>
  );
}
