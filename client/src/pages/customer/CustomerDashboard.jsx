import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { useAuth } from '../../context/AuthContext'
import { MOCK_BOOKINGS } from '../../utils/mockData'
import { CalendarDays, Clock, MapPin, ArrowRight, CheckCircle } from 'lucide-react'

const STATUS_CONFIG = {
  pending:     { label: 'Pending',     cls: 'badge-pending'    },
  confirmed:   { label: 'Confirmed',   cls: 'badge-confirmed'  },
  assigned:    { label: 'Assigned',    cls: 'badge-assigned'   },
  in_progress: { label: 'In Progress', cls: 'badge-in_progress'},
  completed:   { label: 'Completed',   cls: 'badge-completed'  },
  cancelled:   { label: 'Cancelled',   cls: 'badge-cancelled'  },
}

export default function CustomerDashboard() {
  const { user } = useAuth()
  const myBookings = MOCK_BOOKINGS.filter(b => b.customerId === user?.id).slice(0, 3)
  const stats = {
    total:     MOCK_BOOKINGS.filter(b => b.customerId === user?.id).length,
    upcoming:  MOCK_BOOKINGS.filter(b => b.customerId === user?.id && ['pending','confirmed','assigned'].includes(b.status)).length,
    completed: MOCK_BOOKINGS.filter(b => b.customerId === user?.id && b.status === 'completed').length,
  }

  return (
    <>
      <Helmet><title>My Dashboard | SparkleClean Pro</title></Helmet>
      <div className="space-y-8 animate-fade-in">
        {/* Welcome */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-display font-bold text-3xl text-white">
              Welcome back, <span className="text-teal-400">{user?.name?.split(' ')[0]}!</span>
            </h1>
            <p className="text-navy-400 mt-1">Here's an overview of your cleaning bookings.</p>
          </div>
          <Link to="/book" className="btn-gradient px-5 py-2.5 rounded-xl font-semibold text-white text-sm flex items-center gap-2 w-fit">
            + Book a Cleaning
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { label: 'Total Bookings', value: stats.total,     icon: CalendarDays, color: 'teal'   },
            { label: 'Upcoming',       value: stats.upcoming,  icon: Clock,        color: 'blue'   },
            { label: 'Completed',      value: stats.completed, icon: CheckCircle,  color: 'green'  },
          ].map((s, i) => {
            const Icon = s.icon
            return (
              <div key={i} className="p-6 rounded-2xl glass border border-white/5 flex items-center gap-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  s.color==='teal'  ? 'bg-teal-500/10 border border-teal-500/20' :
                  s.color==='blue'  ? 'bg-blue-500/10 border border-blue-500/20' :
                                      'bg-green-500/10 border border-green-500/20'
                }`}>
                  <Icon size={20} className={s.color==='teal'?'text-teal-400':s.color==='blue'?'text-blue-400':'text-green-400'} />
                </div>
                <div>
                  <p className="text-3xl font-display font-bold text-white">{s.value}</p>
                  <p className="text-navy-400 text-sm">{s.label}</p>
                </div>
              </div>
            )
          })}
        </div>

        {/* Recent bookings */}
        <div className="p-6 rounded-2xl glass border border-white/5">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display font-semibold text-xl text-white">Recent Bookings</h2>
            <Link to="/customer/bookings" className="text-teal-400 text-sm hover:underline flex items-center gap-1">
              View all <ArrowRight size={14} />
            </Link>
          </div>
          {myBookings.length === 0 ? (
            <div className="text-center py-12">
              <CalendarDays size={40} className="text-navy-600 mx-auto mb-3" />
              <p className="text-navy-400">No bookings yet.</p>
              <Link to="/book" className="mt-4 inline-block btn-gradient px-6 py-2.5 rounded-xl text-sm font-semibold text-white">
                Book Your First Clean
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {myBookings.map(b => {
                const st = STATUS_CONFIG[b.status]
                return (
                  <div key={b.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl border border-white/5 hover:border-teal-500/10 transition-all">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center shrink-0">
                        <CalendarDays size={18} className="text-teal-400" />
                      </div>
                      <div>
                        <p className="text-white font-medium">{b.service}</p>
                        <div className="flex items-center gap-1 text-navy-400 text-xs mt-0.5">
                          <Clock size={12} />
                          {b.preferredDate} at {b.preferredTime}
                        </div>
                        <div className="flex items-center gap-1 text-navy-500 text-xs mt-0.5">
                          <MapPin size={12} />
                          {b.address}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-medium px-3 py-1 rounded-full border font-mono">#{b.id}</span>
                      <span className={`text-xs font-medium px-3 py-1 rounded-full ${st.cls}`}>{st.label}</span>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {/* Quick actions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link to="/book" className="p-6 rounded-2xl border border-teal-500/20 hover:border-teal-500/40 transition-all group"
            style={{ background: 'rgba(13,148,136,0.05)' }}>
            <div className="text-3xl mb-3">🧹</div>
            <h3 className="text-white font-semibold mb-1">Book a Cleaning</h3>
            <p className="text-navy-400 text-sm">Schedule your next professional clean in under 2 minutes.</p>
          </Link>
          <Link to="/contact" className="p-6 rounded-2xl glass border border-white/5 hover:border-teal-500/20 transition-all group">
            <div className="text-3xl mb-3">💬</div>
            <h3 className="text-white font-semibold mb-1">Contact Support</h3>
            <p className="text-navy-400 text-sm">Have a question? Our team responds within 24 hours.</p>
          </Link>
        </div>
      </div>
    </>
  )
}
