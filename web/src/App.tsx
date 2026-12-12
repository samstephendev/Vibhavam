import { Route, Routes } from 'react-router-dom';
import StoreLayout from './features/storefront/layout/StoreLayout';
import HomePage from './features/storefront/pages/HomePage';
import ShopPage from './features/storefront/pages/ShopPage';
import ProductPage from './features/storefront/pages/ProductPage';
import CartPage from './features/storefront/pages/CartPage';
import CheckoutPage from './features/storefront/pages/CheckoutPage';
import OrderConfirmedPage from './features/storefront/pages/OrderConfirmedPage';
import LoginPage from './features/storefront/pages/LoginPage';
import RegisterPage from './features/storefront/pages/RegisterPage';
import NotFoundPage from './features/storefront/pages/NotFoundPage';

export default function App() {
  return (
    <Routes>
      <Route element={<StoreLayout />}>
        <Route index element={<HomePage />} />
        <Route path="shop" element={<ShopPage />} />
        <Route path="product/:slug" element={<ProductPage />} />
        <Route path="cart" element={<CartPage />} />
        <Route path="checkout" element={<CheckoutPage />} />
        <Route path="order/:orderNumber" element={<OrderConfirmedPage />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="register" element={<RegisterPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
