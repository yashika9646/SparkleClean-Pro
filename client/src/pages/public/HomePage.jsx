import { Link } from 'react-router-dom'
import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { Star, Shield, Clock, Award, CheckCircle, ArrowRight, ChevronDown, Phone, Sparkles } from 'lucide-react'
import { SERVICES, TESTIMONIALS } from '../../utils/mockData'
import TrustBar from '../../components/ui/TrustBar'
import QuoteForm from '../../components/ui/QuoteForm'
import FadeIn from '../../components/ui/FadeIn'
import CountUp from '../../components/ui/CountUp'

const WHY_ITEMS = [
  { icon: Shield,      title: 'Fully Insured',          desc: 'All our cleaners are background-checked and fully insured for your peace of mind.' },
  { icon: Star,        title: '5-Star Rated',            desc: 'Consistently rated 5 stars by our clients across Toronto and the GTA.' },
  { icon: Clock,       title: 'On-Time Guarantee',       desc: "We respect your time. If we're late, you get a discount — guaranteed." },
  { icon: Award,       title: 'Eco-Friendly Products',   desc: 'Non-toxic, environmentally safe products only.' },
  { icon: CheckCircle, title: 'Satisfaction Guarantee',   desc: '100% satisfaction or we come back and re-clean for free.' },
  { icon: Sparkles,    title: 'Trained Professionals',    desc: 'Every cleaner trained to our strict standards before their first job.' },
]

const HOW_STEPS = [
  { step: '01', title: '📞 Call or Request a Quote', desc: "Tell us your needs. We'll discuss your space and give you a transparent quote over the phone — no obligation." },
  { step: '02', title: '✅ We Confirm Your Booking',  desc: "Once you're happy with the quote, we confirm your booking with your cleaner's details within the hour." },
  { step: '03', title: '🏠 Relax & Enjoy',            desc: 'Our professional team arrives on time and leaves your space spotlessly clean. Guaranteed.' },
]

