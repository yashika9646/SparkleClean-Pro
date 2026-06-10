import { Helmet } from 'react-helmet-async'
import { CheckCircle, Phone } from 'lucide-react'
import QuoteForm from '../../components/ui/QuoteForm'

const SERVICES_LIST = [
  { icon: '🏠', name: 'Residential Cleaning', desc: 'Thorough cleaning of your home including all rooms.' },
  { icon: '🏢', name: 'Apartment Cleaning', desc: 'Specialized for condos and apartments of all sizes.' },
  { icon: '✨', name: 'Deep Cleaning', desc: 'Intensive top-to-bottom cleaning for every corner.' },
  { icon: '📦', name: 'Move-In Cleaning', desc: 'Start fresh in your new home with spotless surfaces.' },
  { icon: '🚛', name: 'Move-Out Cleaning', desc: 'Maximize your deposit return with comprehensive cleaning.' },
  { icon: '🏨', name: 'Airbnb Cleaning', desc: 'Fast, reliable turnover cleaning for hosts.' },
  { icon: '💼', name: 'Office Cleaning', desc: 'Keep your workspace productive and presentable.' },
  { icon: '🏭', name: 'Commercial Cleaning', desc: 'Large-scale cleaning for retail and industrial spaces.' },
]

export default function PricingPage() {
  return (
    <>
      <Helmet>
        <title>Get a Free Quote | SparkleCleen Pro Toronto</title>
        <meta name="description" content="Get a custom cleaning quote from SparkleCleen Pro — Toronto's most trusted cleaning service. No hidden fees, no obligation. Call or fill out our form." />
      </Helmet>

      {/* Hero */}
      <section className="relative pt-36 pb-20 px-4 sm:px-6 hero-gradient overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[350px] bg-teal-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-3xl mx-auto text-center relative">
          <span className="text-teal-400 text-sm font-semibold uppercase tracking-widest">Custom Quotes</span>
          <h1 className="font-display font-black text-white mt-4 mb-6" style={{ fontSize: 'clamp(48px, 6vw, 80px)' }}>
            Zero Surprises,<br /><span className="gradient-text">Fair Pricing</span>
          </h1>
          <p className="text-[#94A3B8] text-lg">Every home is different. That's why we provide custom quotes tailored to your specific needs — no cookie-cutter pricing.</p>
        </div>
      </section>

      {/* Services overview */}
      <section style={{ padding: '96px 0' }} className="px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-display font-bold text-white" style={{ fontSize: 'clamp(36px, 4vw, 56px)' }}>Services We Offer</h2>
            <p className="text-[#94A3B8] mt-3">Call us for a personalized quote on any of these services</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
            {SERVICES_LIST.map(s => (
              <div key={s.name} className="p-6 rounded-2xl flex items-start gap-4 group hover:border-teal-500/30 transition-all" style={{ background: '#111827', border: '1px solid #1E2D40', borderRadius: '16px' }}>
                <span className="text-3xl">{s.icon}</span>
                <div>
                  <h3 className="text-white font-semibold mb-1">{s.name}</h3>
                  <p className="text-[#94A3B8] text-sm leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote form */}
      <section style={{ padding: '96px 0', background: 'rgba(0,201,167,0.03)' }} className="px-4 sm:px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-teal-400 text-sm font-semibold uppercase tracking-widest" style={{ letterSpacing: '0.12em' }}>How It Works</span>
            <h2 className="font-display font-bold text-white mt-3 mb-6" style={{ fontSize: 'clamp(36px, 4vw, 56px)' }}>Get Your <span className="gradient-text">Custom Quote</span></h2>
            <div className="space-y-6">
              {[
                { n: '1', title: 'Tell us about your space', desc: 'Fill out the form or give us a call. We\'ll ask about your property size, type, and cleaning needs.' },
                { n: '2', title: 'Receive your custom quote', desc: 'We\'ll call you back within the hour with a transparent, no-obligation quote.' },
                { n: '3', title: 'Book & relax', desc: 'Happy with the quote? We\'ll schedule your cleaning and handle the rest.' },
              ].map(step => (
                <div key={step.n} className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center shrink-0 font-display font-bold text-teal-400">{step.n}</div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">{step.title}</h3>
                    <p className="text-[#94A3B8] text-sm leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <ul className="space-y-3 mt-8">
              {['No hidden fees or surprise charges', 'All supplies included in the quote', '100% satisfaction guaranteed'].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-[#94A3B8] text-sm">
                  <CheckCircle size={16} className="text-teal-500 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <QuoteForm />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '96px 0' }} className="px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center p-10 rounded-3xl"
          style={{ background: 'linear-gradient(135deg, rgba(0,201,167,0.15) 0%, rgba(11,17,32,0.8) 100%)', border: '1px solid rgba(0,201,167,0.2)', borderRadius: '16px' }}>
          <h2 className="font-display font-bold text-3xl text-white mb-3">Prefer to Talk to Someone?</h2>
          <p className="text-[#94A3B8] mb-6">Our friendly team is available 7 days a week to answer your questions and provide a quote.</p>
          <a href="tel:+16477087173" className="btn-gradient inline-flex items-center gap-2 px-8 py-4 rounded-[10px] font-semibold text-white text-lg">
            <Phone size={20} /> Call +1 (647) 708-7173
          </a>
        </div>
      </section>
    </>
  )
}
