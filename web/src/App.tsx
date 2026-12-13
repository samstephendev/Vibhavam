import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import RequireRole from './components/RequireRole';
import Skeleton from './components/Skeleton';
import StoreLayout from './features/storefront/layout/StoreLayout';
import AboutPage from './features/storefront/pages/AboutPage';
import BookEventPage from './features/storefront/pages/BookEventPage';
import HomePage from './features/storefront/pages/HomePage';
import LoginPage from './features/storefront/pages/LoginPage';
import NotFoundPage from './features/storefront/pages/NotFoundPage';
import PortfolioPage from './features/storefront/pages/PortfolioPage';
import ContactPage from './features/storefront/pages/ContactPage';
import RegisterPage from './features/storefront/pages/RegisterPage';
import ServiceDetailPage from './features/storefront/pages/ServiceDetailPage';
import ServicesPage from './features/storefront/pages/ServicesPage';

// Dashboards load on demand, so website visitors never download them.
const AdminLayout = lazy(() => import('./features/admin/AdminLayout'));
const AdminVendors = lazy(() => import('./features/admin/pages/AdminVendors'));
const AdminUsers = lazy(() => import('./features/admin/pages/AdminUsers'));
const AdminSettings = lazy(() => import('./features/admin/pages/AdminSettings'));
const VendorLayout = lazy(() => import('./features/vendor/VendorLayout'));
const VendorEarnings = lazy(() => import('./features/vendor/pages/VendorEarnings'));
// Shared by admin and vendor; `mode` decides what each one sees.
const BookingsOverview = lazy(() => import('./components/bookings/BookingsOverview'));
const BookingsList = lazy(() => import('./components/bookings/BookingsList'));
const BookingDetail = lazy(() => import('./components/bookings/BookingDetail'));
const ServicesList = lazy(() => import('./components/services/ServicesList'));
const ServiceForm = lazy(() => import('./components/services/ServiceForm'));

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
          <Route path="services" element={<ServicesPage />} />
          <Route path="services/:slug" element={<ServiceDetailPage />} />
          <Route path="portfolio" element={<PortfolioPage />} />
          <Route path="past-events" element={<Navigate to="/portfolio" replace />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="book" element={<BookEventPage />} />
          <Route path="login" element={<LoginPage />} />
          <Route path="register" element={<RegisterPage />} />
          {/* Old shop links point to services now. */}
          <Route path="shop" element={<Navigate to="/services" replace />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>

        <Route path="admin" element={<RequireRole roles={['admin']}><AdminLayout /></RequireRole>}>
          <Route index element={<BookingsOverview mode="admin" />} />
          <Route path="bookings" element={<BookingsList mode="admin" />} />
          <Route path="bookings/:id" element={<BookingDetail mode="admin" />} />
          <Route path="services" element={<ServicesList mode="admin" />} />
          <Route path="services/new" element={<ServiceForm mode="admin" />} />
          <Route path="services/:id" element={<ServiceForm mode="admin" />} />
          <Route path="vendors" element={<AdminVendors />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="settings" element={<AdminSettings />} />
        </Route>

        <Route path="vendor" element={<RequireRole roles={['vendor']}><VendorLayout /></RequireRole>}>
          <Route index element={<BookingsOverview mode="vendor" />} />
          <Route path="bookings" element={<BookingsList mode="vendor" />} />
          <Route path="bookings/:id" element={<BookingDetail mode="vendor" />} />
          <Route path="services" element={<ServicesList mode="vendor" />} />
          <Route path="services/new" element={<ServiceForm mode="vendor" />} />
          <Route path="services/:id" element={<ServiceForm mode="vendor" />} />
          <Route path="earnings" element={<VendorEarnings />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
