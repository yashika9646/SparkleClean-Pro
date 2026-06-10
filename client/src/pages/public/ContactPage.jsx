import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { useForm } from 'react-hook-form'
import { Phone, Mail, MapPin, Clock, Send, Loader2, CheckCircle } from 'lucide-react'
import toast from 'react-hot-toast'
import { sendEmailNotification } from '../../utils/emailService'

const CONTACT_INFO = [
  { icon: Phone, label: 'Phone',          value: '+1 (647) 708-7173',           href: 'tel:+16477087173' },
  { icon: Mail,  label: 'Email',          value: 'info@sparklecleanpro.ca', href: 'mailto:info@sparklecleanpro.ca' },
  { icon: MapPin,label: 'Location',       value: 'Toronto, Ontario, Canada', href: null },
  { icon: Clock, label: 'Business Hours', value: 'Mon–Sun: 7:00 AM – 7:00 PM',   href: null },
]

export default function ContactPage() {
  const [sent, setSent] = useState(false)
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm()

  const onSubmit = async (data) => {
    await sendEmailNotification({
      name: `${data.firstName} ${data.lastName}`,
      email: data.email,
      phone: data.phone,
      serviceType: data.subject,
      message: data.message,
      source: 'Contact Us Form'
    })
    setSent(true)
    toast.success("Message received!")
  }

  return (
    <>
      <Helmet>
        <title>Contact SparkleCleen Pro | Toronto Cleaning Service</title>
        <meta name="description" content="Contact SparkleCleen Pro — Toronto's professional cleaning service. Call, email, or fill out our contact form. We respond within 24 hours." />
      </Helmet>

      <section className="relative pt-36 pb-16 px-4 sm:px-6 hero-gradient overflow-hidden">
        <div className="absolute top-0 left-1/3 w-[400px] h-[300px] bg-teal-600/8 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-2xl mx-auto text-center relative">
          <span className="text-teal-400 text-sm font-semibold uppercase tracking-widest">Get In Touch</span>
          <h1 className="font-display font-black text-5xl sm:text-6xl text-white mt-4 mb-4">
            Contact <span className="gradient-text">Us</span>
          </h1>
          <p className="text-navy-300 text-lg">Have a question or need a custom quote? We're here to help.</p>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">

          {/* Contact info */}
          <div className="space-y-6">
            <div>
              <h2 className="font-display font-bold text-3xl text-white mb-3">Let's Talk</h2>
              <p className="text-navy-400 leading-relaxed">Whether you need a quick quote, have a question about our services, or want to set up a recurring cleaning plan — our team is ready to help.</p>
            </div>
            <div className="space-y-4">
              {CONTACT_INFO.map((item, i) => {
                const Icon = item.icon
                return (
                  <div key={i} className="flex items-center gap-4 p-5 rounded-2xl glass border border-white/5 hover:border-teal-500/20 transition-all">
                    <div className="w-11 h-11 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center shrink-0">
                      <Icon size={20} className="text-teal-400" />
                    </div>
                    <div>
                      <p className="text-navy-400 text-xs font-medium mb-0.5">{item.label}</p>
                      {item.href
                        ? <a href={item.href} className="text-white font-medium hover:text-teal-400 transition-colors">{item.value}</a>
                        : <p className="text-white font-medium">{item.value}</p>
                      }
                    </div>
                  </div>
                )
              })}
            </div>
            {/* Google Maps placeholder */}
            <div className="h-52 rounded-2xl overflow-hidden border border-white/10 flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, rgba(13,148,136,0.1) 0%, rgba(15,23,42,0.8) 100%)' }}>
              <div className="text-center">
                <MapPin size={32} className="text-teal-400 mx-auto mb-2" />
                <p className="text-navy-400 text-sm">Serving Toronto & the GTA</p>
              </div>
            </div>
          </div>

          {/* Contact form */}
          <div>
            {sent ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-10 rounded-3xl glass border border-teal-500/20 animate-scale-in">
                <div className="w-16 h-16 rounded-full bg-teal-500/20 border-2 border-teal-400 flex items-center justify-center mb-4">
                  <CheckCircle size={30} className="text-teal-400" />
                </div>
                <h3 className="font-display font-bold text-2xl text-white mb-2">Message Received</h3>
                <p className="text-navy-400">Thank you! We've received your request and will call you back within the hour.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="p-8 rounded-3xl glass border border-white/10 space-y-5">
                <h2 className="font-display font-bold text-2xl text-white mb-6">Send a Message</h2>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-medium text-navy-300">First Name *</label>
                    <input className={`input-dark px-4 py-3 rounded-xl ${errors.firstName ? 'border-red-500/50' : ''}`}
                      placeholder="Jane" {...register('firstName', { required: true })} />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-medium text-navy-300">Last Name *</label>
                    <input className={`input-dark px-4 py-3 rounded-xl ${errors.lastName ? 'border-red-500/50' : ''}`}
                      placeholder="Smith" {...register('lastName', { required: true })} />
                  </div>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-navy-300">Email *</label>
                  <input type="email" className={`input-dark px-4 py-3 rounded-xl ${errors.email ? 'border-red-500/50' : ''}`}
                    placeholder="jane@example.com" {...register('email', { required: true })} />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-navy-300">Phone</label>
                  <input type="tel" className="input-dark px-4 py-3 rounded-xl" placeholder="416-555-0123" {...register('phone')} />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-navy-300">Subject *</label>
                  <select className={`input-dark px-4 py-3 rounded-xl appearance-none ${errors.subject ? 'border-red-500/50' : ''}`}
                    {...register('subject', { required: true })}>
                    <option value="">Select a subject…</option>
                    <option>Request a Quote</option>
                    <option>Booking Inquiry</option>
                    <option>Service Information</option>
                    <option>Partnership / Cleaner Application</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-navy-300">Message *</label>
                  <textarea rows={5} className={`input-dark px-4 py-3 rounded-xl resize-none ${errors.message ? 'border-red-500/50' : ''}`}
                    placeholder="Tell us how we can help…"
                    {...register('message', { required: true })} />
                </div>
                <button type="submit" disabled={isSubmitting}
                  className="w-full btn-gradient py-3.5 rounded-xl font-semibold text-white flex items-center justify-center gap-2 disabled:opacity-60">
                  {isSubmitting ? <><Loader2 size={16} className="animate-spin" /> Sending…</> : <><Send size={16} /> Send Message</>}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
