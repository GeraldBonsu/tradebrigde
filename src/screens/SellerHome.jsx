import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { MARKETS, HISTORY, balances, fmtMoney } from '../data/mockData';
import { tk, SANS, MONO } from '../lib/tokens';
import { Card, SectionLabel, StatusPill } from '../components/layout/Screen';
import Avatar from '../components/ui/Avatar';
import Button from '../components/ui/Button';
import AppShell from '../components/layout/AppShell';

export default function SellerHome() {
  const navigate = useNavigate();
  const { selectedMarket, txn } = useApp();
  const mk = selectedMarket || 'GH';
  const m = MARKETS[mk];
  const bal = balances(mk, txn);

  const links = [];
  if (txn) {
    links.push({
      id: txn.linkId,
      title: txn.title,
      amount: txn.amount,
      status: txn.status,
      buyer: txn.buyer?.name || 'Awaiting buyer',
      when: txn.createdAt,
      active: true,
    });
  }
  links.push(...HISTORY[mk]);

  return (
    <AppShell>
      <div style={{ minHeight: '100dvh', background: tk.cream, fontFamily: SANS, paddingBottom: 100 }}>
        {/* Teal hero header */}
        <div style={{
          background: `linear-gradient(160deg, ${tk.teal}, ${tk.tealDeep})`,
          padding: '52px 18px 22px',
          color: tk.cream,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
              <Avatar name={m.seller.name} size={40} toneColor={tk.accent} />
              <div>
                <div style={{ fontSize: 12, color: 'rgba(245,240,230,0.65)' }}>Welcome back</div>
                <div style={{ fontSize: 15.5, fontWeight: 600, color: tk.cream }}>
                  {m.seller.name.split(' ')[0]}
                </div>
              </div>
            </div>
            <span style={{
              display: 'inline-flex', alignItems: 'center', gap: 6,
              background: 'rgba(255,255,255,0.12)', color: tk.cream,
              padding: '5px 11px', borderRadius: 999, fontSize: 12.5, fontWeight: 600,
            }}>
              {m.flag} {m.code}
            </span>
          </div>

          {/* Balance card */}
          <div style={{
            background: 'rgba(255,255,255,0.08)', borderRadius: 18, padding: 16,
            border: '1px solid rgba(255,255,255,0.12)',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 7, color: 'rgba(245,240,230,0.7)', fontSize: 12.5, fontWeight: 500, marginBottom: 5 }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path d="M12 2.5l8 3v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10v-6z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
              </svg>
              Held in escrow
            </div>
            <span style={{ fontFamily: SANS, fontWeight: 700, color: tk.cream, fontSize: 34, letterSpacing: -0.5 }}>
              <span style={{ fontSize: 21, opacity: 0.7 }}>{m.symbol}</span>
              {fmtMoney(bal.held)}
            </span>
            <div style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              marginTop: 16, paddingTop: 14,
              borderTop: '1px solid rgba(255,255,255,0.12)',
            }}>
              <div>
                <div style={{ fontSize: 12.5, color: 'rgba(245,240,230,0.7)', marginBottom: 3 }}>
                  Available to withdraw
                </div>
                <span style={{ fontFamily: SANS, fontWeight: 600, color: tk.cream, fontSize: 20, letterSpacing: -0.3 }}>
                  <span style={{ fontSize: 12.5, opacity: 0.7 }}>{m.symbol}</span>
                  {fmtMoney(bal.available)}
                </span>
              </div>
              <Button
                variant="primary" size="sm" full={false}
                onClick={() => navigate('/seller/payout')}
                icon={
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
                    <rect x="3" y="6" width="18" height="13" rx="3" stroke="currentColor" strokeWidth="2"/>
                    <path d="M3 10h18" stroke="currentColor" strokeWidth="2"/>
                    <circle cx="16.5" cy="14.5" r="1.4" fill="currentColor"/>
                  </svg>
                }
                style={{ minWidth: 0 }}
              >
                Withdraw
              </Button>
            </div>
          </div>
        </div>

        {/* Links list */}
        <div style={{ padding: '20px 18px 0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <SectionLabel>Payment links</SectionLabel>
            <span style={{ fontSize: 12.5, color: tk.ink3 }}>{links.length} total</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {links.map((l, i) => (
              <Card
                key={l.id + i}
                pad={14}
                onClick={l.active ? () => navigate('/seller/order') : undefined}
                style={{
                  borderColor: l.active ? tk.tealLine : tk.line,
                  boxShadow: l.active ? '0 4px 16px rgba(15,79,74,0.10)' : undefined,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{
                    width: 46, height: 46, borderRadius: 13, flexShrink: 0,
                    display: 'grid', placeItems: 'center',
                    background: tk.tealSoft, color: tk.teal,
                  }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                      <path d="M6 3h8l4 4v14H6z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
                      <path d="M14 3v4h4M9 13h6M9 17h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{
                      fontSize: 14.5, fontWeight: 600, color: tk.ink, letterSpacing: -0.2,
                      whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                    }}>
                      {l.title}
                    </div>
                    <div style={{ fontSize: 12.5, color: tk.ink3, marginTop: 2 }}>
                      {l.buyer} · {l.when}
                    </div>
                  </div>
                  <div style={{ textAlign: 'right', flexShrink: 0 }}>
                    <span style={{ fontFamily: SANS, fontWeight: 600, color: tk.ink, fontSize: 16 }}>
                      <span style={{ fontSize: 10, opacity: 0.7 }}>{m.symbol}</span>
                      {fmtMoney(l.amount)}
                    </span>
                    <div style={{ marginTop: 5 }}>
                      <StatusPill status={l.status} size="sm" />
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* FAB */}
        <div style={{
          position: 'fixed', left: '50%', transform: 'translateX(-50%)',
          bottom: 0, width: '100%', maxWidth: 430,
          padding: '14px 18px 96px',
          background: `linear-gradient(to top, ${tk.cream} 64%, transparent)`,
          pointerEvents: 'none',
        }}>
          <div style={{ pointerEvents: 'auto' }}>
            <Button
              variant="primary"
              onClick={() => navigate('/seller/create')}
              icon={
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                  <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"/>
                </svg>
              }
            >
              Create payment link
            </Button>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
