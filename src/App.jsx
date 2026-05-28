import { Routes, Route } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import Home from './screens/Home'
import ProductDetail from './screens/ProductDetail'
import EscrowCheckout from './screens/EscrowCheckout'
import Confirmation from './screens/Confirmation'
import OrderTracking from './screens/OrderTracking'
import OrderList from './screens/OrderList'
import SellerDashboard from './screens/SellerDashboard'
import SellerOnboarding from './screens/SellerOnboarding'
import Profile from './screens/Profile'

export default function App() {
  return (
    <AppProvider>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/checkout/:id" element={<EscrowCheckout />} />
        <Route path="/confirm" element={<Confirmation />} />
        <Route path="/orders" element={<OrderList />} />
        <Route path="/orders/:id" element={<OrderTracking />} />
        <Route path="/sell" element={<SellerDashboard />} />
        <Route path="/onboarding" element={<SellerOnboarding />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </AppProvider>
  )
}
