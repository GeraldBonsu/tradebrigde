import { createContext, useContext, useState } from 'react'
import { MOCK_ORDERS, PRODUCTS, SELLERS } from '../data/mockData'
import { calculateFees } from '../lib/escrow'

const AppContext = createContext(null)

const INITIAL_USER = {
  id: 'user-1',
  name: 'Gerald Bonsu',
  phone: '+233 50 123 4567',
  city: 'Accra',
  country: 'GH',
  isSeller: true,
  shopName: "Gerald's Marketplace",
  verified: true,
}

export function AppProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(INITIAL_USER)
  const [orders, setOrders] = useState(MOCK_ORDERS)
  const [lastOrderId, setLastOrderId] = useState(null)

  function getProduct(id) {
    return PRODUCTS.find(p => p.id === id) || null
  }

  function getSeller(id) {
    return SELLERS.find(s => s.id === id) || null
  }

  function getOrder(id) {
    return orders.find(o => o.id === id) || null
  }

  function getBuyerOrders() {
    return orders.filter(o => o.buyerId === currentUser.id)
  }

  function addOrder({ productId, sellerId, paymentProvider, phone, country }) {
    const product = getProduct(productId)
    if (!product) return null
    const fees = calculateFees(product.price)
    const now = new Date()
    const autoRelease = new Date(now.getTime() + 72 * 60 * 60 * 1000)
    const newOrder = {
      id: `ord-${Date.now()}`,
      productId,
      sellerId,
      buyerId: currentUser.id,
      status: 'held',
      escrowStep: 1,
      grossAmount: fees.total,
      commissionAmount: fees.commission,
      sellerNetAmount: fees.sellerNet,
      country,
      paymentProvider,
      phone,
      createdAt: now.toISOString(),
      autoReleaseAt: autoRelease.toISOString(),
    }
    setOrders(prev => [newOrder, ...prev])
    setLastOrderId(newOrder.id)
    return newOrder
  }

  function updateOrder(orderId, updates) {
    setOrders(prev => prev.map(o => (o.id === orderId ? { ...o, ...updates } : o)))
  }

  function confirmReceipt(orderId) {
    updateOrder(orderId, { status: 'released', escrowStep: 3 })
  }

  function openDispute(orderId) {
    updateOrder(orderId, { status: 'disputed' })
  }

  function switchRole(isSeller) {
    setCurrentUser(prev => ({ ...prev, isSeller }))
  }

  function completeOnboarding(sellerData) {
    setCurrentUser(prev => ({ ...prev, ...sellerData, isSeller: true }))
  }

  return (
    <AppContext.Provider
      value={{
        currentUser,
        orders,
        lastOrderId,
        getProduct,
        getSeller,
        getOrder,
        getBuyerOrders,
        addOrder,
        updateOrder,
        confirmReceipt,
        openDispute,
        switchRole,
        completeOnboarding,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  return useContext(AppContext)
}
