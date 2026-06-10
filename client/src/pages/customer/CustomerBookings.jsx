import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { MOCK_BOOKINGS } from '../../utils/mockData'
import { CalendarDays, Clock, MapPin, ArrowRight } from 'lucide-react'

const STATUS_CONFIG = {
  pending:     { label: 'Pending',     cls: 'badge-pending'    },
  confirmed:   { label: 'Confirmed',   cls: 'badge-confirmed'  },
  assigned:    { label: 'Assigned',    cls: 'badge-assigned'   },
  in_progress: { label: 'In Progress', cls: 'badge-in_progress'},
  completed:   { label: 'Completed',   cls: 'badge-completed'  },
  cancelled:   { label: 'Cancelled',   cls: 'badge-cancelled'  },
}

export default function CustomerBookings() {
  const { user } = useAuth()
  const myBookings = MOCK_BOOKINGS.filter(b => b.customerId === user?.id)

  return (
    <>
      <Helmet><title>My Bookings | SparkleClean Pro</title></Helmet>
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display font-bold text-3xl text-white">My Bookings</h1>
            <p className="text-navy-400 mt-1">Track all your cleaning appointments</p>
          </div>
          <Link to="/book" className="btn-gradient px-5 py-2.5 rounded-xl font-semibold text-white text-sm">
            + New Booking
          </Link>
        </div>

        {myBookings.length === 0 ? (
          <div className="text-center py-20 glass border border-white/5 rounded-2xl">
            <CalendarDays size={48} className="text-navy-600 mx-auto mb-4" />
            <h2 className="text-white font-semibold text-xl mb-2">No bookings yet</h2>
            <p className="text-navy-400 mb-6">Book your first professional cleaning today.</p>
            <Link to="/book" className="btn-gradient inline-block px-6 py-3 rounded-xl font-semibold text-white">
              Book a Cleaning
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {myBookings.map(b => {
              const st = STATUS_CONFIG[b.status]
              return (
                <div key={b.id} className="p-6 rounded-2xl glass border border-white/5 hover:border-teal-500/15 transition-all">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center shrink-0 text-2xl">
                        🧹
                      </div>
                      <div>
                        <div className="flex items-center gap-3 flex-wrap">
                          <h3 className="text-white font-semibold text-lg">{b.service}</h3>
                          <span className={`text-xs font-medium px-3 py-1 rounded-full ${st.cls}`}>{st.label}</span>
                        </div>
                        <p className="text-navy-400 text-sm mt-1">{b.propertyType} · {b.bedrooms} bed · {b.bathrooms} bath</p>
                        <div className="flex flex-col gap-1 mt-2">
                          <div className="flex items-center gap-1.5 text-navy-400 text-sm">
                            <Clock size={13} className="text-teal-500" />
                            {b.preferredDate} at {b.preferredTime}
                          </div>
                          <div className="flex items-center gap-1.5 text-navy-400 text-sm">
                            <MapPin size={13} className="text-teal-500" />
                            {b.address}
                          </div>
                        </div>
                        {b.assignedCleaner && (
                          <div className="mt-2 flex items-center gap-2">
                            <div className="w-6 h-6 rounded-full bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-xs text-blue-400 font-bold">
                              {b.assignedCleaner.charAt(0)}
                            </div>
                            <span className="text-navy-400 text-sm">Cleaner: <span className="text-navy-200">{b.assignedCleaner}</span></span>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="text-xs text-navy-500 font-mono">#{b.id}</span>
                      <p className="text-navy-500 text-xs mt-1">Booked {b.createdAt}</p>
                    </div>
                  </div>
                  {b.notes && (
                    <div className="mt-4 pt-4 border-t border-white/5">
                      <p className="text-navy-400 text-sm"><span className="text-navy-300 font-medium">Notes:</span> {b.notes}</p>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </div>
    </>
  )
}
