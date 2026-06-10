import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { MOCK_CLEANERS } from '../../utils/mockData'
import { UserCheck, Star, Briefcase, MapPin, Phone, Mail, Plus, Trash2, X, Loader2 } from 'lucide-react'
import toast from 'react-hot-toast'

export default function AdminCleaners() {
  const [cleaners, setCleaners] = useState(MOCK_CLEANERS)
  const [showModal, setShowModal] = useState(false)
  const [form, setForm] = useState({ name:'', email:'', phone:'', serviceAreas:'', availability:'' })
  const [saving, setSaving] = useState(false)

  const addCleaner = async () => {
    if (!form.name || !form.email) return toast.error('Name and email are required')
    setSaving(true)
    await new Promise(r => setTimeout(r, 800))
    const newCleaner = { id: Date.now().toString(), ...form, serviceAreas: form.serviceAreas.split(',').map(s=>s.trim()), rating: 5.0, completedJobs: 0, joinDate: new Date().toISOString().split('T')[0], status: 'active' }
    setCleaners(prev => [...prev, newCleaner])
    setShowModal(false)
    setForm({ name:'', email:'', phone:'', serviceAreas:'', availability:'' })
    setSaving(false)
    toast.success(`${form.name} added as a cleaner!`)
  }

  const removeCleaner = (id, name) => {
    if (!window.confirm(`Remove ${name} from the platform?`)) return
    setCleaners(prev => prev.filter(c => c.id !== id))
    toast.success(`${name} removed.`)
  }

  return (
    <>
      <Helmet><title>Manage Cleaners | Admin | SparkleClean Pro</title></Helmet>
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display font-bold text-3xl text-white">Cleaner Management</h1>
            <p className="text-navy-400 mt-1">{cleaners.length} cleaners on the platform</p>
          </div>
          <button onClick={() => setShowModal(true)}
            className="btn-gradient px-5 py-2.5 rounded-xl font-semibold text-white text-sm flex items-center gap-2">
            <Plus size={16} /> Add Cleaner
          </button>
        </div>

        {/* Stats bar */}
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: 'Active Cleaners', value: cleaners.filter(c=>c.status==='active').length, color: 'teal'  },
            { label: 'Avg. Rating',     value: (cleaners.reduce((s,c)=>s+c.rating,0)/cleaners.length).toFixed(1), color: 'amber' },
            { label: 'Total Jobs Done', value: cleaners.reduce((s,c)=>s+c.completedJobs,0), color: 'blue'  },
          ].map((s,i) => (
            <div key={i} className="p-5 rounded-2xl glass border border-white/5 text-center">
              <p className="font-display font-bold text-3xl text-white">{s.value}</p>
              <p className="text-navy-400 text-sm mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Cleaners grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {cleaners.map(c => (
            <div key={c.id} className="p-6 rounded-2xl glass border border-white/5 hover:border-teal-500/20 transition-all flex flex-col gap-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center text-white font-bold text-xl">
                    {c.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-white font-semibold">{c.name}</h3>
                    <div className="flex items-center gap-1 text-amber-400 text-sm">
                      ⭐ {c.rating} <span className="text-navy-500">({c.completedJobs} jobs)</span>
                    </div>
                  </div>
                </div>
                <span className={`text-xs px-2.5 py-1 rounded-full ${c.status==='active' ? 'bg-green-500/20 text-green-400 border border-green-500/30' : 'bg-red-500/20 text-red-400 border border-red-500/30'}`}>
                  {c.status}
                </span>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 text-navy-400">
                  <Mail size={13} className="text-teal-500 shrink-0" />
                  <span className="truncate">{c.email}</span>
                </div>
                <div className="flex items-center gap-2 text-navy-400">
                  <Phone size={13} className="text-teal-500 shrink-0" />
                  {c.phone}
                </div>
                <div className="flex items-start gap-2 text-navy-400">
                  <MapPin size={13} className="text-teal-500 shrink-0 mt-0.5" />
                  <span>{Array.isArray(c.serviceAreas) ? c.serviceAreas.join(', ') : c.serviceAreas}</span>
                </div>
                <div className="flex items-center gap-2 text-navy-400">
                  <Briefcase size={13} className="text-teal-500 shrink-0" />
                  {c.availability}
                </div>
              </div>

              <div className="pt-3 border-t border-white/5 flex items-center justify-between">
                <span className="text-xs text-navy-500">Joined {c.joinDate}</span>
                <button onClick={() => removeCleaner(c.id, c.name)}
                  className="flex items-center gap-1 text-xs text-red-400 hover:text-red-300 hover:bg-red-500/10 px-3 py-1.5 rounded-lg transition-all">
                  <Trash2 size={13} /> Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add Cleaner Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-md p-8 rounded-3xl border border-white/10 animate-scale-in space-y-5" style={{ background: '#0a1628' }}>
            <div className="flex items-center justify-between">
              <h2 className="font-display font-bold text-2xl text-white">Add New Cleaner</h2>
              <button onClick={() => setShowModal(false)} className="text-navy-400 hover:text-white"><X size={20} /></button>
            </div>
            {[
              { key: 'name',         label: 'Full Name *',       placeholder: 'Jane Smith' },
              { key: 'email',        label: 'Email *',           placeholder: 'jane@email.com' },
              { key: 'phone',        label: 'Phone',             placeholder: '416-555-0123' },
              { key: 'serviceAreas', label: 'Service Areas (comma-separated)', placeholder: 'Toronto, North York' },
              { key: 'availability', label: 'Availability',      placeholder: 'Mon–Fri, 8am–5pm' },
            ].map(f => (
              <div key={f.key} className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-navy-300">{f.label}</label>
                <input className="input-dark px-4 py-3 rounded-xl" placeholder={f.placeholder}
                  value={form[f.key]} onChange={e => setForm(prev => ({ ...prev, [f.key]: e.target.value }))} />
              </div>
            ))}
            <div className="flex gap-3 pt-2">
              <button onClick={() => setShowModal(false)}
                className="flex-1 py-3 rounded-xl glass-light text-navy-300 hover:text-white font-medium transition-all">
                Cancel
              </button>
              <button onClick={addCleaner} disabled={saving}
                className="flex-1 btn-gradient py-3 rounded-xl font-semibold text-white flex items-center justify-center gap-2 disabled:opacity-60">
                {saving ? <><Loader2 size={15} className="animate-spin"/>Adding…</> : 'Add Cleaner'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
