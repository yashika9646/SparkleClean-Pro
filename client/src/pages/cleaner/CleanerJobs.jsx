import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { useAuth } from '../../context/AuthContext'
import { MOCK_BOOKINGS } from '../../utils/mockData'
import { MapPin, Clock, CheckCircle, Loader2 } from 'lucide-react'
import toast from 'react-hot-toast'

const STATUS_CONFIG = {
  pending:     { label: 'Pending',     cls: 'badge-pending'    },
  confirmed:   { label: 'Confirmed',   cls: 'badge-confirmed'  },
  assigned:    { label: 'Assigned',    cls: 'badge-assigned'   },
  in_progress: { label: 'In Progress', cls: 'badge-in_progress'},
  completed:   { label: 'Completed',   cls: 'badge-completed'  },
}

const NEXT_STATUS = {
  assigned:    { next: 'in_progress', label: 'Start Job'       },
  in_progress: { next: 'completed',   label: 'Mark Complete'   },
}

export default function CleanerJobs() {
  const { user } = useAuth()
  const [jobs, setJobs] = useState(MOCK_BOOKINGS.filter(b => b.assignedCleanerId === user?.id))
  const [updating, setUpdating] = useState(null)
  const [filter, setFilter] = useState('all')

  const updateStatus = async (jobId, nextStatus) => {
    setUpdating(jobId)
    await new Promise(r => setTimeout(r, 800))
    setJobs(prev => prev.map(j => j.id === jobId ? { ...j, status: nextStatus } : j))
    setUpdating(null)
    toast.success(nextStatus === 'completed' ? '✅ Job marked as completed!' : '🚀 Job started!')
  }

  const filtered = filter === 'all' ? jobs : jobs.filter(j => j.status === filter)

  return (
    <>
      <Helmet><title>My Jobs | SparkleClean Pro</title></Helmet>
      <div className="space-y-6 animate-fade-in">
        <div>
          <h1 className="font-display font-bold text-3xl text-white">My Jobs</h1>
          <p className="text-navy-400 mt-1">All jobs assigned to you</p>
        </div>

        {/* Filter tabs */}
        <div className="flex gap-2 flex-wrap">
          {[
            { key: 'all',         label: `All (${jobs.length})` },
            { key: 'assigned',    label: 'Assigned' },
            { key: 'in_progress', label: 'In Progress' },
            { key: 'completed',   label: 'Completed' },
          ].map(f => (
            <button key={f.key} onClick={() => setFilter(f.key)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all
                ${filter === f.key ? 'bg-teal-600 text-white' : 'glass-light text-navy-300 hover:text-white'}`}>
              {f.label}
            </button>
          ))}
        </div>

        {/* Jobs list */}
        {filtered.length === 0 ? (
          <div className="text-center py-16 glass border border-white/5 rounded-2xl">
            <CheckCircle size={40} className="text-navy-600 mx-auto mb-3" />
            <p className="text-navy-400">No jobs in this category.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map(j => {
              const st = STATUS_CONFIG[j.status]
              const nx = NEXT_STATUS[j.status]
              return (
                <div key={j.id} className="p-6 rounded-2xl glass border border-white/5 hover:border-teal-500/15 transition-all">
                  <div className="flex flex-col lg:flex-row lg:items-start gap-5">
                    {/* Job info */}
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center gap-3 flex-wrap">
                        <h3 className="text-white font-semibold text-lg">{j.service}</h3>
                        <span className={`text-xs font-medium px-3 py-1 rounded-full ${st.cls}`}>{st.label}</span>
                        <span className="text-xs font-mono text-navy-500">#{j.id}</span>
                      </div>
                      <p className="text-navy-400 text-sm">{j.propertyType} · {j.bedrooms} bedrooms · {j.bathrooms} bathrooms</p>
                      <div className="flex items-center gap-1.5 text-navy-400 text-sm">
                        <Clock size={13} className="text-teal-500" />
                        {j.preferredDate} at {j.preferredTime}
                      </div>
                      {/* Show address only for assigned/in-progress jobs */}
                      {['assigned','in_progress'].includes(j.status) && (
                        <div className="flex items-center gap-1.5 text-navy-300 text-sm">
                          <MapPin size={13} className="text-teal-500" />
                          {j.address}
                        </div>
                      )}
                      {j.notes && (
                        <p className="text-navy-400 text-sm bg-white/5 px-3 py-2 rounded-lg border border-white/5">
                          📝 {j.notes}
                        </p>
                      )}
                      {/* Payout — cleaner sees ONLY their payout, never platform commission */}
                      <div className="flex items-center gap-2 pt-1">
                        <span className="text-navy-400 text-sm">Your Payout:</span>
                        <span className="text-teal-400 font-bold text-lg">${j.payment.cleanerPayout}</span>
                      </div>
                    </div>
                    {/* Action button */}
                    {nx && (
                      <div className="shrink-0">
                        <button
                          onClick={() => updateStatus(j.id, nx.next)}
                          disabled={!!updating}
                          className="btn-gradient px-5 py-2.5 rounded-xl font-semibold text-white text-sm flex items-center gap-2 disabled:opacity-60">
                          {updating === j.id
                            ? <><Loader2 size={14} className="animate-spin" /> Updating…</>
                            : <><CheckCircle size={14} /> {nx.label}</>
                          }
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </>
  )
}
