import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { Menu, X, Phone } from 'lucide-react'

const NAV_LINKS = [
  { label: 'Services', path: '/services' },
  { label: 'Get a Quote',  path: '/pricing'  },
  { label: 'About',    path: '/about'    },
  { label: 'Contact',  path: '/contact'  },
]

export default function Navbar() {
  const [open,      setOpen]      = useState(false)
  const [scrolled,  setScrolled]  = useState(false)
  const { user, logout } = useAuth()
  const location  = useLocation()
  const navigate  = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setOpen(false) }, [location])

  const dashboardPath = user ? `/${user.role}` : '/login'

  return (
    <header className={`w-full transition-all duration-300 flex items-center
      ${scrolled ? 'border-b border-[#1E2D40] bg-navy-950/95 backdrop-blur-xl' : 'bg-transparent'}`}
      style={{ height: '72px', padding: '0 48px' }}>
      <div className="w-full flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-teal-500 to-teal-700 flex items-center justify-center text-white font-bold text-lg shadow-lg group-hover:scale-105 transition-transform">
            ✦
          </div>
          <span className="font-display font-bold text-white text-xl hidden sm:block">
            SparkleCleen <span className="text-teal-400">Pro</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map(l => (
            <Link key={l.path} to={l.path}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200
                ${location.pathname === l.path
                  ? 'text-teal-400 bg-teal-500/10'
                  : 'text-navy-300 hover:text-white hover:bg-white/5'
                }`}>
              {l.label}
            </Link>
          ))}
        </nav>

        {/* Desktop actions */}
        <div className="hidden lg:flex items-center gap-3">
          <a href="tel:+16477087173" className="flex items-center gap-1.5 text-sm text-navy-400 hover:text-teal-400 transition-colors">
            <Phone size={14} />
            +1 (647) 708-7173
          </a>
          {user ? (
            <div className="flex items-center gap-2">
              <Link to={dashboardPath}
                className="px-4 py-2 rounded-xl text-sm font-medium text-navy-200 hover:text-white hover:bg-white/5 transition-all">
                Dashboard
              </Link>
              <button onClick={() => { logout(); navigate('/') }}
                className="px-4 py-2 rounded-xl text-sm font-medium text-red-400 hover:bg-red-500/10 transition-all">
                Sign Out
              </button>
            </div>
          ) : (
            <Link to="/login"
              className="px-4 py-2 rounded-xl text-sm font-medium text-navy-200 hover:text-white hover:bg-white/5 transition-all">
              Sign In
            </Link>
          )}
          <Link to="/book"
            className="btn-gradient px-5 py-2.5 rounded-xl text-sm font-semibold text-white shadow-lg">
            Book Now
          </Link>
        </div>

        {/* Mobile menu button */}
        <button className="lg:hidden text-white p-2" onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden mt-2 mx-4 rounded-2xl p-4 space-y-1 border border-white/10 animate-slide-down"
          style={{ background: 'rgba(10,22,40,0.97)', backdropFilter: 'blur(20px)' }}>
          {NAV_LINKS.map(l => (
            <Link key={l.path} to={l.path}
              className="block px-4 py-3 rounded-xl text-sm font-medium text-navy-300 hover:text-white hover:bg-white/5 transition-all">
              {l.label}
            </Link>
          ))}
          <div className="pt-3 mt-3 border-t border-white/10 space-y-2">
            {user ? (
              <>
                <Link to={dashboardPath} className="block px-4 py-3 rounded-xl text-sm font-medium text-teal-400 hover:bg-teal-500/10 transition-all">
                  My Dashboard
                </Link>
                <button onClick={() => { logout(); navigate('/') }}
                  className="w-full text-left px-4 py-3 rounded-xl text-sm font-medium text-red-400 hover:bg-red-500/10 transition-all">
                  Sign Out
                </button>
              </>
            ) : (
              <Link to="/login" className="block px-4 py-3 rounded-xl text-sm font-medium text-navy-300 hover:text-white hover:bg-white/5 transition-all">
                Sign In
              </Link>
            )}
            <Link to="/book"
              className="block btn-gradient px-4 py-3 rounded-xl text-sm font-semibold text-white text-center shadow-lg">
              Book Now →
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
