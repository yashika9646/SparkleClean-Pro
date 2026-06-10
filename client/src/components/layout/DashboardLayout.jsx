import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { useAuth } from '../../context/AuthContext'
import {
  LayoutDashboard, CalendarDays, DollarSign, Users, UserCheck,
  Briefcase, LogOut, Menu, X, ChevronRight, Star, Settings
} from 'lucide-react'

const NAV_CONFIG = {
  admin: [
    { label: 'Overview',   path: '/admin',           icon: LayoutDashboard },
    { label: 'Bookings',   path: '/admin/bookings',  icon: CalendarDays },
    { label: 'Finances',   path: '/admin/finances',  icon: DollarSign },
    { label: 'Cleaners',   path: '/admin/cleaners',  icon: UserCheck },
    { label: 'Customers',  path: '/admin/customers', icon: Users },
  ],
  customer: [
    { label: 'Dashboard',  path: '/customer',          icon: LayoutDashboard },
    { label: 'My Bookings',path: '/customer/bookings', icon: CalendarDays },
    { label: 'Profile',    path: '/customer/profile',  icon: Settings },
  ],
  cleaner: [
    { label: 'Dashboard',  path: '/cleaner',         icon: LayoutDashboard },
    { label: 'My Jobs',    path: '/cleaner/jobs',    icon: Briefcase },
  ],
}

const ROLE_COLORS = {
  admin:    { bg: 'from-purple-600 to-purple-800', badge: 'bg-purple-500/20 text-purple-300 border-purple-500/30' },
  customer: { bg: 'from-teal-600 to-teal-800',    badge: 'bg-teal-500/20 text-teal-300 border-teal-500/30' },
  cleaner:  { bg: 'from-blue-600 to-blue-800',    badge: 'bg-blue-500/20 text-blue-300 border-blue-500/30' },
}

export default function DashboardLayout({ role }) {
  const { user, logout } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const navItems = NAV_CONFIG[role] || []
  const colors = ROLE_COLORS[role] || ROLE_COLORS.customer

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <div className="min-h-screen flex" style={{ background: '#020617' }}>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/60 z-20 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={`fixed top-0 left-0 h-full w-64 z-30 flex flex-col transition-transform duration-300
        lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        border-r border-white/5`}
        style={{ background: '#0a1628' }}>

        {/* Logo */}
        <div className="p-6 border-b border-white/5">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center text-lg font-bold bg-gradient-to-br from-teal-500 to-teal-700">
              ✦
            </div>
            <span className="font-display font-bold text-white text-lg">SparkleCleen</span>
          </Link>
        </div>

        {/* User info */}
        <div className="p-4 mx-3 mt-4 rounded-xl glass-light">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${colors.bg} flex items-center justify-center text-white font-bold text-sm`}>
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0">
              <p className="text-white font-medium text-sm truncate">{user?.name}</p>
              <span className={`text-xs px-2 py-0.5 rounded-full border capitalize ${colors.badge}`}>
                {user?.role}
              </span>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map(item => {
            const Icon = item.icon
            const isActive = location.pathname === item.path
            return (
              <Link key={item.path} to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200
                  ${isActive
                    ? 'bg-teal-600/20 text-teal-400 border border-teal-500/20'
                    : 'text-navy-400 hover:text-white hover:bg-white/5'
                  }`}>
                <Icon size={18} />
                {item.label}
                {isActive && <ChevronRight size={14} className="ml-auto" />}
              </Link>
            )
          })}
        </nav>

        {/* Bottom actions */}
        <div className="p-4 border-t border-white/5 space-y-2">
          <Link to="/" className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm text-navy-400 hover:text-white hover:bg-white/5 transition-all">
            <Star size={16} />
            View Website
          </Link>
          <button onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-all">
            <LogOut size={16} />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 lg:ml-64 flex flex-col min-h-screen">
        {/* Top bar */}
        <header className="sticky top-0 z-10 px-6 py-4 flex items-center justify-between border-b border-white/5"
          style={{ background: 'rgba(10,22,40,0.8)', backdropFilter: 'blur(12px)' }}>
          <button className="lg:hidden text-navy-400 hover:text-white" onClick={() => setSidebarOpen(true)}>
            <Menu size={22} />
          </button>
          <div className="hidden lg:flex items-center gap-2 text-sm text-navy-400">
            <span>SparkleCleen Pro</span>
            <ChevronRight size={14} />
            <span className="text-white capitalize">{role} Portal</span>
          </div>
          <div className="flex items-center gap-2">
            <Link to="/book"
              className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium bg-teal-600 hover:bg-teal-500 text-white transition-all">
              + New Booking
            </Link>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
