import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AppShell from '../components/layout/AppShell'
import Button from '../components/ui/Button'
import { useApp } from '../context/AppContext'
import { getCities, getProviders } from '../lib/locale'
import { cn } from '../lib/cn'

const ID_TYPES = ['National ID', 'Passport', 'Driver\'s License', 'Voter ID']

const STEPS = [
  { number: 1, label: 'Verify', sublabel: 'Confirm your phone number' },
  { number: 2, label: 'Shop', sublabel: 'Your business details' },
  { number: 3, label: 'Payout', sublabel: 'Identity & payout account' },
]

export default function SellerOnboarding() {
  const navigate = useNavigate()
  const { completeOnboarding } = useApp()
  const [step, setStep] = useState(1)
  const [otpSent, setOtpSent] = useState(false)
  const [otpVerified, setOtpVerified] = useState(false)
  const [loading, setLoading] = useState(false)

  const [form, setForm] = useState({
    phone: '',
    otp: '',
    name: '',
    shopName: '',
    country: 'GH',
    city: '',
    idType: '',
    idNumber: '',
    payoutProvider: '',
    payoutPhone: '',
  })

  function update(key, value) {
    setForm(f => ({ ...f, [key]: value }))
  }

  const cities = getCities(form.country)
  const payoutProviders = getProviders(form.country)

  async function sendOtp() {
    if (!form.phone.trim()) return
    setLoading(true)
    await new Promise(r => setTimeout(r, 1000))
    setOtpSent(true)
    setLoading(false)
  }

  async function verifyOtp() {
    if (!form.otp.trim()) return
    setLoading(true)
    await new Promise(r => setTimeout(r, 800))
    setOtpVerified(true)
    setLoading(false)
  }

  function canProceed() {
    if (step === 1) return otpVerified
    if (step === 2) return form.shopName && form.city
    if (step === 3) return form.idType && form.payoutProvider && form.payoutPhone.trim()
    return false
  }

  function handleFinish() {
    completeOnboarding({
      phone: form.phone,
      name: form.name || 'Seller',
      shopName: form.shopName,
      city: form.city,
      country: form.country,
      payoutProvider: payoutProviders.find(p => p.id === form.payoutProvider)?.name || form.payoutProvider,
      payoutPhone: form.payoutPhone,
      isSeller: true,
    })
    navigate('/seller')
  }

  return (
    <AppShell noNav>
      <div className="px-4 pt-6 pb-4">
        <button
          onClick={() => step > 1 ? setStep(s => s - 1) : navigate(-1)}
          className="text-ink-muted mb-4 hover:text-ink"
        >
          <svg viewBox="0 0 20 20" fill="none" className="h-5 w-5">
            <path d="M12.5 4L7 10l5.5 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        {/* Progress bar */}
        <div className="flex items-center gap-1 mb-5">
          {STEPS.map(s => (
            <div
              key={s.number}
              className={cn(
                'flex-1 h-1.5 rounded-full transition-all duration-300',
                step >= s.number ? 'bg-terra-500' : 'bg-sand-200'
              )}
            />
          ))}
        </div>

        <p className="text-xs text-terra-500 font-semibold font-display uppercase tracking-wider">
          Step {step} of {STEPS.length}
        </p>
        <h1 className="font-display font-bold text-2xl text-ink mt-1">{STEPS[step - 1].label}</h1>
        <p className="text-ink-muted text-sm">{STEPS[step - 1].sublabel}</p>
      </div>

      <div className="px-4 pb-10">
        {/* Step 1: Phone */}
        {step === 1 && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-ink mb-2">Your mobile number</label>
              <div className="flex gap-2">
                <select
                  value={form.country}
                  onChange={e => update('country', e.target.value)}
                  className="h-12 px-3 rounded-xl border border-sand-200 bg-white text-ink text-sm outline-none focus:border-terra-400 w-24 flex-shrink-0"
                >
                  <option value="GH">🇬🇭 +233</option>
                  <option value="TZ">🇹🇿 +255</option>
                </select>
                <input
                  type="tel"
                  placeholder={form.country === 'GH' ? '50 123 4567' : '71 234 5678'}
                  value={form.phone}
                  onChange={e => update('phone', e.target.value)}
                  disabled={otpSent}
                  className="flex-1 h-12 px-4 rounded-xl border border-sand-200 bg-white text-ink text-sm outline-none focus:border-terra-400 focus:ring-2 focus:ring-terra-100 disabled:opacity-60"
                />
              </div>
            </div>

            {!otpSent ? (
              <Button onClick={sendOtp} loading={loading} size="lg" className="w-full" disabled={!form.phone.trim()}>
                Send OTP
              </Button>
            ) : !otpVerified ? (
              <>
                <div className="bg-forest-50 border border-forest-100 rounded-xl p-3 text-sm text-forest-700">
                  ✓ Code sent to {form.phone}. Use <strong>1234</strong> to continue (mock).
                </div>
                <div>
                  <label className="block text-sm font-medium text-ink mb-2">Enter OTP</label>
                  <input
                    type="text"
                    placeholder="4-digit code"
                    maxLength={4}
                    value={form.otp}
                    onChange={e => update('otp', e.target.value)}
                    className="w-full h-12 px-4 rounded-xl border border-sand-200 bg-white text-ink text-sm outline-none focus:border-terra-400 focus:ring-2 focus:ring-terra-100 text-center tracking-widest text-lg font-bold"
                  />
                </div>
                <Button onClick={verifyOtp} loading={loading} size="lg" className="w-full" disabled={form.otp.length < 4}>
                  Verify OTP
                </Button>
              </>
            ) : (
              <div className="bg-forest-50 border border-forest-100 rounded-xl p-3 flex items-center gap-2">
                <span className="text-forest-600 text-lg">✓</span>
                <p className="text-sm text-forest-700 font-medium">Number verified!</p>
              </div>
            )}
          </div>
        )}

        {/* Step 2: Shop info */}
        {step === 2 && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-ink mb-2">Your name</label>
              <input
                type="text"
                placeholder="e.g. Ama Asante"
                value={form.name}
                onChange={e => update('name', e.target.value)}
                className="w-full h-12 px-4 rounded-xl border border-sand-200 bg-white text-ink text-sm outline-none focus:border-terra-400 focus:ring-2 focus:ring-terra-100"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-ink mb-2">Shop / Business Name</label>
              <input
                type="text"
                placeholder="e.g. Ama's African Treasures"
                value={form.shopName}
                onChange={e => update('shopName', e.target.value)}
                className="w-full h-12 px-4 rounded-xl border border-sand-200 bg-white text-ink text-sm outline-none focus:border-terra-400 focus:ring-2 focus:ring-terra-100"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-ink mb-2">Country</label>
              <div className="flex gap-3">
                {[{ code: 'GH', label: '🇬🇭 Ghana' }, { code: 'TZ', label: '🇹🇿 Tanzania' }].map(c => (
                  <button
                    key={c.code}
                    onClick={() => { update('country', c.code); update('city', '') }}
                    className={cn(
                      'flex-1 py-3 rounded-xl border-2 text-sm font-medium transition-all',
                      form.country === c.code ? 'border-terra-400 bg-terra-50 text-terra-700' : 'border-sand-200 bg-white text-ink-muted'
                    )}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-ink mb-2">City</label>
              <select
                value={form.city}
                onChange={e => update('city', e.target.value)}
                className="w-full h-12 px-4 rounded-xl border border-sand-200 bg-white text-ink text-sm outline-none focus:border-terra-400"
              >
                <option value="">Select your city</option>
                {cities.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>
        )}

        {/* Step 3: Identity + Payout */}
        {step === 3 && (
          <div className="space-y-5">
            <div className="bg-terra-50 border border-terra-100 rounded-2xl p-4">
              <p className="text-sm font-semibold text-terra-700 font-display">Why we ask for this</p>
              <p className="text-xs text-terra-600 mt-1 leading-relaxed">
                ID verification builds trust with buyers and is required for escrow payouts. Your information is stored securely.
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-ink mb-2">ID Type</label>
              <div className="space-y-2">
                {ID_TYPES.map(type => (
                  <button
                    key={type}
                    onClick={() => update('idType', type)}
                    className={cn(
                      'w-full flex items-center gap-3 p-4 rounded-xl border-2 text-left transition-all',
                      form.idType === type ? 'border-terra-400 bg-terra-50' : 'border-sand-200 bg-white'
                    )}
                  >
                    <div className={cn(
                      'h-5 w-5 rounded-full border-2 flex items-center justify-center flex-shrink-0',
                      form.idType === type ? 'border-terra-500 bg-terra-500' : 'border-sand-300'
                    )}>
                      {form.idType === type && <div className="h-2 w-2 rounded-full bg-white" />}
                    </div>
                    <span className={cn('text-sm font-medium', form.idType === type ? 'text-terra-700' : 'text-ink')}>{type}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-sand-100 pt-4">
              <p className="text-sm font-semibold text-ink mb-1">Payout Account</p>
              <p className="text-xs text-ink-muted mb-3">Where should we send your released funds?</p>

              <div className="space-y-2 mb-3">
                {payoutProviders.map(provider => (
                  <button
                    key={provider.id}
                    onClick={() => update('payoutProvider', provider.id)}
                    className={cn(
                      'w-full flex items-center gap-3 p-3.5 rounded-xl border-2 text-left transition-all',
                      form.payoutProvider === provider.id
                        ? 'border-terra-400 bg-terra-50'
                        : 'border-sand-200 bg-white'
                    )}
                  >
                    <span className="text-xl">{provider.logo}</span>
                    <span className={cn('text-sm font-medium', form.payoutProvider === provider.id ? 'text-terra-700' : 'text-ink')}>
                      {provider.name}
                    </span>
                    <div className={cn(
                      'ml-auto h-5 w-5 rounded-full border-2 flex items-center justify-center flex-shrink-0',
                      form.payoutProvider === provider.id ? 'border-terra-500 bg-terra-500' : 'border-sand-300'
                    )}>
                      {form.payoutProvider === provider.id && <div className="h-2 w-2 rounded-full bg-white" />}
                    </div>
                  </button>
                ))}
              </div>

              <input
                type="tel"
                placeholder={form.country === 'GH' ? 'Payout number: +233 XX XXX XXXX' : 'Payout number: +255 7X XXX XXXX'}
                value={form.payoutPhone}
                onChange={e => update('payoutPhone', e.target.value)}
                className="w-full h-12 px-4 rounded-xl border border-sand-200 bg-white text-ink text-sm outline-none focus:border-terra-400 focus:ring-2 focus:ring-terra-100"
              />
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="mt-8">
          {step < 3 ? (
            <Button
              onClick={() => setStep(s => s + 1)}
              size="lg"
              className="w-full"
              disabled={!canProceed()}
            >
              Continue
            </Button>
          ) : (
            <Button
              onClick={handleFinish}
              size="lg"
              className="w-full"
              disabled={!canProceed()}
            >
              Start Receiving Payments
            </Button>
          )}
        </div>
      </div>
    </AppShell>
  )
}
