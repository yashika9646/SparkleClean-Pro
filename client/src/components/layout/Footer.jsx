import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin } from 'lucide-react'

const FOOTER_LINKS = {
  Services: [
    { label: 'Residential Cleaning', path: '/services' },
    { label: 'Deep Cleaning',        path: '/services' },
    { label: 'Move-In / Move-Out',   path: '/services' },
    { label: 'Airbnb Cleaning',      path: '/services' },
    { label: 'Office Cleaning',      path: '/services' },
    { label: 'Commercial Cleaning',  path: '/services' },
  ],
  Company: [
    { label: 'About Us',    path: '/about'   },
    { label: 'Contact',     path: '/contact' },
    { label: 'Book Now',    path: '/book'    },
    { label: 'Sign In',     path: '/login'   },
  ],
}

export default function Footer() {
  return (
    <footer className="border-t border-white/5" style={{ background: '#0B1120' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2.5 mb-5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-teal-500 to-teal-700 flex items-center justify-center text-white font-bold text-lg">
                ✦
              </div>
              <span className="font-display font-bold text-white text-xl">
                SparkleCleen <span className="text-teal-400">Pro</span>
              </span>
            </Link>
            <p className="text-navy-400 text-sm leading-relaxed mb-6">
              Toronto's most trusted professional cleaning service. Serving residential and commercial clients across the GTA.
            </p>
          </div>

          {/* Links */}
          {Object.entries(FOOTER_LINKS).map(([section, links]) => (
            <div key={section}>
              <h4 className="font-semibold text-white mb-4">{section}</h4>
              <ul className="space-y-3">
                {links.map(l => (
                  <li key={l.label}>
                    <Link to={l.path} className="text-sm text-navy-400 hover:text-teal-400 transition-colors">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-navy-400">
                <Phone size={15} className="text-teal-500 mt-0.5 shrink-0" />
                <a href="tel:+16477087173" className="hover:text-teal-400 transition-colors">+1 (647) 708-7173</a>
              </li>
              <li className="flex items-start gap-3 text-sm text-navy-400">
                <Mail size={15} className="text-teal-500 mt-0.5 shrink-0" />
                <a href="mailto:info@sparklecleanpro.ca" className="hover:text-teal-400 transition-colors">info@sparklecleanpro.ca</a>
              </li>
              <li className="flex items-start gap-3 text-sm text-navy-400">
                <MapPin size={15} className="text-teal-500 mt-0.5 shrink-0" />
                <span>Toronto, Ontario, Canada</span>
              </li>
            </ul>
            <div className="mt-6 p-4 rounded-xl glass-light">
              <p className="text-xs text-navy-400 font-medium mb-1">Business Hours</p>
              <p className="text-sm text-white">Mon – Sun: 7:00 AM – 7:00 PM</p>
              <p className="text-sm text-navy-400">(Open all 7 days)</p>
            </div>
          </div>
        </div>

        <div className="section-divider my-10" />

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-navy-500">© 2025 SparkleCleen Pro. All rights reserved.</p>
          <div className="flex gap-6 text-sm text-navy-500">
            <a href="#" className="hover:text-teal-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-teal-400 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
