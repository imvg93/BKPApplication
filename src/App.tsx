import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { AppLayout } from './components/layout/AppLayout';
import { PhoneFrame } from './components/layout/PhoneFrame';
import { ToastProvider } from './context/ToastContext';
import HomeView from './views/HomeView';
import ShopView from './views/ShopView';
import ProductDetailView from './views/ProductDetailView';
import CartView from './views/CartView';
import CheckoutView from './views/CheckoutView';
import DesignStudioView from './views/DesignStudioView';
import RoomPlannerView from './views/RoomPlannerView';
import InspirationView from './views/InspirationView';
import NotFoundView from './views/NotFoundView';

export default function App() {
  return (
    <Router>
      <PhoneFrame>
        <ToastProvider>
          <Routes>
            <Route element={<AppLayout />}>
              <Route index element={<HomeView />} />
              <Route path="shop" element={<ShopView />} />
              <Route path="product/:id" element={<ProductDetailView />} />
              <Route path="cart" element={<CartView />} />
              <Route path="checkout" element={<CheckoutView />} />
              <Route path="design-studio" element={<DesignStudioView />} />
              <Route path="room-planner" element={<RoomPlannerView />} />
              <Route path="inspiration" element={<InspirationView />} />
              <Route path="*" element={<NotFoundView />} />
            </Route>
          </Routes>
        </ToastProvider>
      </PhoneFrame>
    </Router>
  );
}
