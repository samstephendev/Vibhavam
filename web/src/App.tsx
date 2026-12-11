import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { CartProvider } from './features/storefront/cart/CartContext';
import StoreLayout from './features/storefront/layout/StoreLayout';
import HomePage from './features/storefront/pages/HomePage';
import ProductListPage from './features/storefront/pages/ProductListPage';
import ProductDetailPage from './features/storefront/pages/ProductDetailPage';
import CartPage from './features/storefront/pages/CartPage';
import CheckoutPage from './features/storefront/pages/CheckoutPage';
import OrderConfirmationPage from './features/storefront/pages/OrderConfirmationPage';
import LoginPage from './features/storefront/pages/LoginPage';
import RegisterPage from './features/storefront/pages/RegisterPage';
import NotFoundPage from './features/storefront/pages/NotFoundPage';

export default function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <Routes>
          <Route element={<StoreLayout />}>
            <Route index element={<HomePage />} />
            <Route path="products" element={<ProductListPage />} />
            <Route path="products/:slug" element={<ProductDetailPage />} />
            <Route path="cart" element={<CartPage />} />
            <Route path="checkout" element={<CheckoutPage />} />
            <Route path="order-confirmation/:orderNumber" element={<OrderConfirmationPage />} />
            <Route path="login" element={<LoginPage />} />
            <Route path="register" element={<RegisterPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </CartProvider>
    </BrowserRouter>
  );
}
