import { tk } from '../../lib/tokens';
import BottomNav from './BottomNav';

export default function AppShell({ children, noNav }) {
  return (
    <div style={{ minHeight: '100dvh', background: tk.canvas }}>
      <div style={{ position: 'relative', maxWidth: 430, margin: '0 auto', minHeight: '100dvh', display: 'flex', flexDirection: 'column' }}>
        <main style={{ flex: 1, paddingBottom: noNav ? 0 : 80 }}>
          {children}
        </main>
        {!noNav && <BottomNav />}
      </div>
    </div>
  );
}
