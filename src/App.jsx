import { Routes, Route } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import Landing from './screens/Landing'
import SellerHome from './screens/SellerHome'
import CreateLink from './screens/CreateLink'
import LinkDetail from './screens/LinkDetail'
import PaymentPage from './screens/PaymentPage'
import EscrowCheckout from './screens/EscrowCheckout'
import Confirmation from './screens/Confirmation'
import OrderList from './screens/OrderList'
import OrderTracking from './screens/OrderTracking'
import SellerOnboarding from './screens/SellerOnboarding'
import Profile from './screens/Profile'

export default function App() {
  return (
    <AppProvider>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/seller" element={<SellerHome />} />
        <Route path="/seller/new" element={<CreateLink />} />
        <Route path="/seller/link/:linkId" element={<LinkDetail />} />
        <Route path="/pay/:linkId" element={<PaymentPage />} />
        <Route path="/pay/:linkId/checkout" element={<EscrowCheckout />} />
        <Route path="/confirm" element={<Confirmation />} />
        <Route path="/orders" element={<OrderList />} />
        <Route path="/orders/:id" element={<OrderTracking />} />
        <Route path="/onboarding" element={<SellerOnboarding />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </AppProvider>
  )
}
