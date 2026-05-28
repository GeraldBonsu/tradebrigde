import { createContext, useContext, useState } from 'react'
import { MOCK_LINKS, MOCK_TRANSACTIONS } from '../data/mockData'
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
  payoutProvider: 'MTN MoMo',
  payoutPhone: '+233 50 123 4567',
  verified: true,
}

export function AppProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(INITIAL_USER)
  const [links, setLinks] = useState(MOCK_LINKS)
  const [transactions, setTransactions] = useState(MOCK_TRANSACTIONS)

  function getLink(id) {
    return links.find(l => l.id === id) || null
  }

  function getTransaction(id) {
    return transactions.find(t => t.id === id) || null
  }

  function getSellerLinks() {
    return links.filter(l => l.sellerId === currentUser.id)
  }

  function getSellerTransactions() {
    return transactions.filter(t => t.sellerId === currentUser.id)
  }

  function getBuyerTransactions() {
    // For prototype: all transactions are visible as buyer transactions
    return transactions
  }

  function addLink({ amount, country, description, notes, expiresAt }) {
    const newLink = {
      id: `lnk-${Date.now()}`,
      sellerId: currentUser.id,
      amount: parseFloat(amount),
      country,
      description,
      notes: notes || '',
      status: 'active',
      createdAt: new Date().toISOString(),
      expiresAt: expiresAt || null,
      transactionId: null,
    }
    setLinks(prev => [newLink, ...prev])
    return newLink
  }

  function addTransaction({ linkId, buyerName, buyerPhone, paymentProvider }) {
    const link = getLink(linkId)
    if (!link) return null
    const fees = calculateFees(link.amount)
    const now = new Date()
    const autoRelease = new Date(now.getTime() + 72 * 60 * 60 * 1000)
    const newTxn = {
      id: `txn-${Date.now()}`,
      linkId,
      sellerId: link.sellerId,
      sellerName: currentUser.shopName,
      buyerName,
      buyerPhone,
      description: link.description,
      amount: fees.itemPrice,
      escrowFee: fees.commission,
      totalPaid: fees.total,
      sellerNet: fees.sellerNet,
      country: link.country,
      paymentProvider,
      status: 'held',
      escrowStep: 1,
      createdAt: now.toISOString(),
      autoReleaseAt: autoRelease.toISOString(),
    }
    setTransactions(prev => [newTxn, ...prev])
    // Mark link as paid
    setLinks(prev => prev.map(l => l.id === linkId ? { ...l, status: 'paid', transactionId: newTxn.id } : l))
    return newTxn
  }

  function updateTransaction(txnId, updates) {
    setTransactions(prev => prev.map(t => t.id === txnId ? { ...t, ...updates } : t))
  }

  function confirmReceipt(txnId) {
    updateTransaction(txnId, { status: 'released', escrowStep: 3 })
  }

  function openDispute(txnId) {
    updateTransaction(txnId, { status: 'disputed' })
  }

  function cancelLink(linkId) {
    setLinks(prev => prev.map(l => l.id === linkId ? { ...l, status: 'cancelled' } : l))
  }

  function switchRole(isSeller) {
    setCurrentUser(prev => ({ ...prev, isSeller }))
  }

  function completeOnboarding(data) {
    setCurrentUser(prev => ({ ...prev, ...data, isSeller: true }))
  }

  return (
    <AppContext.Provider
      value={{
        currentUser,
        links,
        transactions,
        getLink,
        getTransaction,
        getSellerLinks,
        getSellerTransactions,
        getBuyerTransactions,
        addLink,
        addTransaction,
        updateTransaction,
        confirmReceipt,
        openDispute,
        cancelLink,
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
