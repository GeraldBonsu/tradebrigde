import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AppShell from '../components/layout/AppShell'
import TopBar from '../components/layout/TopBar'
import Button from '../components/ui/Button'
import { useApp } from '../context/AppContext'
import { formatCurrency } from '../lib/locale'
import { calculateFees } from '../lib/escrow'
import { cn } from '../lib/cn'

const EXPIRY_OPTIONS = [
  { label: 'No expiry', value: null },
  { label: '24 hours', value: 24 },
  { label: '48 hours', value: 48 },
  { label: '7 days', value: 168 },
]

export default function CreateLink() {
  const navigate = useNavigate()
  const { addLink } = useApp()
  const [form, setForm] = useState({ amount: '', country: 'GH', description: '', notes: '', expiry: null })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  function update(key, val) {
    setForm(f => ({ ...f, [key]: val }))
  }

  const fees = form.amount && !isNaN(parseFloat(form.amount)) ? calculateFees(parseFloat(form.amount)) : null

  async function handleCreate() {
    if (!form.description.trim()) { setError('Please add a description.'); return }
    if (!form.amount || isNaN(parseFloat(form.amount)) || parseFloat(form.amount) <= 0) { setError('Please enter a valid amount.'); return }
    setError('')
    setLoading(true)
    await new Promise(r => setTimeout(r, 800))
    const expiresAt = form.expiry
      ? new Date(Date.now() + form.expiry * 3600000).toISOString()
      : null
    const link = addLink({ ...form, amount: parseFloat(form.amount), expiresAt })
    setLoading(false)
    navigate(`/seller/link/${link.id}`)
  }

  return (
    <AppShell noNav>
      <TopBar title="New Payment Link" back />

      <div className="px-4 py-4 pb-10 space-y-5">
        {/* Amount + currency */}
        <div>
          <label className="block font-display font-semibold text-ink text-sm mb-2">Amount</label>
          <div className="flex gap-2">
            <div className="flex gap-1">
              {[{ code: 'GH', label: '🇬🇭 GHS' }, { code: 'TZ', label: '🇹🇿 TZS' }].map(c => (
                <button
                  key={c.code}
                  onClick={() => update('country', c.code)}
                  className={cn(
                    'h-12 px-3 rounded-xl border-2 text-xs font-semibold transition-all whitespace-nowrap',
                    form.country === c.code ? 'border-terra-400 bg-terra-50 text-terra-700' : 'border-sand-200 bg-white text-ink-muted'
                  )}
                >
                  {c.label}
                </button>
              ))}
            </div>
            <input
              type="number"
              placeholder="0"
              value={form.amount}
              onChange={e => update('amount', e.target.value)}
              className="flex-1 h-12 px-4 rounded-xl border border-sand-200 bg-white text-ink text-lg font-display font-bold outline-none focus:border-terra-400 focus:ring-2 focus:ring-terra-100"
            />
          </div>
          {fees && (
            <p className="text-xs text-ink-muted mt-2 pl-1">
              Buyer pays <span className="font-semibold text-ink">{formatCurrency(fees.total, form.country)}</span>
              {' '}(incl. 5% escrow fee) · You receive <span className="font-semibold text-forest-600">{formatCurrency(fees.sellerNet, form.country)}</span>
            </p>
          )}
        </div>

        {/* Description */}
        <div>
          <label className="block font-display font-semibold text-ink text-sm mb-2">What is this payment for?</label>
          <input
            type="text"
            placeholder="e.g. Kente Fabric (3 yards), Custom shoes, Design work..."
            value={form.description}
            onChange={e => update('description', e.target.value)}
            className="w-full h-12 px-4 rounded-xl border border-sand-200 bg-white text-ink text-sm outline-none focus:border-terra-400 focus:ring-2 focus:ring-terra-100"
          />
        </div>

        {/* Notes to buyer */}
        <div>
          <label className="block font-display font-semibold text-ink text-sm mb-2">
            Notes to buyer <span className="text-ink-light font-normal">(optional)</span>
          </label>
          <textarea
            placeholder="e.g. Please include your size / colour preference in notes..."
            value={form.notes}
            onChange={e => update('notes', e.target.value)}
            rows={2}
            className="w-full px-4 py-3 rounded-xl border border-sand-200 bg-white text-ink text-sm outline-none focus:border-terra-400 focus:ring-2 focus:ring-terra-100 resize-none"
          />
        </div>

        {/* Expiry */}
        <div>
          <label className="block font-display font-semibold text-ink text-sm mb-2">Link expiry</label>
          <div className="flex gap-2 flex-wrap">
            {EXPIRY_OPTIONS.map(opt => (
              <button
                key={String(opt.value)}
                onClick={() => update('expiry', opt.value)}
                className={cn(
                  'px-3 py-2 rounded-xl border text-xs font-medium transition-all',
                  form.expiry === opt.value ? 'border-terra-400 bg-terra-50 text-terra-700' : 'border-sand-200 bg-white text-ink-muted'
                )}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Preview */}
        {form.description && form.amount && fees && (
          <div className="bg-sand-50 border border-sand-200 rounded-2xl p-4">
            <p className="text-xs font-semibold text-ink-muted mb-3 uppercase tracking-wider">Buyer Preview</p>
            <div className="bg-white rounded-xl p-4 shadow-card">
              <div className="flex items-center gap-2 mb-3">
                <div className="h-8 w-8 rounded-full bg-terra-50 flex items-center justify-center">
                  <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4 text-terra-500">
                    <path d="M12 2L3 6v5c0 4.375 2.708 8.458 7 9.583C14.292 19.458 17 15.375 17 11V6L12 2z" stroke="currentColor" strokeWidth="1.5" />
                    <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <span className="text-xs font-medium text-terra-600">Escrow Protected Payment</span>
              </div>
              <p className="font-display font-bold text-ink text-base">{form.description}</p>
              <p className="text-xs text-ink-muted mt-0.5">from Gerald's Marketplace</p>
              <div className="mt-3 pt-3 border-t border-sand-100 flex justify-between">
                <span className="text-xs text-ink-muted">Total (incl. escrow fee)</span>
                <span className="font-display font-bold text-terra-500">{formatCurrency(fees.total, form.country)}</span>
              </div>
            </div>
          </div>
        )}

        {error && <p className="text-xs text-red-600">{error}</p>}

        <Button
          onClick={handleCreate}
          loading={loading}
          size="lg"
          className="w-full"
          disabled={!form.description.trim() || !form.amount}
        >
          Generate Payment Link
        </Button>
      </div>
    </AppShell>
  )
}
