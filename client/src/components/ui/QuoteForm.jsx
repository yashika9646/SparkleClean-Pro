import { useState } from 'react'
import { Phone, Loader2, CheckCircle } from 'lucide-react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { sendEmailNotification } from '../../utils/emailService'

const SERVICE_OPTIONS = [
  'Residential Cleaning',
  'Apartment Cleaning',
  'Deep Cleaning',
  'Move-In Cleaning',
  'Move-Out Cleaning',
  'Airbnb Cleaning',
  'Office Cleaning',
  'Commercial Cleaning',
]

export default function QuoteForm() {
  const [submitted, setSubmitted] = useState(false)
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm()

  const onSubmit = async (data) => {
    await sendEmailNotification({
      name: data.name,
      phone: data.phone,
      email: data.email,
      serviceType: data.serviceType,
      preferredDate: data.preferredDate,
      message: data.message,
      source: 'Quote Request Form'
    })
    setSubmitted(true)
    toast.success("Quote request received!")
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center text-center p-10 rounded-2xl border border-teal-500/20 animate-scale-in" style={{ background: '#111827' }}>
        <div className="w-16 h-16 rounded-full bg-teal-500/20 border-2 border-teal-400 flex items-center justify-center mb-4">
          <CheckCircle size={30} className="text-teal-400" />
        </div>
        <h3 className="font-display font-bold text-2xl text-white mb-2">Quote Request Received</h3>
        <p className="text-[#94A3B8]">Thank you! We've received your request and will call you back within the hour.</p>
      </div>
    )
  }

  return (
    <div className="p-6 md:p-8 rounded-2xl border border-[#1E2D40]" style={{ background: '#111827' }}>
      <div className="mb-6">
        <h3 className="text-white font-display font-bold text-xl">Request a Free Quote</h3>
        <p className="text-[#94A3B8] text-sm mt-1">We'll call you back within the hour</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-[#94A3B8]">Name *</label>
          <input
            className={`input-dark px-4 py-3 rounded-[10px] w-full ${errors.name ? 'border-red-500/50' : ''}`}
            placeholder="Your full name"
            {...register('name', { required: true })}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-[#94A3B8]">Phone Number *</label>
          <input
            type="tel"
            className={`input-dark px-4 py-3 rounded-[10px] w-full ${errors.phone ? 'border-red-500/50' : ''}`}
            placeholder="(647) 000-0000"
            {...register('phone', { required: true })}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-[#94A3B8]">Email</label>
          <input
            type="email"
            className="input-dark px-4 py-3 rounded-[10px] w-full"
            placeholder="you@example.com"
            {...register('email')}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-[#94A3B8]">Service Type *</label>
          <select
            className={`input-dark px-4 py-3 rounded-[10px] w-full appearance-none ${errors.serviceType ? 'border-red-500/50' : ''}`}
            {...register('serviceType', { required: true })}
          >
            <option value="">Select a service…</option>
            {SERVICE_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-[#94A3B8]">Preferred Date</label>
          <input
            type="date"
            className="input-dark px-4 py-3 rounded-[10px] w-full"
            min={new Date().toISOString().split('T')[0]}
            {...register('preferredDate')}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-[#94A3B8]">Message / Notes</label>
          <textarea
            rows={3}
            className="input-dark px-4 py-3 rounded-[10px] w-full resize-none"
            placeholder="Tell us about your space…"
            {...register('message')}
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full btn-gradient py-3.5 rounded-[10px] font-semibold text-white flex items-center justify-center gap-2 disabled:opacity-60 mt-2"
        >
          {isSubmitting ? (
            <><Loader2 size={16} className="animate-spin" /> Sending…</>
          ) : (
            <><Phone size={16} /> Request My Free Quote →</>
          )}
        </button>

        <p className="text-center text-sm text-[#94A3B8] mt-3">
          Or call us directly:{' '}
          <a href="tel:+16477087173" className="text-teal-400 hover:underline font-medium">
            +1 (647) 708-7173
          </a>
        </p>
      </form>
    </div>
  )
}
