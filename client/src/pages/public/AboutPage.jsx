import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { Shield, Heart, Star, Users, ArrowRight } from 'lucide-react'

const VALUES = [
  { icon: Shield, title: 'Trust & Safety',     desc: 'Every cleaner is background-checked, insured, and professionally trained. Your home is in safe hands.' },
  { icon: Heart,  title: 'Care & Respect',      desc: 'We treat every home as if it were our own — with care, attention to detail, and genuine respect.' },
  { icon: Star,   title: 'Excellence Always',   desc: 'We never cut corners. Our cleaners are trained to the highest standards and held accountable for results.' },
  { icon: Users,  title: 'Community First',     desc: 'We\'re a local Toronto business. We hire local, pay fairly, and give back to our community.' },
]

const TRUST_BADGES = [
  { label: 'Fully Insured',           icon: '🛡️' },
  { label: 'Background Checked',      icon: '✅' },
  { label: 'Eco-Friendly Products',   icon: '🌿' },
  { label: '100% Satisfaction',       icon: '⭐' },
  { label: 'Trained Professionals',   icon: '🏆' },
  { label: 'No Lock-In Contracts',    icon: '🤝' },
]

export default function AboutPage() {
  return (
    <>
      <Helmet>
        <title>About SparkleCleen Pro | Toronto's Trusted Cleaners</title>
        <meta name="description" content="Learn about SparkleCleen Pro — Toronto's most trusted professional cleaning company. Our story, mission, values, and the team behind spotless homes." />
      </Helmet>

      {/* Hero */}
      <section className="relative pt-36 pb-24 px-4 sm:px-6 hero-gradient overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-teal-600/8 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-5xl mx-auto relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-teal-400 text-sm font-semibold uppercase tracking-widest">Our Story</span>
              <h1 className="font-display font-black text-5xl sm:text-6xl text-white mt-4 mb-6 leading-tight">
                We're On a Mission to Make<br /><span className="gradient-text">Toronto Shine</span>
              </h1>
              <p className="text-navy-300 leading-relaxed mb-4">
                SparkleCleen Pro was founded in 2023 by a small team of cleaning professionals who believed Toronto deserved better. Not just cleaner homes — but a cleaning experience built on trust, transparency, and genuine care.
              </p>
              <p className="text-navy-400 leading-relaxed mb-8">
                What started as a single cleaner serving Downtown Toronto has grown into a team of certified professionals serving clients across the GTA. We're proud of every 5-star review, every returned deposit, and every Airbnb that earns a "spotless" mention.
              </p>
              <Link to="/book" className="btn-gradient inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white">
                Book Your First Clean <ArrowRight size={16} />
              </Link>
            </div>
            {/* Story visual */}
            <div className="relative flex items-center justify-center">
              <div className="relative w-full max-w-sm">
                <div className="absolute inset-0 bg-teal-500/10 rounded-3xl blur-2xl" />
                <div className="relative p-8 rounded-3xl glass border border-teal-500/20 space-y-4">
                  {[
                    { year: '2023', event: 'Founded in Toronto, ON' },
                    { year: '2024', event: 'Reached 200+ happy clients' },
                    { year: '2025', event: 'Expanded to 5+ GTA cities' },
                    { year: '2026', event: '500+ clients, 3 cleaners, growing!' },
                  ].map((m, i) => (
                    <div key={i} className="flex items-start gap-4">
                      <div className="w-16 shrink-0 text-teal-400 font-bold text-sm font-display">{m.year}</div>
                      <div className="flex-1">
                        <div className="h-px bg-white/10 mt-2.5 mb-2" />
                        <p className="text-navy-200 text-sm">{m.event}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 px-4 sm:px-6" style={{ background: 'rgba(13,148,136,0.03)' }}>
        <div className="max-w-3xl mx-auto text-center">
          <span className="text-teal-400 text-sm font-semibold uppercase tracking-widest">Our Mission</span>
          <blockquote className="font-display font-bold text-3xl sm:text-4xl text-white mt-6 leading-tight">
            "To deliver a cleaning experience so good, our clients never have to think twice about who to call."
          </blockquote>
          <p className="text-navy-400 mt-6 leading-relaxed">
            We believe clean spaces create better lives. Cleaner homes reduce stress, improve health, and create a sense of calm. Our mission is to make professional-grade cleaning accessible, reliable, and genuinely enjoyable to book.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-teal-400 text-sm font-semibold uppercase tracking-widest">What We Stand For</span>
            <h2 className="font-display font-bold text-4xl text-white mt-3">Our Core Values</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {VALUES.map((v, i) => {
              const Icon = v.icon
              return (
                <div key={i} className="p-8 rounded-2xl glass border border-white/5 hover:border-teal-500/20 transition-all flex gap-5">
                  <div className="w-12 h-12 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center shrink-0">
                    <Icon size={22} className="text-teal-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white text-lg mb-2">{v.title}</h3>
                    <p className="text-navy-400 text-sm leading-relaxed">{v.desc}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Trust indicators */}
      <section className="py-16 px-4 sm:px-6" style={{ background: 'rgba(13,148,136,0.03)' }}>
        <div className="max-w-5xl mx-auto">
          <h2 className="font-display font-bold text-3xl text-white text-center mb-10">Why Clients Trust Us</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {TRUST_BADGES.map((b, i) => (
              <div key={i} className="flex items-center gap-3 p-5 rounded-2xl glass border border-white/5 hover:border-teal-500/20 transition-all">
                <span className="text-3xl">{b.icon}</span>
                <span className="text-white font-medium text-sm">{b.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center p-10 rounded-3xl"
          style={{ background: 'linear-gradient(135deg, rgba(13,148,136,0.15) 0%, rgba(15,23,42,0.8) 100%)', border: '1px solid rgba(13,148,136,0.2)' }}>
          <h2 className="font-display font-bold text-3xl text-white mb-3">Ready to Experience the Difference?</h2>
          <p className="text-navy-400 mb-6">Join 500+ happy Toronto clients who trust SparkleCleen Pro.</p>
          <Link to="/book" className="btn-gradient inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-white">
            Book Your Clean <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  )
}
