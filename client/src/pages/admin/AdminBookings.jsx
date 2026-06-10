import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { MOCK_BOOKINGS, MOCK_CLEANERS } from '../../utils/mockData'
import { Search, Filter, Clock, MapPin, Loader2 } from 'lucide-react'
import toast from 'react-hot-toast'

const STATUS_CONFIG = {
  pending:     { label: 'Pending',     cls: 'badge-pending'    },
  confirmed:   { label: 'Confirmed',   cls: 'badge-confirmed'  },
  assigned:    { label: 'Assigned',    cls: 'badge-assigned'   },
  in_progress: { label: 'In Progress', cls: 'badge-in_progress'},
  completed:   { label: 'Completed',   cls: 'badge-completed'  },
  cancelled:   { label: 'Cancelled',   cls: 'badge-cancelled'  },
}

const ALL_STATUSES = ['pending','confirmed','assigned','in_progress','completed','cancelled']

export default function AdminBookings() {
  const [bookings,  setBookings]  = useState(MOCK_BOOKINGS)
  const [search,    setSearch]    = useState('')
  const [filter,    setFilter]    = useState('all')
  const [updating,  setUpdating]  = useState(null)
  const [expanded,  setExpanded]  = useState(null)

  const filtered = bookings.filter(b => {
    const matchSearch = !search || b.customerName.toLowerCase().includes(search.toLowerCase()) || b.service.toLowerCase().includes(search.toLowerCase()) || b.id.includes(search)
    const matchFilter = filter === 'all' || b.status === filter
    return matchSearch && matchFilter
  })

  const updateStatus = async (id, status) => {
    setUpdating(id + '_status')
    await new Promise(r => setTimeout(r, 600))
    setBookings(prev => prev.map(b => b.id === id ? { ...b, status } : b))
    setUpdating(null)
    toast.success('Status updated!')
  }

  const assignCleaner = async (id, cleanerId) => {
    setUpdating(id + '_cleaner')
    await new Promise(r => setTimeout(r, 600))
    const cleaner = MOCK_CLEANERS.find(c => c.id === cleanerId)
    setBookings(prev => prev.map(b => b.id === id
      ? { ...b, assignedCleaner: cleaner?.name, assignedCleanerId: cleanerId, status: cleanerId ? 'assigned' : 'confirmed' }
      : b))
    setUpdating(null)
    toast.success(cleanerId ? `Assigned to ${cleaner?.name}!` : 'Cleaner removed')
  }

  return (
    <>
      <Helmet><title>Manage Bookings | Admin | SparkleClean Pro</title></Helmet>
      <div className="space-y-6 animate-fade-in">
        <div>
          <h1 className="font-display font-bold text-3xl text-white">Booking Management</h1>
          <p className="text-navy-400 mt-1">{bookings.length} total bookings</p>
        </div>

        {/* Search & filter */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-navy-400" />
            <input
              className="input-dark pl-11 pr-4 py-3 rounded-xl w-full"
              placeholder="Search by name, service, or booking ID…"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            <button onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${filter==='all' ? 'bg-teal-600 text-white' : 'glass-light text-navy-300 hover:text-white'}`}>
              All
            </button>
            {ALL_STATUSES.map(s => (
              <button key={s} onClick={() => setFilter(s)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all capitalize ${filter===s ? 'bg-teal-600 text-white' : 'glass-light text-navy-300 hover:text-white'}`}>
                {STATUS_CONFIG[s].label}
              </button>
            ))}
          </div>
        </div>

        {/* Bookings table */}
        <div className="rounded-2xl glass border border-white/5 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/5 bg-white/2">
                  {['#','Customer','Service','Date','Status','Assign Cleaner','Actions'].map(h => (
                    <th key={h} className="text-left px-4 py-4 text-navy-400 font-medium whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filtered.map(b => {
                  const st = STATUS_CONFIG[b.status]
                  return (
                    <>
                      <tr key={b.id}
                        className="hover:bg-white/2 transition-colors cursor-pointer"
                        onClick={() => setExpanded(expanded === b.id ? null : b.id)}>
                        <td className="px-4 py-4 font-mono text-xs text-navy-500">#{b.id}</td>
                        <td className="px-4 py-4">
                          <p className="text-white font-medium">{b.customerName}</p>
                          <p className="text-navy-500 text-xs">{b.customerEmail}</p>
                        </td>
                        <td className="px-4 py-4 text-navy-300 whitespace-nowrap">{b.service}</td>
                        <td className="px-4 py-4 text-navy-400 whitespace-nowrap">
                          <div className="flex items-center gap-1"><Clock size={12} />{b.preferredDate}</div>
                          <div className="text-xs text-navy-500">{b.preferredTime}</div>
                        </td>
                        <td className="px-4 py-4">
                          <span className={`text-xs font-medium px-2.5 py-1 rounded-full whitespace-nowrap ${st.cls}`}>{st.label}</span>
                        </td>
                        <td className="px-4 py-4" onClick={e => e.stopPropagation()}>
                          <div className="flex items-center gap-2">
                            <select
                              value={b.assignedCleanerId || ''}
                              onChange={e => assignCleaner(b.id, e.target.value)}
                              className="input-dark text-xs px-3 py-2 rounded-lg min-w-[130px] appearance-none">
                              <option value="">Unassigned</option>
                              {MOCK_CLEANERS.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                            </select>
                            {updating === b.id + '_cleaner' && <Loader2 size={14} className="animate-spin text-teal-400" />}
                          </div>
                        </td>
                        <td className="px-4 py-4" onClick={e => e.stopPropagation()}>
                          <div className="flex items-center gap-2">
                            <select
                              value={b.status}
                              onChange={e => updateStatus(b.id, e.target.value)}
                              className="input-dark text-xs px-3 py-2 rounded-lg appearance-none">
                              {ALL_STATUSES.map(s => <option key={s} value={s}>{STATUS_CONFIG[s].label}</option>)}
                            </select>
                            {updating === b.id + '_status' && <Loader2 size={14} className="animate-spin text-teal-400" />}
                          </div>
                        </td>
                      </tr>
                      {/* Expanded row */}
                      {expanded === b.id && (
                        <tr key={b.id + '_exp'} className="bg-white/2">
                          <td colSpan={7} className="px-4 py-4">
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                              <div>
                                <p className="text-navy-500 text-xs font-medium mb-1">ADDRESS</p>
                                <p className="text-navy-200">{b.address}</p>
                              </div>
                              <div>
                                <p className="text-navy-500 text-xs font-medium mb-1">PROPERTY</p>
                                <p className="text-navy-200">{b.propertyType} · {b.bedrooms} bed · {b.bathrooms} bath</p>
                              </div>
                              {b.notes && (
                                <div>
                                  <p className="text-navy-500 text-xs font-medium mb-1">NOTES</p>
                                  <p className="text-navy-200">{b.notes}</p>
                                </div>
                              )}
                            </div>
                          </td>
                        </tr>
                      )}
                    </>
                  )
                })}
              </tbody>
            </table>
          </div>
          {filtered.length === 0 && (
            <div className="text-center py-16">
              <p className="text-navy-400">No bookings match your search.</p>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
