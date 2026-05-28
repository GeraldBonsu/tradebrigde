export const COMMISSION_RATE = 0.05

export function calculateFees(itemPrice) {
  const commission = Math.round(itemPrice * COMMISSION_RATE * 100) / 100
  const total = Math.round((itemPrice + commission) * 100) / 100
  const sellerNet = Math.round((itemPrice - commission) * 100) / 100
  return { itemPrice, commission, total, sellerNet }
}

export const ESCROW_STEPS = [
  { label: 'Paid', sublabel: 'Payment received', icon: 'credit-card' },
  { label: 'Held', sublabel: 'Funds secured', icon: 'lock' },
  { label: 'Delivered', sublabel: 'Item on its way', icon: 'package' },
  { label: 'Released', sublabel: 'Funds released', icon: 'check-circle' },
]

export const STATUS_LABELS = {
  paid: { label: 'Paid', color: 'text-gold-700 bg-gold-50' },
  held: { label: 'In Escrow', color: 'text-gold-700 bg-gold-50' },
  delivered: { label: 'Delivered', color: 'text-blue-700 bg-blue-50' },
  released: { label: 'Released', color: 'text-forest-600 bg-forest-50' },
  disputed: { label: 'Disputed', color: 'text-red-700 bg-red-50' },
}

// Stubs — replace with real Flutterwave/Paystack PSP calls later
export async function initiatePayment({ orderId, amount, phone, provider, countryCode }) {
  await new Promise(r => setTimeout(r, 1200))
  return { success: true, reference: `TB-${Date.now()}`, orderId }
}

export async function releaseEscrow(orderId) {
  await new Promise(r => setTimeout(r, 800))
  return { success: true, orderId, releasedAt: new Date().toISOString() }
}

export async function openDispute(orderId, reason) {
  await new Promise(r => setTimeout(r, 600))
  return { success: true, ticketId: `DIS-${Date.now()}` }
}

export async function requestPayout(sellerId, amount) {
  await new Promise(r => setTimeout(r, 1000))
  return { success: true, payoutId: `PAY-${Date.now()}`, amount }
}
