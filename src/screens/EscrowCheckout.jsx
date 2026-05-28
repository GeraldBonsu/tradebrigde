import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import AppShell from '../components/layout/AppShell'
import TopBar from '../components/layout/TopBar'
import Button from '../components/ui/Button'
import EscrowStepper from '../components/ui/EscrowStepper'
import EscrowBadge from '../components/ui/EscrowBadge'
import { useApp } from '../context/AppContext'
import { formatCurrency, getProviders } from '../lib/locale'
import { calculateFees, initiatePayment } from '../lib/escrow'
import { cn } from '../lib/cn'

export default function EscrowCheckout() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { getProduct, getSeller, addOrder } = useApp()

  const product = getProduct(id)
  const seller = product ? getSeller(product.sellerId) : null

  const [step, setStep] = useState(1)
  const [selectedProvider, setSelectedProvider] = useState(null)
  const [phone, setPhone] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  if (!product) {
    return (
      <AppShell>
        <div className="flex flex-col items-center justify-center min-h-screen gap-3">
          <p className="font-display font-bold text-ink">Product not found</p>
          <Button onClick={() => navigate('/')} variant="outline">Go Home</Button>
        </div>
      </AppShell>
    )
  }

  const countryCode = product.country
  const providers = getProviders(countryCode)
  const fees = calculateFees(product.price)

  async function handleConfirm() {
    if (!selectedProvider || !phone.trim()) {
      setError('Please select a payment method and enter your phone number.')
      return
    }
    setError('')
    setLoading(true)
    try {
      await initiatePayment({ phone, provider: selectedProvider, amount: fees.total, countryCode })
      const order = addOrder({
        productId: product.id,
        sellerId: product.sellerId,
        paymentProvider: providers.find(p => p.id === selectedProvider)?.name || selectedProvider,
        phone,
        country: countryCode,
      })
      navigate('/confirm', { state: { orderId: order.id } })
    } catch {
      setError('Payment failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AppShell noNav>
      <TopBar title="Secure Checkout" back />

      <div className="px-4 pt-4 pb-8">
        {/* Stepper */}
        <EscrowStepper currentStep={0} />

        {step === 1 ? (
          <>
            {/* Product summary */}
            <div className="mt-5 flex items-center gap-3 bg-white rounded-2xl p-3 shadow-card border border-sand-100">
              <img src={product.images[0]} alt={product.title} className="h-16 w-16 rounded-xl object-cover flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-ink leading-snug line-clamp-2">{product.title}</p>
                <p className="text-xs text-ink-muted mt-0.5">{seller?.shopName}</p>
              </div>
              <p className="text-terra-500 font-display font-bold text-base flex-shrink-0">
                {formatCurrency(product.price, countryCode)}
              </p>
            </div>

            {/* Payment method */}
            <div className="mt-5">
              <h2 className="font-display font-semibold text-ink mb-3">Choose payment method</h2>
              <div className="flex flex-col gap-2">
                {providers.map(provider => (
                  <button
                    key={provider.id}
                    onClick={() => setSelectedProvider(provider.id)}
                    className={cn(
                      'flex items-center gap-3 p-4 rounded-2xl border-2 text-left transition-all duration-150',
                      selectedProvider === provider.id
                        ? 'border-terra-400 bg-terra-50 shadow-btn'
                        : 'border-sand-200 bg-white hover:border-sand-300'
                    )}
                  >
                    <span className="text-2xl">{provider.logo}</span>
                    <div className="flex-1">
                      <p className="font-semibold text-ink text-sm">{provider.name}</p>
                      <p className="text-xs text-ink-muted">{provider.hint}</p>
                    </div>
                    <div className={cn(
                      'h-5 w-5 rounded-full border-2 flex items-center justify-center flex-shrink-0',
                      selectedProvider === provider.id ? 'border-terra-500 bg-terra-500' : 'border-sand-300'
                    )}>
                      {selectedProvider === provider.id && (
                        <div className="h-2 w-2 rounded-full bg-white" />
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Phone number */}
            <div className="mt-4">
              <label className="block font-display font-semibold text-ink text-sm mb-2">
                Mobile Money Number
              </label>
              <input
                type="tel"
                placeholder={countryCode === 'GH' ? '+233 XX XXX XXXX' : '+255 7X XXX XXXX'}
                value={phone}
                onChange={e => setPhone(e.target.value)}
                className="w-full h-12 px-4 rounded-xl border border-sand-200 bg-white text-ink text-sm outline-none focus:border-terra-400 focus:ring-2 focus:ring-terra-100 transition-all"
              />
            </div>

            {error && <p className="mt-2 text-xs text-red-600">{error}</p>}

            <Button
              onClick={() => {
                if (!selectedProvider || !phone.trim()) {
                  setError('Please select a payment method and enter your phone number.')
                  return
                }
                setError('')
                setStep(2)
              }}
              size="lg"
              className="w-full mt-6"
            >
              Continue to Review
            </Button>
          </>
        ) : (
          <>
            {/* Step 2: Confirm */}
            <div className="mt-5">
              <h2 className="font-display font-semibold text-ink mb-4">Review your order</h2>

              {/* Order summary */}
              <div className="bg-white rounded-2xl shadow-card border border-sand-100 overflow-hidden">
                <div className="flex items-center gap-3 p-4 border-b border-sand-100">
                  <img src={product.images[0]} alt={product.title} className="h-16 w-16 rounded-xl object-cover flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-ink leading-snug">{product.title}</p>
                    <p className="text-xs text-ink-muted mt-0.5">{seller?.shopName}</p>
                  </div>
                </div>

                <div className="p-4 space-y-2.5">
                  <div className="flex justify-between text-sm">
                    <span className="text-ink-muted">Item price</span>
                    <span className="text-ink font-medium">{formatCurrency(fees.itemPrice, countryCode)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-ink-muted flex items-center gap-1">
                      Escrow service fee
                      <span className="text-[10px] bg-terra-50 text-terra-600 px-1.5 rounded-full font-medium">5%</span>
                    </span>
                    <span className="text-ink font-medium">{formatCurrency(fees.commission, countryCode)}</span>
                  </div>
                  <div className="border-t border-sand-200 pt-2.5 flex justify-between">
                    <span className="font-display font-bold text-ink">Total</span>
                    <span className="font-display font-bold text-terra-500 text-lg">
                      {formatCurrency(fees.total, countryCode)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Payment info */}
              <div className="mt-3 flex items-center gap-2 p-3 bg-sand-100 rounded-xl">
                <span className="text-lg">{providers.find(p => p.id === selectedProvider)?.logo}</span>
                <div>
                  <p className="text-sm font-medium text-ink">{providers.find(p => p.id === selectedProvider)?.name}</p>
                  <p className="text-xs text-ink-muted">{phone}</p>
                </div>
                <button
                  onClick={() => setStep(1)}
                  className="ml-auto text-xs text-terra-500 font-medium hover:underline"
                >
                  Change
                </button>
              </div>

              {/* Escrow explanation */}
              <EscrowBadge variant="banner" className="mt-4" />

              <p className="text-xs text-ink-light text-center mt-3 leading-relaxed px-2">
                Funds are held in escrow until you confirm delivery.<br />
                Auto-released after 72 hours if no dispute is raised.
              </p>

              {error && <p className="mt-2 text-xs text-red-600 text-center">{error}</p>}

              <Button
                onClick={handleConfirm}
                loading={loading}
                size="lg"
                className="w-full mt-5"
              >
                Confirm & Pay {formatCurrency(fees.total, countryCode)}
              </Button>

              <Button
                onClick={() => setStep(1)}
                variant="ghost"
                size="md"
                className="w-full mt-2"
              >
                Back
              </Button>
            </div>
          </>
        )}
      </div>
    </AppShell>
  )
}
