import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { ArrowRight, Clock, CheckCircle } from 'lucide-react'
import { SERVICES } from '../../utils/mockData'

export default function ServicesPage() {
  return (
    <>
      <Helmet>
        <title>Cleaning Services Toronto | SparkleCleen Pro</title>
        <meta name="description" content="Residential, deep, move-in, move-out, Airbnb, office & commercial cleaning in Toronto. View all services and request a free quote." />
      </Helmet>

      {/* Hero */}
      <section className="relative pt-36 pb-20 px-4 sm:px-6 hero-gradient overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-teal-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center relative">
          <span className="text-teal-400 text-sm font-semibold uppercase tracking-widest">Our Services</span>
          <h1 className="font-display font-black text-5xl sm:text-6xl text-white mt-4 mb-6">
            Professional Cleaning<br /><span className="gradient-text">For Every Space</span>
          </h1>
          <p className="text-navy-300 text-lg max-w-2xl mx-auto mb-8">
            From cozy apartments to large commercial spaces — our trained, insured cleaners deliver spotless results every time.
          </p>
          <a href="tel:+16477087173" className="btn-gradient inline-flex items-center gap-2 px-8 py-4 rounded-2xl text-lg font-semibold text-white shadow-lg">
            Call for a Free Quote <ArrowRight size={20} />
          </a>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24" style={{ boxSizing: 'border-box', padding: '0 24px' }}>
        <div className="space-y-8" style={{ maxWidth: '1200px', margin: '0 auto', boxSizing: 'border-box' }}>
          {SERVICES.map((svc, i) => (
            <div key={svc.id}
               className={`grid grid-cols-1 lg:grid-cols-2 gap-8 p-8 rounded-3xl glass border border-white/5 hover:border-teal-500/20 transition-all duration-300 ${i % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>
              {/* Info */}
              <div className="flex flex-col justify-center gap-4">
                <div className="flex items-center gap-3">
                  <span className="text-5xl">{svc.icon}</span>
                  {svc.popular && (
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-teal-500/20 text-teal-300 border border-teal-500/30">
                      Most Popular
                    </span>
                  )}
                </div>
                <h2 className="font-display font-bold text-3xl text-white">{svc.name}</h2>
                <p className="text-navy-300 leading-relaxed">{svc.description}</p>
                <ul className="grid grid-cols-2 gap-2">
                  {svc.benefits.map((b, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm text-navy-300">
                      <CheckCircle size={15} className="text-teal-400 shrink-0" />
                      {b}
                    </li>
                  ))}
                </ul>
                <div className="flex items-center gap-6 pt-2">
                  <div className="flex items-center gap-2 text-navy-400">
                    <Clock size={16} className="text-teal-500" />
                    <span className="text-sm">{svc.duration}</span>
                  </div>
                </div>
                <a href="tel:+16477087173" id={`book-${svc.id}`}
                  className="btn-gradient inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white w-fit">
                  Call for Quote <ArrowRight size={16} />
                </a>
              </div>

              {/* Visual card */}
              <div className="flex items-center justify-center">
                <div className="w-full max-w-sm aspect-square rounded-2xl flex flex-col items-center justify-center gap-4 relative overflow-hidden"
                  style={{ background: 'linear-gradient(135deg, rgba(13,148,136,0.15) 0%, rgba(15,23,42,0.5) 100%)', border: '1px solid rgba(13,148,136,0.2)' }}>
                  <div className="absolute inset-0 bg-gradient-to-br from-teal-600/5 to-transparent" />
                  <span className="text-8xl relative">{svc.icon}</span>
                  <div className="text-center relative">
                    <p className="text-teal-400 font-bold text-xl">Call for Quote</p>
                    <p className="text-navy-400 text-sm mt-1">{svc.duration}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center p-10 rounded-3xl"
          style={{ background: 'linear-gradient(135deg, rgba(13,148,136,0.15) 0%, rgba(15,23,42,0.8) 100%)', border: '1px solid rgba(13,148,136,0.2)' }}>
          <h2 className="font-display font-bold text-3xl text-white mb-3">Not sure which service you need?</h2>
          <p className="text-navy-400 mb-6">Contact us and we'll recommend the perfect cleaning plan for your space.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href="tel:+16477087173" className="btn-gradient px-6 py-3 rounded-xl font-semibold text-white">Call +1 (647) 708-7173</a>
            <Link to="/contact" className="px-6 py-3 rounded-xl font-medium glass-light text-navy-200 hover:text-white transition-all">Contact Us</Link>
          </div>
        </div>
      </section>
    </>
  )
}
