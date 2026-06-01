import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { MARKETS, fmtMoney, FEE_RATE } from '../data/mockData';
import { tk, SANS } from '../lib/tokens';
import { Screen, ScreenHeader, Card, SectionLabel, PhotoSlot } from '../components/layout/Screen';
import { Field } from '../components/ui/Field';
import { FeeBreakdown } from '../components/ui/FeeBreakdown';
import Button from '../components/ui/Button';

export default function CreateLink() {
  const navigate = useNavigate();
  const { selectedMarket, createLink } = useApp();
  const mk = selectedMarket || 'GH';
  const m = MARKETS[mk];

  const [amount, setAmount] = useState(String(m.sampleAmount));
  const [title, setTitle] = useState(m.item.title);
  const [desc, setDesc] = useState(m.item.desc);
  const [photo, setPhoto] = useState(true);
  const amt = parseFloat(amount) || 0;

  function generate() {
    createLink({ amount: amt, title, desc, photo });
    navigate('/seller/share');
  }

  return (
    <div style={{ minHeight: '100dvh', background: tk.cream, fontFamily: SANS, maxWidth: 430, margin: '0 auto', display: 'flex', flexDirection: 'column' }}>
      <div style={{ flex: 1, padding: '18px 18px 8px', overflowY: 'auto' }}>
        <ScreenHeader title="New payment link" onBack={() => navigate('/seller')} />

        <div style={{ display: 'flex', flexDirection: 'column', gap: 18, marginTop: 4 }}>
          {/* Amount */}
          <div>
            <div style={{ fontSize: 13, fontWeight: 600, color: tk.ink2, marginBottom: 7 }}>Amount</div>
            <Field
              prefix={m.symbol}
              value={amount}
              onChange={(v) => setAmount(v.replace(/[^0-9.]/g, ''))}
              big
              mono
              inputMode="decimal"
              suffix={m.code}
            />
          </div>

          <Field
            label="What's it for?"
            value={title}
            onChange={setTitle}
            placeholder="e.g. Ankara two-piece set"
          />

          <div>
            <div style={{ fontSize: 13, fontWeight: 600, color: tk.ink2, marginBottom: 7 }}>
              Description (optional)
            </div>
            <textarea
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              rows={2}
              placeholder="Add more details for the buyer…"
              style={{
                width: '100%', border: '1.5px solid ' + tk.line, borderRadius: 14,
                padding: '12px 14px', fontFamily: SANS, fontSize: 14.5, color: tk.ink,
                resize: 'none', outline: 'none', lineHeight: 1.4, background: tk.paper,
              }}
            />
          </div>

          <div>
            <div style={{ fontSize: 13, fontWeight: 600, color: tk.ink2, marginBottom: 7 }}>
              Photo (optional)
            </div>
            <div onClick={() => setPhoto(!photo)} style={{ cursor: 'pointer' }}>
              {photo ? <PhotoSlot h={120} /> : (
                <div style={{
                  height: 64, borderRadius: 14, border: '1.5px dashed ' + tk.line,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  gap: 9, color: tk.ink3, fontSize: 14,
                }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <path d="M4 8h3l1.5-2.2h7L17 8h3a1.5 1.5 0 0 1 1.5 1.5V18A1.5 1.5 0 0 1 20 19.5H4A1.5 1.5 0 0 1 2.5 18V9.5A1.5 1.5 0 0 1 4 8z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
                    <circle cx="12" cy="13" r="3.4" stroke="currentColor" strokeWidth="2"/>
                  </svg>
                  Add a photo
                </div>
              )}
            </div>
          </div>

          {/* Fee preview */}
          <Card style={{ background: tk.creamHi }} pad={15}>
            <SectionLabel style={{ marginBottom: 10 }}>What you'll receive</SectionLabel>
            <FeeBreakdown market={m} amount={amt} role="seller" />
          </Card>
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
          variant="teal"
          disabled={!amt || !title}
          onClick={generate}
          iconRight={
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          }
        >
          Generate link
        </Button>
      </div>
    </div>
  );
}
