import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { MARKETS } from '../data/mockData';
import { tk, SANS } from '../lib/tokens';
import { Card, ScreenHeader } from '../components/layout/Screen';
import Avatar from '../components/ui/Avatar';
import AppShell from '../components/layout/AppShell';
import { Wordmark } from '../components/ui/Brandmark';

export default function Profile() {
  const navigate = useNavigate();
  const { selectedMarket, user } = useApp();
  const mk = selectedMarket || 'GH';
  const m = MARKETS[mk];
  const displayName = user?.name || m.seller.name;

  return (
    <AppShell>
      <div style={{ minHeight: '100dvh', background: tk.canvas, fontFamily: SANS, paddingBottom: 100 }}>
        <div style={{ background: `linear-gradient(160deg, ${tk.teal}, ${tk.tealDeep})`, padding: '52px 18px 32px', textAlign: 'center' }}>
          <Avatar name={displayName} size={72} toneColor={tk.accent} />
          <div style={{ marginTop: 12, fontSize: 20, fontWeight: 600, color: tk.cream, letterSpacing: -0.4 }}>{displayName}</div>
          <div style={{ fontSize: 13.5, color: 'rgba(245,240,230,0.7)', marginTop: 4 }}>{m.seller.biz || 'My Shop'}</div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginTop: 10, background: 'rgba(255,255,255,0.12)', padding: '5px 12px', borderRadius: 999, color: tk.cream, fontSize: 12.5, fontWeight: 600 }}>
            {m.flag} {m.country}
          </div>
        </div>

        <div style={{ padding: '20px 18px' }}>
          <Card pad={16}>
            {[
              ['Phone', user?.phone || m.dial + ' ' + m.seller.phone],
              ['Market', m.country + ' · ' + m.code],
              ['Payout provider', m.seller.provider.toUpperCase()],
            ].map(([label, value]) => (
              <div key={label} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid ' + tk.line2 }}>
                <span style={{ fontSize: 14, color: tk.ink3 }}>{label}</span>
                <span style={{ fontSize: 14, fontWeight: 500, color: tk.ink }}>{value}</span>
              </div>
            ))}
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0' }}>
              <span style={{ fontSize: 14, color: tk.ink3 }}>Verified</span>
              <span style={{ fontSize: 13.5, fontWeight: 600, color: tk.success }}>✓ Active</span>
            </div>
          </Card>

          <div style={{ marginTop: 24, textAlign: 'center' }}>
            <button
              onClick={() => navigate('/')}
              style={{ background: 'none', border: 'none', color: tk.danger, fontSize: 14, fontWeight: 500, cursor: 'pointer', padding: '8px 16px' }}
            >
              Sign out
            </button>
          </div>

          <div style={{ marginTop: 32, display: 'flex', justifyContent: 'center' }}>
            <Wordmark size={16} />
          </div>
        </div>
      </div>
    </AppShell>
  );
}
