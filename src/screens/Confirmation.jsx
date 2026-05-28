import { useEffect, useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import AppShell from '../components/layout/AppShell'
import Button from '../components/ui/Button'
import EscrowStepper from '../components/ui/EscrowStepper'
import { useApp } from '../context/AppContext'

export default function Confirmation() {
  const navigate = useNavigate()
  const location = useLocation()
  const { lastOrderId, getOrder } = useApp()
  const [visible, setVisible] = useState(false)

  const orderId = location.state?.orderId || lastOrderId
  const order = orderId ? getOrder(orderId) : null

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100)
    return () => clearTimeout(t)
  }, [])

  const shortId = orderId ? orderId.slice(-8).toUpperCase() : 'TB-000000'

  return (
    <AppShell noNav>
      <div className="flex flex-col min-h-screen px-6 py-12">
        {/* Animated checkmark */}
        <div className="flex-1 flex flex-col items-center justify-center text-center">
          <div
            className={`transition-all duration-500 ${visible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`}
          >
            <div className="relative h-24 w-24 mx-auto mb-6">
              <div className="absolute inset-0 rounded-full bg-forest-50 animate-ping opacity-30" style={{ animationDuration: '2s' }} />
              <div className="relative h-24 w-24 rounded-full bg-forest-600 flex items-center justify-center shadow-lg">
                <svg viewBox="0 0 48 48" fill="none" className="h-12 w-12">
                  <path
                    d="M10 24l10 10 18-20"
                    stroke="white"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeDasharray="100"
                    strokeDashoffset={visible ? 0 : 100}
                    style={{ transition: 'stroke-dashoffset 0.6s ease 0.3s' }}
                  />
                </svg>
              </div>
            </div>
          </div>

          <div
            className={`transition-all duration-500 delay-300 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          >
            <h1 className="font-display font-bold text-2xl text-ink">Order Placed!</h1>
            <p className="text-ink-muted mt-2 leading-relaxed">
              Your payment is safely held in escrow.<br />
              Funds release when you confirm delivery.
            </p>

            {/* Order ID */}
            <div className="mt-4 inline-flex items-center gap-2 bg-sand-100 px-4 py-2 rounded-xl">
              <span className="text-xs text-ink-muted">Order ID</span>
              <span className="font-mono text-sm font-bold text-ink">#{shortId}</span>
            </div>
          </div>

          {/* Escrow stepper */}
          <div
            className={`w-full mt-8 transition-all duration-500 delay-500 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          >
            <div className="bg-white rounded-2xl p-5 shadow-card border border-sand-100">
              <p className="text-sm font-display font-semibold text-ink mb-4 text-left">Escrow Status</p>
              <EscrowStepper currentStep={1} />
              <p className="text-xs text-ink-muted text-center mt-4 leading-relaxed">
                Seller has been notified. Delivery expected within 3–5 business days.
              </p>
            </div>
          </div>

          {/* Trust points */}
          <div
            className={`w-full mt-4 grid grid-cols-3 gap-2 transition-all duration-500 delay-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          >
            {[
              { icon: '🔒', text: 'Funds secured' },
              { icon: '📦', text: 'Seller ships' },
              { icon: '✅', text: 'You confirm' },
            ].map((item, i) => (
              <div key={i} className="bg-terra-50 rounded-xl p-3 text-center">
                <p className="text-xl mb-1">{item.icon}</p>
                <p className="text-xs text-terra-700 font-medium">{item.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTAs */}
        <div
          className={`flex flex-col gap-3 mt-8 transition-all duration-500 delay-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
        >
          <Button
            onClick={() => orderId ? navigate(`/orders/${orderId}`) : navigate('/orders')}
            size="lg"
            className="w-full"
          >
            Track My Order
          </Button>
          <Button
            onClick={() => navigate('/')}
            variant="outline"
            size="lg"
            className="w-full"
          >
            Continue Shopping
          </Button>
        </div>
      </div>
    </AppShell>
  )
}
