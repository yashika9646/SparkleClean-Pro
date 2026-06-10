import { Shield, Leaf, Award, CheckCircle } from 'lucide-react'

export default function TrustBar() {
  const trustItems = [
    { icon: Shield, label: 'Fully Insured & Bonded', sub: 'Up to $2M Coverage' },
    { icon: Leaf, label: 'Eco-Friendly Certified', sub: '100% Non-Toxic' },
    { icon: Award, label: 'BBB Accredited', sub: 'A+ Rating' },
    { icon: CheckCircle, label: 'Vetted Professionals', sub: 'Background Checked' }
  ]

  return (
    <div className="w-full border-y border-white/5 bg-slate-900/50 py-8 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {trustItems.map((item, idx) => {
            const Icon = item.icon
            return (
              <div key={idx} className="flex flex-col items-center justify-center text-center group">
                <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-3 group-hover:bg-teal-500/10 group-hover:border-teal-500/30 transition-all duration-300">
                  <Icon size={20} className="text-navy-400 group-hover:text-teal-400 transition-colors" />
                </div>
                <h4 className="text-white font-semibold text-sm tracking-wide">{item.label}</h4>
                <p className="text-teal-400 text-xs font-medium mt-1">{item.sub}</p>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
