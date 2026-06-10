import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { CheckCircle, ArrowRight, ArrowLeft, Loader2 } from 'lucide-react'
import toast from 'react-hot-toast'
import { SERVICES } from '../../utils/mockData'
import { sendEmailNotification } from '../../utils/emailService'

const schema = z.object({
  fullName:     z.string().min(2, 'Full name is required'),
  email:        z.string().email('Valid email required'),
  phone:        z.string().min(10, 'Valid phone number required'),
  address:      z.string().min(5, 'Street address is required'),
  aptNumber:    z.string().optional(),
  city:         z.string().min(2, 'City is required'),
  postalCode:   z.string().min(6, 'Postal code is required'),
  serviceType:  z.string().min(1, 'Please select a service'),
  propertyType: z.string().min(1, 'Please select property type'),
  bedrooms:     z.string().min(1, 'Select number of bedrooms'),
  bathrooms:    z.string().min(1, 'Select number of bathrooms'),
  preferredDate:z.string().min(1, 'Preferred date is required'),
  preferredTime:z.string().min(1, 'Preferred time is required'),
  notes:        z.string().optional(),
})

const STEPS = ['Contact Info', 'Property Details', 'Schedule']
const TIMES = ['7:00 AM','8:00 AM','9:00 AM','10:00 AM','11:00 AM','12:00 PM','1:00 PM','2:00 PM','3:00 PM','4:00 PM','5:00 PM','6:00 PM']

function InputField({ label, id, error, ...props }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-navy-300">{label}</label>
      <input id={id} className={`input-dark px-4 py-3 rounded-xl w-full ${error ? 'border-red-500/50' : ''}`} {...props} />
      {error && <span className="text-xs text-red-400">{error}</span>}
    </div>
  )
}

function SelectField({ label, id, error, children, ...props }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-navy-300">{label}</label>
      <select id={id} className={`input-dark px-4 py-3 rounded-xl w-full appearance-none ${error ? 'border-red-500/50' : ''}`} {...props}>
        {children}
      </select>
      {error && <span className="text-xs text-red-400">{error}</span>}
    </div>
  )
}

