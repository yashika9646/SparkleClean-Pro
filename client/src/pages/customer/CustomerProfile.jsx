import { Helmet } from 'react-helmet-async'
import { useAuth } from '../../context/AuthContext'
import { User, Mail, Phone, Save } from 'lucide-react'
import toast from 'react-hot-toast'

export default function CustomerProfile() {
  const { user } = useAuth()

  const handleSave = () => toast.success('Profile updated successfully!')

  return (
    <>
      <Helmet><title>My Profile | SparkleClean Pro</title></Helmet>
      <div className="max-w-2xl space-y-6 animate-fade-in">
        <div>
          <h1 className="font-display font-bold text-3xl text-white">My Profile</h1>
          <p className="text-navy-400 mt-1">Manage your account details</p>
        </div>

        {/* Avatar */}
        <div className="p-6 rounded-2xl glass border border-white/5 flex items-center gap-5">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-teal-600 to-teal-800 flex items-center justify-center text-white font-display font-black text-3xl">
            {user?.name?.charAt(0)}
          </div>
          <div>
            <h2 className="text-white font-bold text-xl">{user?.name}</h2>
            <p className="text-navy-400 text-sm">{user?.email}</p>
            <span className="inline-block mt-2 text-xs px-3 py-1 rounded-full bg-teal-500/20 text-teal-300 border border-teal-500/30">Customer</span>
          </div>
        </div>

        {/* Profile form */}
        <div className="p-6 rounded-2xl glass border border-white/5 space-y-5">
          <h3 className="font-semibold text-white text-lg">Personal Information</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-sm text-navy-300 font-medium">First Name</label>
              <input defaultValue={user?.name?.split(' ')[0]} className="input-dark px-4 py-3 rounded-xl" />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm text-navy-300 font-medium">Last Name</label>
              <input defaultValue={user?.name?.split(' ')[1] || ''} className="input-dark px-4 py-3 rounded-xl" />
            </div>
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-sm text-navy-300 font-medium">Email Address</label>
            <input type="email" defaultValue={user?.email} className="input-dark px-4 py-3 rounded-xl" />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-sm text-navy-300 font-medium">Phone Number</label>
            <input type="tel" defaultValue={user?.phone || ''} className="input-dark px-4 py-3 rounded-xl" placeholder="416-555-0123" />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-sm text-navy-300 font-medium">Default Address</label>
            <input defaultValue="" className="input-dark px-4 py-3 rounded-xl" placeholder="123 Main Street, Toronto, ON" />
          </div>
          <button onClick={handleSave}
            className="btn-gradient px-6 py-3 rounded-xl font-semibold text-white flex items-center gap-2">
            <Save size={16} /> Save Changes
          </button>
        </div>
      </div>
    </>
  )
}