const FAQS = [
  { q: 'How do I book a cleaning service?',          a: 'Call us at +1 (647) 708-7173 or fill out our quote request form. We\'ll get back to you within the hour to confirm your booking.' },
  { q: 'Are your cleaners background checked?',      a: 'Yes. Every cleaner on our team is fully background-checked, vetted, and trained to our professional standards before their first job.' },
  { q: 'What areas do you serve?',                   a: 'We serve Toronto and the entire GTA including Mississauga, Brampton, Scarborough, North York, Etobicoke, Markham, and surrounding areas.' },
  { q: "What if I'm not satisfied with the clean?",  a: "We offer a 100% satisfaction guarantee. If you're not happy, we'll come back and re-clean at no extra charge." },
  { q: 'Do I need to provide cleaning supplies?',    a: 'No. We bring all our own eco-friendly, non-toxic cleaning supplies and equipment at no extra cost.' },
  { q: 'Can I book a recurring cleaning service?',   a: 'Absolutely. We offer weekly, bi-weekly, and monthly plans. Call us to discuss a schedule that works for you.' },
]

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border-b border-[#1E2D40]" style={{ background: '#111827' }}>
      <button onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-5 text-left">
        <span className="font-medium text-white pr-4">{q}</span>
        <ChevronDown size={18} className={`text-teal-400 shrink-0 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="px-6 pb-5 text-[#94A3B8] text-sm leading-relaxed animate-slide-down border-t border-[#1E2D40] pt-4">
          {a}
        </div>
      )}
    </div>
  )
}

function StarRating({ n = 5 }) {
  return <div className="flex gap-0.5">{Array.from({length:n}).map((_,i) => <Star key={i} size={14} className="fill-amber-400 text-amber-400" />)}</div>
}

export default function HomePage() {
  return (
    <>
      <Helmet>
        <title>SparkleCleen Pro | #1 Cleaning Service in Toronto, ON</title>
        <meta name="description" content="Professional cleaning services in Toronto. Residential, deep, move-in/out, Airbnb & commercial cleaning. Call for a free quote. Fully insured & 5-star rated." />
      </Helmet>

      {/* ─── HERO ─── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden hero-gradient pt-24 pb-16">
        {/* Decorative blobs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-teal-600/20 rounded-full blur-[100px] pointer-events-none z-0" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-amber-500/10 rounded-full blur-[100px] pointer-events-none z-0" />

        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-strong border border-teal-500/30 mb-8 animate-fade-in animate-float">
            <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse shadow-[0_0_10px_rgba(45,212,191,0.8)]" />
            <span className="text-sm text-teal-300 font-medium tracking-wide">
              Now Booking for {new Date().toLocaleString('default', { month: 'long' })}
            </span>
          </div>

          <h1 className="font-display font-black text-white leading-[1.05] tracking-tight mb-6 animate-slide-up" style={{ fontSize: 'clamp(48px, 6vw, 80px)' }}>
            Your Home,<br />
            <span className="gradient-text">Spotlessly</span> Clean
          </h1>

          <p className="text-[#94A3B8] text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in" style={{ lineHeight: '1.7' }}>
            Professional cleaning services across Toronto & the GTA.<br />
            Fully insured, eco-friendly, and 5-star rated.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16 animate-slide-up">
            <a href="tel:+16477087173" id="hero-cta"
              className="btn-gradient px-8 py-4 rounded-[10px] text-lg font-semibold text-white shadow-[0_10px_40px_-10px_rgba(20,184,166,0.6)] flex items-center gap-2 group">
              <Phone size={20} />
              Call for a Free Quote
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="tel:+16477087173"
              className="flex items-center gap-2 text-lg font-medium text-teal-400 hover:text-teal-300 transition-colors">
              <Phone size={18} />
              +1 (647) 708-7173
            </a>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 animate-fade-in mt-16">
            {[
              { val: 500, suffix: '+', label: 'Happy Clients' },
              { val: 5,   suffix: '★', label: 'Avg Rating' },
              { val: 100, suffix: '%', label: 'Satisfaction' },
              { val: 7,   suffix: ' Days', label: 'Always Open' },
            ].map(item => (
              <div key={item.label} className="text-center">
                <div className="font-display font-bold text-3xl sm:text-4xl text-teal-400 tracking-tight">
                  <CountUp end={item.val} suffix={item.suffix} />
                </div>
                <div className="text-sm text-[#94A3B8] font-medium mt-1">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── TRUST BAR ─── */}
      <TrustBar />

      {/* ─── SERVICES PREVIEW ─── */}
      <section className="px-4 sm:px-6 relative" style={{ padding: '96px 0' }} id="services">
        <FadeIn className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <span className="text-teal-400 text-sm font-semibold uppercase tracking-widest" style={{ letterSpacing: '0.12em' }}>What We Offer</span>
            <h2 className="font-display font-bold text-white mt-3 mb-4" style={{ fontSize: 'clamp(36px, 4vw, 56px)' }}>
              Cleaning Services for<br /><span className="gradient-text">Every Need</span>
            </h2>
            <p className="text-[#94A3B8] max-w-xl mx-auto">From regular residential cleans to full commercial operations — we have you covered.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
            {SERVICES.slice(0, 8).map((svc, i) => (
              <FadeIn key={svc.id} delay={i * 0.1} direction="up" className="h-full">
                <div
                  className="card-hover relative group p-7 rounded-2xl flex flex-col gap-3 h-full"
                  style={{ background: '#111827', border: '1px solid #1E2D40', borderRadius: '16px', transition: 'transform 0.2s, border-color 0.2s' }}
                >
                  {svc.popular && (
                    <span className="absolute top-4 right-4 text-xs px-2.5 py-0.5 font-medium" style={{ borderRadius: '999px', background: 'rgba(0,201,167,0.15)', color: '#00C9A7', border: '1px solid rgba(0,201,167,0.3)' }}>
                      Popular
                    </span>
                  )}
                  <span className="text-4xl">{svc.icon}</span>
                  <h3 className="font-semibold text-white" style={{ fontSize: '20px' }}>{svc.name}</h3>
                  <p className="text-[#94A3B8] text-sm leading-relaxed flex-1" style={{ fontSize: '14px' }}>{svc.description.slice(0, 100)}…</p>
                  <Link to="/services" className="flex items-center gap-1 text-teal-400 text-sm font-medium mt-auto pt-2 group-hover:gap-2 transition-all">
                    Learn More <ArrowRight size={14} />
                  </Link>
                </div>
              </FadeIn>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/services" className="inline-flex items-center gap-2 px-6 py-3 rounded-[10px] border border-teal-500/30 text-teal-400 hover:bg-teal-500/10 transition-all font-medium">
              View All Services <ArrowRight size={16} />
            </Link>
          </div>
        </FadeIn>
      </section>

      {/* ─── WHY CHOOSE US ─── */}
      <section className="px-4 sm:px-6" style={{ padding: '96px 0', background: 'rgba(0,201,167,0.03)' }}>
        <FadeIn className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <span className="text-teal-400 text-sm font-semibold uppercase tracking-widest" style={{ letterSpacing: '0.12em' }}>Why SparkleCleen Pro</span>
            <h2 className="font-display font-bold text-white mt-3" style={{ fontSize: 'clamp(36px, 4vw, 56px)' }}>
              Toronto's Most <span className="gradient-text">Trusted</span> Cleaners
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_ITEMS.map((item, i) => {
              const Icon = item.icon
              return (
                <FadeIn key={i} delay={i * 0.1} direction="up" className="card-hover p-6 rounded-2xl flex gap-4 group" style={{ background: '#111827', border: '1px solid #1E2D40', borderRadius: '16px' }}>
                  <div className="w-12 h-12 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                    <Icon size={22} className="text-teal-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white mb-1">{item.title}</h3>
                    <p className="text-[#94A3B8] text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </FadeIn>
              )
            })}
          </div>
        </FadeIn>
      </section>

      {/* ─── QUOTE REQUEST ─── */}
      <section className="px-4 sm:px-6 relative overflow-hidden" style={{ padding: '96px 0' }}>
        <div className="absolute inset-0 noise" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          <div>
            <span className="text-teal-400 text-sm font-semibold uppercase tracking-widest" style={{ letterSpacing: '0.12em' }}>Get a Free Quote</span>
            <h2 className="font-display font-bold text-white mt-3 mb-6" style={{ fontSize: 'clamp(36px, 4vw, 56px)' }}>
              Tell Us About <span className="gradient-text">Your Space</span>
            </h2>
            <p className="text-[#94A3B8] text-lg leading-relaxed mb-8" style={{ lineHeight: '1.7' }}>
              No hidden fees. No surprises. Call us or fill out the form and we'll give you a custom quote tailored to your needs.
            </p>
            <ul className="space-y-4 mb-8">
              {['All cleaning supplies included', 'Fully insured professionals', '100% satisfaction guaranteed'].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-[#94A3B8]">
                  <CheckCircle size={18} className="text-teal-500" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:pl-8">
            <QuoteForm />
          </div>
        </div>
      </section>

      {/* ─── HOW IT WORKS ─── */}
      <section className="px-4 sm:px-6" style={{ padding: '96px 0' }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-teal-400 text-sm font-semibold uppercase tracking-widest" style={{ letterSpacing: '0.12em' }}>Simple Process</span>
            <h2 className="font-display font-bold text-white mt-3" style={{ fontSize: 'clamp(36px, 4vw, 56px)' }}>
              How It <span style={{ background: 'linear-gradient(135deg, #F5A623, #f59e0b)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Works</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Connector line */}
            <div className="hidden md:block absolute top-12 left-1/3 right-1/3 h-px" style={{ backgroundImage: 'repeating-linear-gradient(90deg, #00C9A7 0px, #00C9A7 8px, transparent 8px, transparent 16px)' }} />
            {HOW_STEPS.map((s, i) => (
              <div key={i} className="flex flex-col items-center text-center p-8 rounded-2xl" style={{ background: '#111827', border: '1px solid #1E2D40', borderRadius: '16px' }}>
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-teal-600 to-teal-800 flex items-center justify-center font-display font-black text-white text-2xl mb-5 glow">
                  {s.step}
                </div>
                <h3 className="font-semibold text-white text-xl mb-3">{s.title}</h3>
                <p className="text-[#94A3B8] text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <a href="tel:+16477087173" id="how-it-works-cta"
              className="btn-gradient inline-flex items-center gap-2 px-8 py-4 rounded-[10px] text-lg font-semibold text-white shadow-lg">
              Get Started Today <ArrowRight size={20} />
            </a>
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ─── */}
      <section className="px-4 sm:px-6" style={{ padding: '96px 0', background: 'rgba(0,201,167,0.03)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <span className="text-teal-400 text-sm font-semibold uppercase tracking-widest" style={{ letterSpacing: '0.12em' }}>Client Reviews</span>
              <h2 className="font-display font-bold text-white mt-3" style={{ fontSize: 'clamp(36px, 4vw, 56px)' }}>
                What Our Clients <span className="gradient-text">Say</span>
              </h2>
            </div>
            {/* Google Reviews Badge */}
            <div className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-2xl p-4 shrink-0 hover:bg-white/10 transition-colors">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center p-2.5">
                <svg viewBox="0 0 24 24" className="w-full h-full"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
              </div>
              <div>
                <p className="text-white font-bold text-lg leading-tight">4.9 / 5.0</p>
                <div className="flex gap-1 my-0.5"><StarRating /></div>
                <p className="text-[#94A3B8] text-xs font-medium">Based on 340+ reviews</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TESTIMONIALS.map(t => (
              <div key={t.id} className="card-hover p-6 rounded-2xl flex flex-col gap-4 relative" style={{ background: '#111827', border: '1px solid #1E2D40', borderRadius: '16px', padding: '24px' }}>
                <div className="absolute top-5 right-5 flex items-center gap-1.5 px-2 py-1 rounded" style={{ background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.2)' }}>
                  <CheckCircle size={12} className="text-green-400" />
                  <span className="text-[10px] uppercase tracking-wider font-semibold text-green-400">Verified</span>
                </div>
                <StarRating />
                <p className="text-white text-sm leading-relaxed flex-1 mt-2 italic" style={{ fontSize: '15px' }}>"{t.text}"</p>
                <div className="flex items-center gap-3 pt-3 border-t border-[#1E2D40] mt-2">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-600 to-teal-800 flex items-center justify-center text-white font-bold text-sm">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">{t.name}</p>
                    <p className="text-[#94A3B8] text-xs">{t.city} · {t.service}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FAQ ─── */}
      <section className="px-4 sm:px-6" style={{ padding: '96px 0' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center' }} className="mb-16">
            <span className="text-teal-400 text-sm font-semibold uppercase tracking-widest" style={{ letterSpacing: '0.12em' }}>FAQ</span>
            <h2 className="font-display font-bold text-white mt-3" style={{ fontSize: 'clamp(36px, 4vw, 56px)' }}>
              Common <span style={{ background: 'linear-gradient(135deg, #F5A623, #f59e0b)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Questions</span>
            </h2>
          </div>
          <div className="rounded-2xl overflow-hidden" style={{ border: '1px solid #1E2D40' }}>
            {FAQS.map((faq, i) => <FAQItem key={i} {...faq} />)}
          </div>
        </div>
      </section>

      {/* ─── FINAL CTA ─── */}
      <section className="px-4 sm:px-6" style={{ padding: '96px 0' }}>
        <div className="max-w-4xl mx-auto text-center">
          <div className="relative p-12 rounded-3xl overflow-hidden flex flex-col items-center justify-center"
            style={{ background: 'linear-gradient(135deg, rgba(0,201,167,0.2) 0%, rgba(11,17,32,0.8) 100%)', border: '1px solid rgba(0,201,167,0.25)', textAlign: 'center' }}>
            <div className="absolute inset-0 bg-gradient-to-br from-teal-600/10 to-transparent pointer-events-none" />
            <h2 className="font-display font-black text-white mb-4 relative" style={{ fontSize: 'clamp(36px, 4vw, 56px)' }}>
              Ready for a <span className="gradient-text">Spotless Home?</span>
            </h2>
            <p className="text-[#94A3B8] text-lg mb-8 relative">Book your first cleaning in under 2 minutes. No commitment required.</p>
            <a href="tel:+16477087173" id="final-cta"
              className="inline-flex items-center gap-2 px-10 py-4 rounded-[10px] text-xl font-bold shadow-xl relative"
              style={{ background: '#ffffff', color: '#00C9A7', margin: '0 auto', alignItems: 'center' }}>
              <Phone size={22} />
              Call Now: +1 (647) 708-7173
              <ArrowRight size={22} />
            </a>
            <p className="mt-4 text-[#94A3B8] text-sm relative">✓ No credit card required &nbsp;·&nbsp; ✓ Free cancellation &nbsp;·&nbsp; ✓ 100% satisfaction guarantee</p>
          </div>
        </div>
      </section>
    </>
  )
}
