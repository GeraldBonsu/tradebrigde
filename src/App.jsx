import { Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Launcher from './screens/Launcher';
import SellerOnboarding from './screens/SellerOnboarding';
import SellerHome from './screens/SellerHome';
import CreateLink from './screens/CreateLink';
import ShareLink from './screens/ShareLink';
import SellerOrder from './screens/SellerOrder';
import SellerPayout from './screens/SellerPayout';
import PaymentPage from './screens/PaymentPage';
import EscrowCheckout from './screens/EscrowCheckout';
import OrderTracking from './screens/OrderTracking';
import Profile from './screens/Profile';

export default function App() {
  return (
    <AppProvider>
      <Routes>
        <Route path="/" element={<Launcher />} />
        <Route path="/seller/onboarding" element={<SellerOnboarding />} />
        <Route path="/seller" element={<SellerHome />} />
        <Route path="/seller/create" element={<CreateLink />} />
        <Route path="/seller/share" element={<ShareLink />} />
        <Route path="/seller/order" element={<SellerOrder />} />
        <Route path="/seller/payout" element={<SellerPayout />} />
        <Route path="/pay/:linkId" element={<PaymentPage />} />
        <Route path="/pay/:linkId/checkout" element={<EscrowCheckout />} />
        <Route path="/pay/:linkId/tracking" element={<OrderTracking />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AppProvider>
  );
}
