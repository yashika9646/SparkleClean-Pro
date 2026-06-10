import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { STATS, MONTHLY_REVENUE, MOCK_BOOKINGS, MOCK_CLEANERS } from '../../utils/mockData'
import { CalendarDays, DollarSign, Users, UserCheck, TrendingUp, ArrowRight, Clock } from 'lucide-react'

const STATUS_CONFIG = {
  pending:     { label: 'Pending',     cls: 'badge-pending'    },
  confirmed:   { label: 'Confirmed',   cls: 'badge-confirmed'  },
  assigned:    { label: 'Assigned',    cls: 'badge-assigned'   },
  in_progress: { label: 'In Progress', cls: 'badge-in_progress'},
  completed:   { label: 'Completed',   cls: 'badge-completed'  },
  cancelled:   { label: 'Cancelled',   cls: 'badge-cancelled'  },
}

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) {
    return (
      <div className="glass border border-white/10 p-3 rounded-xl text-sm">
        <p className="text-white font-semibold mb-1">{label}</p>
        {payload.map((p, i) => (
          <p key={i} style={{ color: p.color }}>{p.name}: ${p.value.toLocaleString()}</p>
        ))}
      </div>
    )
  }
  return null
}

export default function AdminDashboard() {
  const recentBookings = MOCK_BOOKINGS.slice(0, 5)

  return (
    <>
      <Helmet><title>Admin Dashboard | SparkleClean Pro</title></Helmet>
      <div className="space-y-8 animate-fade-in">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-display font-bold text-3xl text-white">Admin Overview</h1>
            <p className="text-navy-400 mt-1">SparkleClean Pro · Toronto, ON</p>
          </div>
          <Link to="/book" className="btn-gradient px-5 py-2.5 rounded-xl font-semibold text-white text-sm flex items-center gap-2 w-fit">
            + New Booking
          </Link>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Total Bookings',    value: STATS.totalBookings,   icon: CalendarDays, color: '#0d9488', bg: 'rgba(13,148,136,0.1)',  border: 'rgba(13,148,136,0.2)',  sub: `+${STATS.monthlyGrowth}% this month` },
            { label: 'Total Revenue',     value: `$${STATS.totalRevenue.toLocaleString()}`, icon: DollarSign, color: '#4ade80', bg: 'rgba(74,222,128,0.1)',  border: 'rgba(74,222,128,0.2)', sub: 'All time' },
            { label: 'Commission Earned', value: `$${STATS.totalCommission.toLocaleString()}`, icon: TrendingUp, color: '#f59e0b', bg: 'rgba(245,158,11,0.1)', border: 'rgba(245,158,11,0.2)', sub: 'Platform profit' },
            { label: 'Active Cleaners',   value: STATS.activeCleaners, icon: UserCheck,  color: '#a78bfa', bg: 'rgba(167,139,250,0.1)', border: 'rgba(167,139,250,0.2)', sub: 'On platform' },
          ].map((k, i) => {
            const Icon = k.icon
            return (
              <div key={i} className="p-6 rounded-2xl border flex flex-col gap-3"
                style={{ background: k.bg, borderColor: k.border }}>
                <div className="flex items-center justify-between">
                  <p className="text-navy-400 text-sm font-medium">{k.label}</p>
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: k.bg, border: `1px solid ${k.border}` }}>
                    <Icon size={18} style={{ color: k.color }} />
                  </div>
                </div>
                <p className="font-display font-black text-3xl text-white">{k.value}</p>
                <p className="text-xs text-navy-500">{k.sub}</p>
              </div>
            )
          })}
        </div>

        {/* Secondary stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: 'Pending',     value: STATS.pendingBookings,   cls: 'badge-pending'   },
            { label: 'Completed',   value: STATS.completedBookings, cls: 'badge-completed' },
            { label: 'Customers',   value: STATS.totalCustomers,    cls: ''                },
            { label: 'Monthly Growth', value: `+${STATS.monthlyGrowth}%`, cls: 'badge-confirmed' },
          ].map((s, i) => (
            <div key={i} className="p-4 rounded-xl glass border border-white/5 text-center">
              <p className="font-display font-bold text-2xl text-white">{s.value}</p>
              <p className="text-navy-400 text-sm mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Revenue Chart */}
        <div className="p-6 rounded-2xl glass border border-white/5">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display font-semibold text-xl text-white">Revenue vs Commission</h2>
            <span className="text-xs text-navy-400 px-3 py-1.5 rounded-lg glass-light">Last 6 months</span>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={MONTHLY_REVENUE} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="month" stroke="#64748b" tick={{ fill: '#64748b', fontSize: 12 }} />
              <YAxis stroke="#64748b" tick={{ fill: '#64748b', fontSize: 12 }} tickFormatter={v => `$${v}`} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ color: '#94a3b8', fontSize: 12, paddingTop: 16 }} />
              <Line type="monotone" dataKey="revenue"    name="Revenue"    stroke="#0d9488" strokeWidth={2.5} dot={{ fill: '#0d9488', r: 4 }} activeDot={{ r: 6 }} />
              <Line type="monotone" dataKey="commission" name="Commission" stroke="#f59e0b" strokeWidth={2.5} dot={{ fill: '#f59e0b', r: 4 }} activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Recent Bookings */}
        <div className="p-6 rounded-2xl glass border border-white/5">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display font-semibold text-xl text-white">Recent Bookings</h2>
            <Link to="/admin/bookings" className="text-teal-400 text-sm hover:underline flex items-center gap-1">
              View all <ArrowRight size={14} />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/5">
                  {['Booking ID','Customer','Service','Date','Status','Cleaner'].map(h => (
                    <th key={h} className="text-left pb-3 text-navy-400 font-medium pr-4">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {recentBookings.map(b => {
                  const st = STATUS_CONFIG[b.status]
                  return (
                    <tr key={b.id} className="hover:bg-white/2 transition-colors">
                      <td className="py-4 pr-4 font-mono text-xs text-navy-400">#{b.id}</td>
                      <td className="py-4 pr-4 text-white font-medium">{b.customerName}</td>
                      <td className="py-4 pr-4 text-navy-300">{b.service}</td>
                      <td className="py-4 pr-4 text-navy-400">
                        <div className="flex items-center gap-1"><Clock size={12} />{b.preferredDate}</div>
                      </td>
                      <td className="py-4 pr-4">
                        <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${st.cls}`}>{st.label}</span>
                      </td>
                      <td className="py-4 text-navy-400">{b.assignedCleaner || <span className="text-red-400 text-xs">Unassigned</span>}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Active Cleaners */}
        <div className="p-6 rounded-2xl glass border border-white/5">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display font-semibold text-xl text-white">Active Cleaners</h2>
            <Link to="/admin/cleaners" className="text-teal-400 text-sm hover:underline flex items-center gap-1">
              Manage <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {MOCK_CLEANERS.map(c => (
              <div key={c.id} className="p-4 rounded-xl border border-white/5 hover:border-teal-500/20 transition-all flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center text-white font-bold text-sm shrink-0">
                  {c.name.charAt(0)}
                </div>
                <div className="min-w-0">
                  <p className="text-white font-medium text-sm truncate">{c.name}</p>
                  <p className="text-navy-400 text-xs">⭐ {c.rating} · {c.completedJobs} jobs</p>
                </div>
                <span className="ml-auto w-2 h-2 rounded-full bg-green-400 shrink-0" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
