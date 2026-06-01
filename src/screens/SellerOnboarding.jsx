import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { MARKETS, providerById } from '../data/mockData';
import { tk, SANS } from '../lib/tokens';
import { Wordmark } from '../components/ui/Brandmark';
import { Field } from '../components/ui/Field';
import { ProviderSelector } from '../components/ui/ProviderSelector';
import Button from '../components/ui/Button';

const STEPS = ['Your number', 'Your name', 'Link mobile money'];

export default function SellerOnboarding() {
  const navigate = useNavigate();
  const { selectedMarket, completeOnboarding } = useApp();
  const mk = selectedMarket || 'GH';
  const m = MARKETS[mk];

  const [step, setStep] = useState(0);
  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');
  const [biz, setBiz] = useState('');
  const [prov, setProv] = useState(m.providers[0].id);
  const [linking, setLinking] = useState(false);
  const [linked, setLinked] = useState(false);

  const provObj = providerById(mk, prov);

  function doLink() {
    setLinking(true);
    setTimeout(() => { setLinking(false); setLinked(true); }, 1700);
  }

  function finish() {
    completeOnboarding({ phone, name, biz, provider: prov });
    navigate('/seller');
  }

  const ArrowRight = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );

  const footer = step < 2 ? (
    <Button
      variant="teal"
      disabled={step === 0 ? phone.length < 6 : name.length < 2}
      onClick={() => setStep(step + 1)}
      iconRight={<ArrowRight />}
    >
      Continue
    </Button>
  ) : (
    <Button
      variant={linked ? 'primary' : 'teal'}
      disabled={!linked}
      onClick={finish}
      iconRight={linked ? <ArrowRight /> : null}
    >
      {linked ? 'Go to dashboard' : 'Link an account to continue'}
    </Button>
  );

  return (
    <div style={{ minHeight: '100dvh', background: tk.cream, fontFamily: SANS, maxWidth: 430, margin: '0 auto', display: 'flex', flexDirection: 'column' }}>
      <div style={{ flex: 1, padding: '18px 18px 8px', overflowY: 'auto' }}>
        {/* progress bar */}
        <div style={{ display: 'flex', gap: 6, marginBottom: 22 }}>
          {STEPS.map((_, i) => (
            <div key={i} style={{
              flex: 1, height: 4, borderRadius: 2,
              background: i <= step ? tk.teal : tk.line,
              transition: 'background .3s',
            }} />
          ))}
        </div>

        <Wordmark size={19} />

        <div style={{ marginTop: 18, marginBottom: 22 }}>
          <div style={{ fontSize: 25, fontWeight: 600, letterSpacing: -0.7, color: tk.ink, lineHeight: 1.15 }}>
            {step === 0 ? 'Create your seller account'
              : step === 1 ? "What's your name?"
              : 'Link mobile money'}
          </div>
          <div style={{ fontSize: 14.5, color: tk.ink2, marginTop: 7, lineHeight: 1.4 }}>
            {step === 0 ? 'Takes under a minute. No bank account, no card terminal — just your phone.'
              : step === 1 ? 'This is shown to buyers on your payment links.'
              : `Released funds are paid here. Choose your provider in ${m.country}.`}
          </div>
        </div>

        {step === 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: tk.ink2, marginBottom: 7 }}>Country</div>
              <div style={{ display: 'flex', gap: 10 }}>
                {['GH', 'TZ'].map(c => {
                  const sel = mk === c;
                  return (
                    <div key={c} style={{
                      flex: 1, display: 'flex', alignItems: 'center', gap: 9,
                      padding: '13px 14px', borderRadius: 14,
                      border: '1.5px solid ' + (sel ? tk.teal : tk.line),
                      background: sel ? tk.tealSoft : tk.paper,
                    }}>
                      <span style={{ fontSize: 22 }}>{MARKETS[c].flag}</span>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: 14.5, color: tk.ink }}>{MARKETS[c].country}</div>
                        <div style={{ fontSize: 11.5, color: tk.ink3, fontFamily: '"Geist Mono", monospace' }}>
                          {MARKETS[c].dial} · {MARKETS[c].code}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            <Field
              label="Phone number"
              prefix={m.dial}
              value={phone}
              onChange={setPhone}
              placeholder={m.seller.phone}
              inputMode="tel"
              mono
              hint="We'll send a one-time code to verify."
            />
          </div>
        )}

        {step === 1 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <Field label="Full name" value={name} onChange={setName} placeholder={m.seller.name} autoFocus />
            <Field
              label="Business / shop name (optional)"
              value={biz}
              onChange={setBiz}
              placeholder={m.seller.biz}
              hint="Buyers see this name and a verification badge at checkout."
            />
          </div>
        )}

        {step === 2 && (
          <div>
            <ProviderSelector
              providers={m.providers}
              value={prov}
              onChange={(v) => { setProv(v); setLinked(false); }}
            />
            <div style={{ marginTop: 16 }}>
              {!linked ? (
                <Button
                  variant="soft" size="md" loading={linking} disabled={linking}
                  onClick={doLink}
                  icon={!linking ? (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <rect x="7" y="2.5" width="10" height="19" rx="2.5" stroke="currentColor" strokeWidth="2"/>
                      <path d="M11 18.5h2" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                  ) : null}
                >
                  {linking ? 'Confirm on your phone…' : `Link ${provObj.name}`}
                </Button>
              ) : (
                <div style={{
                  display: 'flex', alignItems: 'center', gap: 10,
                  background: tk.successSoft, color: '#13643F',
                  padding: '13px 15px', borderRadius: 14, fontSize: 14.5, fontWeight: 600,
                }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path d="M5 13l4 4 10-11" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  {provObj.name} linked · {m.dial} {phone || m.seller.phone}
                </div>
              )}
            </div>
            <div style={{
              display: 'flex', gap: 9, marginTop: 18, padding: '12px 14px',
              background: tk.tealSoft, borderRadius: 14,
            }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" style={{ color: tk.teal, flexShrink: 0, marginTop: 1 }}>
                <path d="M12 2.5l8 3v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10v-6z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
              </svg>
              <div style={{ fontSize: 12.5, color: tk.teal, lineHeight: 1.45 }}>
                Buyers pay into <strong>escrow</strong>, not directly to you. Funds release here only after the buyer confirms.
              </div>
            </div>
          </div>
        )}
      </div>

      {/* sticky footer */}
      <div style={{
        padding: '12px 18px',
        paddingBottom: 'max(30px, calc(30px + env(safe-area-inset-bottom)))',
        background: tk.cream,
        borderTop: '1px solid ' + tk.line2,
        boxShadow: '0 -8px 20px -12px rgba(16,32,30,0.12)',
        flexShrink: 0,
      }}>
        {footer}
      </div>
    </div>
  );
}
