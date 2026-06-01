import { tk } from '../../lib/tokens';
import { ESCROW_STEPS } from '../../data/mockData';

function CheckIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
      <path d="M5 13l4 4 10-11" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

export default function EscrowStepper({ current = 1, disputed = false, orientation = 'horizontal', steps = ESCROW_STEPS }) {
  if (orientation === 'horizontal') {
    return (
      <div style={{ display: 'flex', alignItems: 'flex-start', padding: '4px 2px' }}>
        {steps.map((s, i) => {
          const done = i < current;
          const active = i === current;
          return (
            <div key={s.key} style={{ display: 'flex', alignItems: 'flex-start', flex: i < steps.length - 1 ? 1 : '0 0 auto' }}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 7, width: 62, flexShrink: 0 }}>
                <div style={{
                  width: 30, height: 30, borderRadius: 999, display: 'grid', placeItems: 'center',
                  flexShrink: 0,
                  background: done ? tk.teal : active ? (disputed ? tk.dangerSoft : tk.accentSoft) : tk.paper,
                  border: '2px solid ' + (done ? tk.teal : active ? (disputed ? tk.danger : tk.accent) : tk.line),
                  color: done ? '#fff' : active ? (disputed ? tk.danger : tk.accentInk) : tk.ink3,
                  transition: 'all .3s',
                }}>
                  {done ? <CheckIcon /> : active ? (
                    <span style={{
                      width: 9, height: 9, borderRadius: 999,
                      background: disputed ? tk.danger : tk.accent,
                      animation: 'tb-pulse 1.6s infinite',
                    }} />
                  ) : (
                    <span style={{ fontSize: 12, fontWeight: 700 }}>{i + 1}</span>
                  )}
                </div>
                <div style={{ textAlign: 'center', lineHeight: 1.15 }}>
                  <div style={{ fontSize: 11.5, fontWeight: 600, color: (done || active) ? tk.ink : tk.ink3, letterSpacing: -0.2 }}>
                    {s.label}
                  </div>
                </div>
              </div>
              {i < steps.length - 1 && (
                <div style={{ flex: 1, height: 3, borderRadius: 2, marginTop: 13.5, background: tk.line, position: 'relative', overflow: 'hidden' }}>
                  <div style={{
                    position: 'absolute', inset: 0, width: i < current ? '100%' : '0%',
                    background: tk.teal, transition: 'width .4s ease',
                  }} />
                </div>
              )}
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      {steps.map((s, i) => {
        const done = i < current;
        const active = i === current;
        const isDisp = disputed && active;
        return (
          <div key={s.key} style={{ display: 'flex', gap: 13, minHeight: i < steps.length - 1 ? 54 : 'auto' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div style={{
                width: 26, height: 26, borderRadius: 999, display: 'grid', placeItems: 'center', flexShrink: 0,
                background: done ? tk.teal : active ? (isDisp ? tk.dangerSoft : tk.accentSoft) : tk.paper,
                border: '2px solid ' + (done ? tk.teal : active ? (isDisp ? tk.danger : tk.accent) : tk.line),
                color: done ? '#fff' : isDisp ? tk.danger : tk.accentInk,
              }}>
                {done ? <CheckIcon /> : <span style={{ fontSize: 11, fontWeight: 700 }}>{i + 1}</span>}
              </div>
              {i < steps.length - 1 && (
                <div style={{ width: 2, flex: 1, background: done ? tk.teal : tk.line, marginTop: 2 }} />
              )}
            </div>
            <div style={{ paddingBottom: 14, paddingTop: 1 }}>
              <div style={{ fontSize: 14.5, fontWeight: 600, color: (done || active) ? tk.ink : tk.ink3, letterSpacing: -0.2 }}>
                {s.label}
              </div>
              {s.time && <div style={{ fontSize: 12.5, color: tk.ink3, marginTop: 1 }}>{s.time}</div>}
            </div>
          </div>
        );
      })}
    </div>
  );
}