export default function BookingPage() {
  const [step,      setStep]      = useState(0)
  const [submitted, setSubmitted] = useState(false)
  const [bookingId, setBookingId] = useState('')

  const { register, handleSubmit, trigger, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(schema),
  })

  const STEP_FIELDS = [
    ['fullName','email','phone'],
    ['address','aptNumber','city','postalCode','serviceType','propertyType','bedrooms','bathrooms'],
    ['preferredDate','preferredTime'],
  ]

  const nextStep = async () => {
    const valid = await trigger(STEP_FIELDS[step])
    if (valid) setStep(s => s + 1)
  }

  const onSubmit = async (data) => {
    const id = 'BK' + Math.floor(Math.random() * 9000 + 1000)
    
    // Construct message body from booking fields
    const fullAddress = data.aptNumber ? `${data.address}, ${data.aptNumber}` : data.address;
    const detailsMessage = `
Address: ${fullAddress}, ${data.city}, ${data.postalCode}
Property Type: ${data.propertyType}
Bedrooms: ${data.bedrooms}
Bathrooms: ${data.bathrooms}
Additional Notes: ${data.notes || 'None'}
    `.trim();

    // Call the email notification service
    await sendEmailNotification({
      name: data.fullName,
      phone: data.phone,
      email: data.email,
      serviceType: data.serviceType,
      preferredDate: `${data.preferredDate} at ${data.preferredTime}`,
      message: detailsMessage,
      source: `Booking Form (Ref: ${id})`
    })

    setBookingId(id)
    setSubmitted(true)
    
    // Save to localStorage for demo
    const existing = JSON.parse(localStorage.getItem('scp_bookings') || '[]')
    existing.push({ ...data, id, status: 'pending', createdAt: new Date().toISOString() })
    localStorage.setItem('scp_bookings', JSON.stringify(existing))
    toast.success('Booking submitted successfully!')
  }

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 hero-gradient pt-20">
        <div className="max-w-xl w-full text-center p-8 sm:p-10 rounded-3xl glass border border-teal-500/20 animate-scale-in">
          <div className="w-20 h-20 rounded-full bg-teal-500/10 border-2 border-teal-500/30 flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={40} className="text-teal-400 animate-pulse" />
          </div>
          
          <h2 className="font-display font-bold text-3xl text-white mb-2">Booking Request Received</h2>
          
          <p className="text-teal-400 font-semibold tracking-wide text-sm mb-6 uppercase">
            Reference Number: <span className="text-white font-mono bg-teal-500/10 px-2 py-0.5 rounded border border-teal-500/20 ml-1">{bookingId}</span>
          </p>
          
          <div className="space-y-4 text-left bg-white/5 border border-white/10 p-6 rounded-2xl mb-8">
            <p className="text-white text-base font-medium">
              Thank you for your booking request. Your request has been successfully received and is currently under review.
            </p>
            <p className="text-navy-300 text-sm leading-relaxed">
              Our team will check availability and contact you soon on your provided phone number to confirm your booking details.
            </p>
            
            <div className="border-t border-white/5 pt-4">
              <p className="text-teal-400 font-semibold text-xs uppercase tracking-wider mb-1">Status Notice</p>
              <p className="text-white text-sm">
                Please keep your phone available. A team member will contact you shortly.
              </p>
            </div>
            
            <div className="border-t border-white/5 pt-4">
              <p className="text-amber-500 font-semibold text-xs uppercase tracking-wider mb-1">⚠️ Important Note</p>
              <p className="text-navy-400 text-xs leading-relaxed">
                Submitting this form does not guarantee a confirmed booking. Booking confirmation depends on service availability for your selected date and time.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href="/" className="btn-gradient px-8 py-3 rounded-xl font-semibold text-white flex-1 text-center">
              Back to Home
            </a>
            <a href="/services" className="px-8 py-3 rounded-xl font-medium glass-light text-navy-200 hover:text-white transition-all flex-1 text-center">
              Explore Services
            </a>
          </div>
        </div>
      </div>
    )
  }

  return (
    <>
      <Helmet>
        <title>Book a Cleaning | SparkleCleen Pro Toronto</title>
        <meta name="description" content="Book a professional cleaning service in Toronto in under 2 minutes. Simple online booking form." />
      </Helmet>

      <section className="min-h-screen pt-28 pb-16 px-4 sm:px-6 hero-gradient">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="text-center mb-10">
            <span className="text-teal-400 text-sm font-semibold uppercase tracking-widest">Online Booking</span>
            <h1 className="font-display font-black text-4xl sm:text-5xl text-white mt-3 mb-3">
              Book Your <span className="gradient-text">Cleaning</span>
            </h1>
            <p className="text-navy-400">Takes less than 2 minutes. Confirmation sent instantly.</p>
          </div>

          {/* Progress */}
          <div className="flex items-center gap-2 mb-8">
            {STEPS.map((s, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1.5">
                <div className={`w-full h-1.5 rounded-full transition-all duration-500 ${i <= step ? 'bg-teal-500' : 'bg-white/10'}`} />
                <span className={`text-xs font-medium ${i <= step ? 'text-teal-400' : 'text-navy-500'}`}>{s}</span>
              </div>
            ))}
          </div>

          {/* Form Card */}
          <form onSubmit={handleSubmit(onSubmit)} className="p-8 rounded-3xl glass border border-white/10">

            {/* Step 1 — Contact */}
            {step === 0 && (
              <div className="space-y-5 animate-fade-in">
                <h2 className="font-display font-bold text-2xl text-white mb-6">Contact Information</h2>
                <InputField label="Full Name *" id="fullName" placeholder="Jane Smith" error={errors.fullName?.message} {...register('fullName')} />
                <InputField label="Email Address *" id="email" type="email" placeholder="jane@example.com" error={errors.email?.message} {...register('email')} />
                <InputField label="Phone Number *" id="phone" type="tel" placeholder="416-555-0123" error={errors.phone?.message} {...register('phone')} />
              </div>
            )}

            {/* Step 2 — Property */}
            {step === 1 && (
              <div className="space-y-5 animate-fade-in">
                <h2 className="font-display font-bold text-2xl text-white mb-6">Property Details</h2>
                <div className="grid grid-cols-3 gap-4">
                  <div className="col-span-2">
                    <InputField label="Street Address *" id="address" placeholder="123 Main Street" error={errors.address?.message} {...register('address')} />
                  </div>
                  <div>
                    <InputField label="Apt / Suite" id="aptNumber" placeholder="Apt 4B" error={errors.aptNumber?.message} {...register('aptNumber')} />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <InputField label="City *" id="city" placeholder="Toronto" error={errors.city?.message} {...register('city')} />
                  <InputField label="Postal Code *" id="postalCode" placeholder="M5H 2S3" error={errors.postalCode?.message} {...register('postalCode')} />
                </div>
                <SelectField label="Service Type *" id="serviceType" error={errors.serviceType?.message} {...register('serviceType')}>
                  <option value="">Select a service…</option>
                  {SERVICES.map(s => <option key={s.id} value={s.name}>{s.name}</option>)}
                </SelectField>
                <SelectField label="Property Type *" id="propertyType" error={errors.propertyType?.message} {...register('propertyType')}>
                  <option value="">Select property type…</option>
                  {['Apartment / Condo','House','Townhouse','Office','Commercial Space','Other'].map(p => <option key={p}>{p}</option>)}
                </SelectField>
                <div className="grid grid-cols-2 gap-4">
                  <SelectField label="Bedrooms *" id="bedrooms" error={errors.bedrooms?.message} {...register('bedrooms')}>
                    <option value="">Select…</option>
                    {['Studio','1','2','3','4','5','6+'].map(n => <option key={n}>{n}</option>)}
                  </SelectField>
                  <SelectField label="Bathrooms *" id="bathrooms" error={errors.bathrooms?.message} {...register('bathrooms')}>
                    <option value="">Select…</option>
                    {['1','1.5','2','2.5','3','4+'].map(n => <option key={n}>{n}</option>)}
                  </SelectField>
                </div>
              </div>
            )}

            {/* Step 3 — Schedule */}
            {step === 2 && (
              <div className="space-y-5 animate-fade-in">
                <h2 className="font-display font-bold text-2xl text-white mb-6">Schedule Your Clean</h2>
                <InputField label="Preferred Date *" id="preferredDate" type="date" min={new Date().toISOString().split('T')[0]} error={errors.preferredDate?.message} {...register('preferredDate')} />
                <SelectField label="Preferred Time *" id="preferredTime" error={errors.preferredTime?.message} {...register('preferredTime')}>
                  <option value="">Select a time…</option>
                  {TIMES.map(t => <option key={t}>{t}</option>)}
                </SelectField>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="notes" className="text-sm font-medium text-navy-300">Additional Notes (optional)</label>
                  <textarea id="notes" rows={4} placeholder="Any special instructions, access codes, or areas of focus…"
                    className="input-dark px-4 py-3 rounded-xl w-full resize-none"
                    {...register('notes')} />
                </div>
                <div className="p-4 rounded-xl bg-teal-600/10 border border-teal-500/20 text-sm text-navy-300">
                  ✓ Free cancellation up to 24 hours before<br />
                  ✓ Fully insured cleaners<br />
                  ✓ Eco-friendly products
                </div>
              </div>
            )}

            {/* Navigation */}
            <div className="flex justify-between mt-8 pt-6 border-t border-white/5">
              {step > 0 ? (
                <button type="button" onClick={() => setStep(s => s - 1)}
                  className="flex items-center gap-2 px-5 py-3 rounded-xl text-navy-300 hover:text-white glass-light hover:bg-white/10 transition-all">
                  <ArrowLeft size={16} /> Back
                </button>
              ) : <div />}

              {step < 2 ? (
                <button type="button" onClick={nextStep}
                  className="flex items-center gap-2 btn-gradient px-6 py-3 rounded-xl font-semibold text-white">
                  Continue <ArrowRight size={16} />
                </button>
              ) : (
                <button type="submit" disabled={isSubmitting}
                  className="flex items-center gap-2 btn-gradient px-6 py-3 rounded-xl font-semibold text-white disabled:opacity-60">
                  {isSubmitting ? <><Loader2 size={16} className="animate-spin" /> Submitting…</> : <>Confirm Booking <CheckCircle size={16} /></>}
                </button>
              )}
            </div>
          </form>
        </div>
      </section>
    </>
  )
}
