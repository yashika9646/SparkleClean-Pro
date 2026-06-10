import { Helmet } from 'react-helmet-async'
import { MOCK_BOOKINGS } from '../../utils/mockData'
import { Users, Mail, Phone, CalendarDays, Clock } from 'lucide-react'

// Build customer list from bookings (demo mode)
const buildCustomers = () => {
  const map = {}
  MOCK_BOOKINGS.forEach(b => {
    if (!map[b.customerId]) {
      map[b.customerId] = {
        id: b.customerId,
        name: b.customerName,
        email: b.customerEmail,
        bookings: [],
        totalSpent: 0,
      }
    }
    map[b.customerId].bookings.push(b)
    map[b.customerId].totalSpent += b.payment.customerPayment
  })
  return Object.values(map)
}

const STATUS_CONFIG = {
  pending:     { label: 'Pending',     cls: 'badge-pending'    },
  confirmed:   { label: 'Confirmed',   cls: 'badge-confirmed'  },
  assigned:    { label: 'Assigned',    cls: 'badge-assigned'   },
  in_progress: { label: 'In Progress', cls: 'badge-in_progress'},
  completed:   { label: 'Completed',   cls: 'badge-completed'  },
  cancelled:   { label: 'Cancelled',   cls: 'badge-cancelled'  },
}

export default function AdminCustomers() {
  const customers = buildCustomers()

  return (
    <>
      <Helmet><title>Manage Customers | Admin | SparkleClean Pro</title></Helmet>
      <div className="space-y-6 animate-fade-in">
        <div>
          <h1 className="font-display font-bold text-3xl text-white">Customer Management</h1>
          <p className="text-navy-400 mt-1">{customers.length} customers on the platform</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { label: 'Total Customers', value: customers.length },
            { label: 'Total Bookings',  value: MOCK_BOOKINGS.length },
            { label: 'Avg. Bookings',   value: (MOCK_BOOKINGS.length / customers.length).toFixed(1) },
          ].map((s, i) => (
            <div key={i} className="p-5 rounded-2xl glass border border-white/5 text-center">
              <p className="font-display font-bold text-3xl text-white">{s.value}</p>
              <p className="text-navy-400 text-sm mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Customer cards */}
        <div className="space-y-4">
          {customers.map(c => (
            <div key={c.id} className="p-6 rounded-2xl glass border border-white/5 hover:border-teal-500/15 transition-all">
              <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                {/* Avatar & info */}
                <div className="flex items-center gap-4 flex-1">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-teal-600 to-teal-800 flex items-center justify-center text-white font-bold text-xl shrink-0">
                    {c.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-white font-semibold text-lg">{c.name}</h3>
                    <div className="flex flex-col sm:flex-row gap-3 mt-1">
                      <div className="flex items-center gap-1.5 text-navy-400 text-sm">
                        <Mail size={13} className="text-teal-500" />
                        {c.email}
                      </div>
                    </div>
                  </div>
                </div>
                {/* Stats */}
                <div className="flex items-center gap-6 shrink-0">
                  <div className="text-center">
                    <p className="font-display font-bold text-2xl text-white">{c.bookings.length}</p>
                    <p className="text-navy-500 text-xs">Bookings</p>
                  </div>
                  <div className="text-center">
                    <p className="font-display font-bold text-2xl text-green-400">${c.totalSpent}</p>
                    <p className="text-navy-500 text-xs">Total Spent</p>
                  </div>
                </div>
              </div>

              {/* Booking history */}
              <div className="mt-5 pt-4 border-t border-white/5">
                <p className="text-navy-400 text-xs font-medium mb-3 uppercase tracking-wider">Booking History</p>
                <div className="space-y-2">
                  {c.bookings.map(b => {
                    const st = STATUS_CONFIG[b.status]
                    return (
                      <div key={b.id} className="flex items-center justify-between gap-3 p-3 rounded-xl bg-white/3 border border-white/5">
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-xs text-navy-500">#{b.id}</span>
                          <span className="text-white text-sm font-medium">{b.service}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="flex items-center gap-1 text-navy-400 text-xs">
                            <Clock size={11} /> {b.preferredDate}
                          </div>
                          <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${st.cls}`}>{st.label}</span>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
