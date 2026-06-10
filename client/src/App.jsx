import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './context/AuthContext'

// Layouts
import PublicLayout from './components/layout/PublicLayout'
import DashboardLayout from './components/layout/DashboardLayout'

// Public Pages
import HomePage from './pages/public/HomePage'
import ServicesPage from './pages/public/ServicesPage'
import PricingPage from './pages/public/PricingPage'
import BookingPage from './pages/public/BookingPage'
import AboutPage from './pages/public/AboutPage'
import ContactPage from './pages/public/ContactPage'

// Auth Pages
import LoginPage from './pages/auth/LoginPage'
import RegisterPage from './pages/auth/RegisterPage'

// Customer Pages
import CustomerDashboard from './pages/customer/CustomerDashboard'
import CustomerBookings from './pages/customer/CustomerBookings'
import CustomerProfile from './pages/customer/CustomerProfile'

// Cleaner Pages
import CleanerDashboard from './pages/cleaner/CleanerDashboard'
import CleanerJobs from './pages/cleaner/CleanerJobs'

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminBookings from './pages/admin/AdminBookings'
import AdminFinances from './pages/admin/AdminFinances'
import AdminCleaners from './pages/admin/AdminCleaners'
import AdminCustomers from './pages/admin/AdminCustomers'

// Protected Route Component
function ProtectedRoute({ children, allowedRoles }) {
  const { user, loading } = useAuth()
  if (loading) return (
    <div className="min-h-screen flex items-center justify-center" style={{background:'#0f172a'}}>
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-teal-600 border-t-transparent rounded-full animate-spin" />
        <p className="text-navy-400 text-sm">Loading...</p>
      </div>
    </div>
  )
  if (!user) return <Navigate to="/login" replace />
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    const redirectMap = { admin: '/admin', cleaner: '/cleaner', customer: '/customer' }
    return <Navigate to={redirectMap[user.role] || '/'} replace />
  }
  return children
}

export default function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/book" element={<BookingPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Route>

      {/* Auth Routes */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* Customer Routes */}
      <Route path="/customer" element={
        <ProtectedRoute allowedRoles={['customer','admin']}>
          <DashboardLayout role="customer" />
        </ProtectedRoute>
      }>
        <Route index element={<CustomerDashboard />} />
        <Route path="bookings" element={<CustomerBookings />} />
        <Route path="profile" element={<CustomerProfile />} />
      </Route>

      {/* Cleaner Routes */}
      <Route path="/cleaner" element={
        <ProtectedRoute allowedRoles={['cleaner','admin']}>
          <DashboardLayout role="cleaner" />
        </ProtectedRoute>
      }>
        <Route index element={<CleanerDashboard />} />
        <Route path="jobs" element={<CleanerJobs />} />
      </Route>

      {/* Admin Routes */}
      <Route path="/admin" element={
        <ProtectedRoute allowedRoles={['admin']}>
          <DashboardLayout role="admin" />
        </ProtectedRoute>
      }>
        <Route index element={<AdminDashboard />} />
        <Route path="bookings" element={<AdminBookings />} />
        <Route path="finances" element={<AdminFinances />} />
        <Route path="cleaners" element={<AdminCleaners />} />
        <Route path="customers" element={<AdminCustomers />} />
      </Route>

      {/* Catch-all */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
