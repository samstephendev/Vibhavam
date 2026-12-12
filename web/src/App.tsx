import { lazy, Suspense } from 'react';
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
import BookEventPage from './features/storefront/pages/BookEventPage';
import RequireRole from './components/RequireRole';
import Skeleton from './components/Skeleton';
const AdminLayout = lazy(() => import('./features/admin/AdminLayout'));
const AdminOverview = lazy(() => import('./features/admin/pages/AdminOverview'));
const AdminBookings = lazy(() => import('./features/admin/pages/AdminBookings'));
const AdminBookingDetail = lazy(() => import('./features/admin/pages/AdminBookingDetail'));
const AdminOrders = lazy(() => import('./features/admin/pages/AdminOrders'));
const AdminProducts = lazy(() => import('./features/admin/pages/AdminProducts'));
const AdminCategories = lazy(() => import('./features/admin/pages/AdminCategories'));
const AdminVendors = lazy(() => import('./features/admin/pages/AdminVendors'));
const AdminUsers = lazy(() => import('./features/admin/pages/AdminUsers'));
const AdminSettings = lazy(() => import('./features/admin/pages/AdminSettings'));
const VendorLayout = lazy(() => import('./features/vendor/VendorLayout'));
const VendorOverview = lazy(() => import('./features/vendor/pages/VendorOverview'));
const VendorProducts = lazy(() => import('./features/vendor/pages/VendorProducts'));
const VendorProductForm = lazy(() => import('./features/vendor/pages/VendorProductForm'));
const VendorOrders = lazy(() => import('./features/vendor/pages/VendorOrders'));
const VendorEarnings = lazy(() => import('./features/vendor/pages/VendorEarnings'));

// Dashboards load on demand, so shoppers never download them.
const dashboardFallback = (
  <div className="mx-auto max-w-6xl space-y-4 p-6">
    <Skeleton className="h-8 w-48" />
    <Skeleton className="h-64 w-full" />
  </div>
);

export default function App() {
  return (
    <Suspense fallback={dashboardFallback}>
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
          <Route path="book" element={<BookEventPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>

        <Route path="admin" element={<RequireRole roles={['admin']}><AdminLayout /></RequireRole>}>
          <Route index element={<AdminOverview />} />
          <Route path="bookings" element={<AdminBookings />} />
          <Route path="bookings/:id" element={<AdminBookingDetail />} />
          <Route path="orders" element={<AdminOrders />} />
          <Route path="products" element={<AdminProducts />} />
          <Route path="categories" element={<AdminCategories />} />
          <Route path="vendors" element={<AdminVendors />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="settings" element={<AdminSettings />} />
        </Route>

        <Route path="vendor" element={<RequireRole roles={['vendor']}><VendorLayout /></RequireRole>}>
          <Route index element={<VendorOverview />} />
          <Route path="products" element={<VendorProducts />} />
          <Route path="products/new" element={<VendorProductForm />} />
          <Route path="products/:id" element={<VendorProductForm />} />
          <Route path="orders" element={<VendorOrders />} />
          <Route path="earnings" element={<VendorEarnings />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
