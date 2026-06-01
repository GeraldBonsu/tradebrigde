import { createContext, useContext, useState } from 'react';
import { newTxn, AUTO_RELEASE_DAYS } from '../data/mockData';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [selectedMarket, setSelectedMarket] = useState(null); // 'GH' | 'TZ'
  const [onboarded, setOnboarded] = useState(false);
  const [user, setUser] = useState(null);
  const [txn, setTxn] = useState(null);

  function selectMarket(mk) {
    setSelectedMarket(mk);
    if (!txn) setTxn(newTxn(mk));
  }

  function completeOnboarding(data) {
    setUser({ ...data, market: selectedMarket });
    setOnboarded(true);
    if (!txn) setTxn(newTxn(selectedMarket));
  }

  function createLink({ amount, title, desc, photo }) {
    const base = newTxn(selectedMarket);
    const link = { ...base, amount, title, desc, photo, status: 'awaiting' };
    setTxn(link);
    return link;
  }

  function buyerPay({ provId, phone }) {
    if (!txn) return;
    setTxn({
      ...txn,
      status: 'paid_held',
      paidProvider: provId,
      buyer: { name: 'You (buyer)', phone },
      autoReleaseAt: Date.now() + AUTO_RELEASE_DAYS * 86400000,
    });
  }

  function confirmReceipt() {
    if (!txn) return;
    setTxn({ ...txn, status: 'released' });
  }

  function openDispute(reason, reasonLabel) {
    if (!txn) return;
    setTxn({ ...txn, status: 'disputed', dispute: { reason, reasonLabel } });
  }

  function resetTxn() {
    setTxn(selectedMarket ? newTxn(selectedMarket) : null);
  }

  return (
    <AppContext.Provider value={{
      selectedMarket,
      onboarded,
      user,
      txn,
      setTxn,
      selectMarket,
      completeOnboarding,
      createLink,
      buyerPay,
      confirmReceipt,
      openDispute,
      resetTxn,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
