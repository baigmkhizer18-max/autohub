import { BrowserRouter, Route, Routes } from 'react-router-dom';
import ErrorBoundary from './components/common/ErrorBoundary';
import { ThemeProvider } from './contexts/ThemeContext';
import { ToastProvider } from './contexts/ToastContext';
import { SettingsProvider } from './contexts/SettingsContext';
import { AuthProvider } from './contexts/AuthContext';
import { WishlistProvider } from './contexts/WishlistContext';
import { CompareProvider } from './contexts/CompareContext';
import { RecentlyViewedProvider } from './contexts/RecentlyViewedContext';
import MainLayout from './layouts/MainLayout';
import ProtectedRoute from './components/auth/ProtectedRoute';

import HomePage from './pages/Home/HomePage';
import BrowseCarsPage from './pages/BrowseCars/BrowseCarsPage';
import CarDetailsPage from './pages/CarDetails/CarDetailsPage';
import BrandsPage from './pages/Brands/BrandsPage';
import AboutPage from './pages/About/AboutPage';
import ContactPage from './pages/Contact/ContactPage';
import FinancingPage from './pages/Financing/FinancingPage';
import WishlistPage from './pages/Wishlist/WishlistPage';
import ComparePage from './pages/Compare/ComparePage';
import SellYourCarPage from './pages/SellYourCar/SellYourCarPage';
import VirtualShowroomPage from './pages/Showroom/VirtualShowroomPage';
import CarQuizPage from './pages/Quiz/CarQuizPage';
import LoginPage from './pages/Auth/LoginPage';
import RegisterPage from './pages/Auth/RegisterPage';
import ForgotPasswordPage from './pages/Auth/ForgotPasswordPage';
import ResetPasswordPage from './pages/Auth/ResetPasswordPage';
import CustomerDashboardPage from './pages/Auth/CustomerDashboardPage';
import SellerDashboardPage from './pages/Seller/SellerDashboardPage';
import NotFoundPage from './pages/NotFoundPage';

import AdminLayout from './pages/Admin/AdminLayout';
import AdminOverview from './pages/Admin/AdminOverview';
import AdminVehicles from './pages/Admin/AdminVehicles';
import AdminInquiries from './pages/Admin/AdminInquiries';
import AdminBookings from './pages/Admin/AdminBookings';
import AdminSubmissions from './pages/Admin/AdminSubmissions';
import AdminReviews from './pages/Admin/AdminReviews';
import AdminCustomers from './pages/Admin/AdminCustomers';
import AdminSettings from './pages/Admin/AdminSettings';

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <ToastProvider>
          <SettingsProvider>
            <AuthProvider>
              <WishlistProvider>
                <CompareProvider>
                  <RecentlyViewedProvider>
                    <BrowserRouter>
                      <Routes>
                        {/* Public, Customer & Seller Routes */}
                        <Route element={<MainLayout />}>
                          <Route path="/" element={<HomePage />} />
                          <Route path="/browse" element={<BrowseCarsPage />} />
                          <Route path="/cars/:slug" element={<CarDetailsPage />} />
                          <Route path="/brands" element={<BrandsPage />} />
                          <Route path="/about" element={<AboutPage />} />
                          <Route path="/contact" element={<ContactPage />} />
                          <Route path="/financing" element={<FinancingPage />} />
                          <Route path="/wishlist" element={<WishlistPage />} />
                          <Route path="/compare" element={<ComparePage />} />
                          <Route path="/sell-your-car" element={<SellYourCarPage />} />
                          <Route path="/showroom" element={<VirtualShowroomPage />} />
                          <Route path="/quiz" element={<CarQuizPage />} />
                          <Route path="/login" element={<LoginPage />} />
                          <Route path="/register" element={<RegisterPage />} />
                          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
                          <Route path="/reset-password" element={<ResetPasswordPage />} />
                          <Route
                            path="/dashboard"
                            element={
                              <ProtectedRoute>
                                <CustomerDashboardPage />
                              </ProtectedRoute>
                            }
                          />
                          <Route
                            path="/seller"
                            element={
                              <ProtectedRoute allowedRoles={['seller', 'admin']}>
                                <SellerDashboardPage />
                              </ProtectedRoute>
                            }
                          />
                          <Route path="*" element={<NotFoundPage />} />
                        </Route>

                        {/* Admin Dashboard Routes */}
                        <Route
                          path="/admin"
                          element={
                            <ProtectedRoute requireAdmin>
                              <AdminLayout />
                            </ProtectedRoute>
                          }
                        >
                          <Route index element={<AdminOverview />} />
                          <Route path="vehicles" element={<AdminVehicles />} />
                          <Route path="inquiries" element={<AdminInquiries />} />
                          <Route path="bookings" element={<AdminBookings />} />
                          <Route path="submissions" element={<AdminSubmissions />} />
                          <Route path="reviews" element={<AdminReviews />} />
                          <Route path="customers" element={<AdminCustomers />} />
                          <Route path="settings" element={<AdminSettings />} />
                        </Route>
                      </Routes>
                    </BrowserRouter>
                  </RecentlyViewedProvider>
                </CompareProvider>
              </WishlistProvider>
            </AuthProvider>
          </SettingsProvider>
        </ToastProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
