import { Helmet } from 'react-helmet-async'
import { useAuth } from '../../context/AuthContext'
import { MOCK_BOOKINGS } from '../../utils/mockData'
import { Briefcase, Clock, CheckCircle, DollarSign, Star } from 'lucide-react'

const STATUS_CONFIG = {
  pending:     { label: 'Pending',     cls: 'badge-pending'    },
  confirmed:   { label: 'Confirmed',   cls: 'badge-confirmed'  },
  assigned:    { label: 'Assigned',    cls: 'badge-assigned'   },
  in_progress: { label: 'In Progress', cls: 'badge-in_progress'},
  completed:   { label: 'Completed',   cls: 'badge-completed'  },
  cancelled:   { label: 'Cancelled',   cls: 'badge-cancelled'  },
}

export default function CleanerDashboard() {
  const { user } = useAuth()
  const myJobs = MOCK_BOOKINGS.filter(b => b.assignedCleanerId === user?.id)
  const completed = myJobs.filter(j => j.status === 'completed')
  const pending   = myJobs.filter(j => ['assigned','in_progress','confirmed'].includes(j.status))
  const totalPayout = completed.reduce((s, j) => s + (j.payment?.cleanerPayout || 0), 0)

  return (
    <>
      <Helmet><title>Cleaner Dashboard | SparkleClean Pro</title></Helmet>
      <div className="space-y-8 animate-fade-in">
        {/* Welcome */}
        <div>
          <h1 className="font-display font-bold text-3xl text-white">
            Hey, <span className="text-teal-400">{user?.name?.split(' ')[0]}!</span>
          </h1>
          <p className="text-navy-400 mt-1">Here's your job overview for today.</p>
        </div>

        {/* Stats — NOTE: only shows cleaner payout, never commission */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Total Jobs',       value: myJobs.length,      icon: Briefcase,    color: 'teal'   },
            { label: 'Upcoming',         value: pending.length,     icon: Clock,        color: 'blue'   },
            { label: 'Completed',        value: completed.length,   icon: CheckCircle,  color: 'green'  },
            { label: 'My Earnings',      value: `$${totalPayout}`,  icon: DollarSign,   color: 'amber'  },
          ].map((s, i) => {
            const Icon = s.icon
            const colorMap = { teal:'teal-500', blue:'blue-500', green:'green-500', amber:'amber-500' }
            const c = colorMap[s.color]
            return (
              <div key={i} className="p-6 rounded-2xl glass border border-white/5 flex items-center gap-4">
                <div className={`w-12 h-12 rounded-xl bg-${c}/10 border border-${c}/20 flex items-center justify-center`}
                  style={{ background: `color-mix(in srgb, var(--color-${s.color}-500, #6b7280) 10%, transparent)` }}>
                  <Icon size={20} className={`text-${c}`} style={{ color: s.color==='teal'?'#14b8a6':s.color==='blue'?'#60a5fa':s.color==='green'?'#4ade80':'#fbbf24' }} />
                </div>
                <div>
                  <p className="text-3xl font-display font-bold text-white">{s.value}</p>
                  <p className="text-navy-400 text-sm">{s.label}</p>
                </div>
              </div>
            )
          })}
        </div>

        {/* Rating card */}
        <div className="p-6 rounded-2xl glass border border-amber-500/20 flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
            <Star size={28} className="text-amber-400 fill-amber-400" />
          </div>
          <div>
            <p className="text-3xl font-display font-bold text-white">4.9 <span className="text-amber-400">★</span></p>
            <p className="text-navy-400 text-sm">Your average rating · {completed.length} reviews</p>
          </div>
        </div>

        {/* Upcoming jobs */}
        <div className="p-6 rounded-2xl glass border border-white/5">
          <h2 className="font-display font-semibold text-xl text-white mb-6">Upcoming Jobs</h2>
          {pending.length === 0 ? (
            <div className="text-center py-10">
              <Briefcase size={36} className="text-navy-600 mx-auto mb-3" />
              <p className="text-navy-400">No upcoming jobs assigned yet.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {pending.map(j => {
                const st = STATUS_CONFIG[j.status]
                return (
                  <div key={j.id} className="p-5 rounded-xl border border-white/5 hover:border-teal-500/20 transition-all">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="text-white font-medium">{j.service}</h3>
                          <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${st.cls}`}>{st.label}</span>
                        </div>
                        <p className="text-navy-400 text-sm mt-1">{j.propertyType} · {j.bedrooms}b/{j.bathrooms}ba</p>
                        <p className="text-navy-400 text-sm">{j.preferredDate} at {j.preferredTime}</p>
                        {/* Only show payout to cleaner, never commission/total */}
                        <p className="text-teal-400 text-sm font-semibold mt-1">Your payout: ${j.payment.cleanerPayout}</p>
                      </div>
                      <span className="text-xs font-mono text-navy-500">#{j.id}</span>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </>
  )
}
