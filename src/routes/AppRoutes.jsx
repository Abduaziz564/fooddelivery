import { Routes, Route } from 'react-router-dom'
import UserLayout from '../layouts/UserLayout'
import AdminLayout from '../layouts/AdminLayout'
import ProtectedRoute from './ProtectedRoute'
import AdminRoute from './AdminRoute'
import HomePage from '../pages/user/HomePage'
import RestaurantsPage from '../pages/user/RestaurantsPage'
import RestaurantDetailsPage from '../pages/user/RestaurantDetailsPage'
import ProductsPage from '../pages/user/ProductsPage'
import ProductDetailsPage from '../pages/user/ProductDetailsPage'
import FavoritesPage from '../pages/user/FavoritesPage'
import CartPage from '../pages/user/CartPage'
import CheckoutPage from '../pages/user/CheckoutPage'
import ProfilePage from '../pages/user/ProfilePage'
import OrderHistoryPage from '../pages/user/OrderHistoryPage'
import OrderTrackingPage from '../pages/user/OrderTrackingPage'
import LoginPage from '../pages/user/LoginPage'
import RegisterPage from '../pages/user/RegisterPage'
import NotFoundPage from '../pages/user/NotFoundPage'
import AdminDashboardPage from '../pages/admin/AdminDashboardPage'
import AdminProductsPage from '../pages/admin/AdminProductsPage'
import AdminRestaurantsPage from '../pages/admin/AdminRestaurantsPage'
import AdminOrdersPage from '../pages/admin/AdminOrdersPage'
import AdminUsersPage from '../pages/admin/AdminUsersPage'
import AdminPromosPage from '../pages/admin/AdminPromosPage'
import AdminBannersPage from '../pages/admin/AdminBannersPage'
import AdminSettingsPage from '../pages/admin/AdminSettingsPage'

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<UserLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/restaurants" element={<RestaurantsPage />} />
        <Route path="/restaurants/:id" element={<RestaurantDetailsPage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/products/:id" element={<ProductDetailsPage />} />
        <Route path="/favorites" element={<FavoritesPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<ProtectedRoute><CheckoutPage /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
        <Route path="/orders" element={<ProtectedRoute><OrderHistoryPage /></ProtectedRoute>} />
        <Route path="/orders/:id" element={<ProtectedRoute><OrderTrackingPage /></ProtectedRoute>} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>

      <Route
        path="/admin"
        element={<AdminRoute><AdminLayout /></AdminRoute>}
      >
        <Route index element={<AdminDashboardPage />} />
        <Route path="products" element={<AdminProductsPage />} />
        <Route path="restaurants" element={<AdminRestaurantsPage />} />
        <Route path="orders" element={<AdminOrdersPage />} />
        <Route path="users" element={<AdminUsersPage />} />
        <Route path="promos" element={<AdminPromosPage />} />
        <Route path="banners" element={<AdminBannersPage />} />
        <Route path="settings" element={<AdminSettingsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
