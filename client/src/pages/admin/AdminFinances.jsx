import { Helmet } from 'react-helmet-async'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { MOCK_BOOKINGS, MONTHLY_REVENUE, STATS } from '../../utils/mockData'
import { DollarSign, TrendingUp, Users, ArrowUpRight } from 'lucide-react'

// ADMIN-ONLY PAGE — Commission data is NEVER exposed to customers or cleaners

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) return (
    <div className="glass border border-white/10 p-3 rounded-xl text-sm">
      <p className="text-white font-semibold mb-1">{label}</p>
      {payload.map((p, i) => <p key={i} style={{ color: p.color }}>{p.name}: ${p.value.toLocaleString()}</p>)}
    </div>
  )
  return null
}

export default function AdminFinances() {
  const totalRevenue    = MOCK_BOOKINGS.reduce((s, b) => s + (b.payment?.customerPayment || 0), 0)
  const totalPayout     = MOCK_BOOKINGS.reduce((s, b) => s + (b.payment?.cleanerPayout    || 0), 0)
  const totalCommission = MOCK_BOOKINGS.reduce((s, b) => s + (b.payment?.platformCommission || 0), 0)
  const completedJobs   = MOCK_BOOKINGS.filter(b => b.status === 'completed')

  return (
    <>
      <Helmet><title>Financial Dashboard | Admin | SparkleClean Pro</title></Helmet>
      <div className="space-y-8 animate-fade-in">

        {/* Header with admin-only notice */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-display font-bold text-3xl text-white">Financial Dashboard</h1>
            <p className="text-navy-400 mt-1">Complete revenue & commission breakdown</p>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500/10 border border-amber-500/20">
            <span className="w-2 h-2 rounded-full bg-amber-400" />
            <span className="text-amber-300 text-xs font-medium">Admin Only · Confidential</span>
          </div>
        </div>

        {/* Financial KPIs */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {[
            { label: 'Total Customer Payments', value: totalRevenue,    icon: DollarSign,  color: '#4ade80', bg: 'rgba(74,222,128,0.08)',  desc: 'Gross revenue from all bookings' },
            { label: 'Total Cleaner Payouts',   value: totalPayout,     icon: Users,       color: '#60a5fa', bg: 'rgba(96,165,250,0.08)',  desc: 'Amount paid to cleaners' },
            { label: 'Platform Commission',     value: totalCommission, icon: TrendingUp,  color: '#f59e0b', bg: 'rgba(245,158,11,0.08)', desc: 'Net profit for the platform' },
          ].map((k, i) => {
            const Icon = k.icon
            return (
              <div key={i} className="p-6 rounded-2xl border"
                style={{ background: k.bg, borderColor: k.color + '33' }}>
                <div className="flex items-start justify-between mb-3">
                  <p className="text-navy-400 text-sm font-medium">{k.label}</p>
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: k.bg, border: `1px solid ${k.color}33` }}>
                    <Icon size={18} style={{ color: k.color }} />
                  </div>
                </div>
                <p className="font-display font-black text-4xl text-white mb-1">${k.value.toLocaleString()}</p>
                <p className="text-xs text-navy-500">{k.desc}</p>
              </div>
            )
          })}
        </div>

        {/* Commission margin */}
        <div className="p-6 rounded-2xl glass border border-white/5">
          <h3 className="font-semibold text-white mb-4">Commission Margin</h3>
          <div className="flex items-center gap-4">
            <div className="flex-1 h-4 rounded-full overflow-hidden bg-white/5">
              <div className="h-full rounded-full bg-gradient-to-r from-amber-500 to-amber-400 transition-all duration-1000"
                style={{ width: `${Math.round((totalCommission / totalRevenue) * 100)}%` }} />
            </div>
            <span className="font-display font-bold text-amber-400 text-xl">
              {Math.round((totalCommission / totalRevenue) * 100)}%
            </span>
          </div>
          <div className="flex justify-between mt-2 text-xs text-navy-500">
            <span>Cleaner payouts: {Math.round((totalPayout / totalRevenue) * 100)}%</span>
            <span>Commission: {Math.round((totalCommission / totalRevenue) * 100)}%</span>
          </div>
        </div>

        {/* Monthly revenue bar chart */}
        <div className="p-6 rounded-2xl glass border border-white/5">
          <h2 className="font-display font-semibold text-xl text-white mb-6">Monthly Breakdown</h2>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={MONTHLY_REVENUE} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="month" stroke="#64748b" tick={{ fill: '#64748b', fontSize: 12 }} />
              <YAxis stroke="#64748b" tick={{ fill: '#64748b', fontSize: 12 }} tickFormatter={v => `$${v}`} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ color: '#94a3b8', fontSize: 12, paddingTop: 16 }} />
              <Bar dataKey="revenue"    name="Revenue"    fill="#0d9488" radius={[4,4,0,0]} />
              <Bar dataKey="commission" name="Commission" fill="#f59e0b" radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Per-booking breakdown — ADMIN ONLY */}
        <div className="p-6 rounded-2xl glass border border-white/5">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display font-semibold text-xl text-white">Per-Booking Breakdown</h2>
            <span className="text-xs px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">Admin Only</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/5">
                  {['Booking','Customer','Service','Customer Paid','Cleaner Payout','Platform Commission','Net Margin'].map(h => (
                    <th key={h} className="text-left pb-3 text-navy-400 font-medium pr-4 whitespace-nowrap text-xs">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {MOCK_BOOKINGS.map(b => {
                  const margin = Math.round((b.payment.platformCommission / b.payment.customerPayment) * 100)
                  return (
                    <tr key={b.id} className="hover:bg-white/2 transition-colors">
                      <td className="py-4 pr-4 font-mono text-xs text-navy-500">#{b.id}</td>
                      <td className="py-4 pr-4 text-white font-medium whitespace-nowrap">{b.customerName}</td>
                      <td className="py-4 pr-4 text-navy-300 whitespace-nowrap">{b.service}</td>
                      <td className="py-4 pr-4 text-green-400 font-semibold">${b.payment.customerPayment}</td>
                      <td className="py-4 pr-4 text-blue-400 font-semibold">${b.payment.cleanerPayout}</td>
                      <td className="py-4 pr-4 text-amber-400 font-semibold">${b.payment.platformCommission}</td>
                      <td className="py-4">
                        <div className="flex items-center gap-2">
                          <div className="w-16 h-1.5 rounded-full bg-white/10 overflow-hidden">
                            <div className="h-full bg-amber-400 rounded-full" style={{ width: `${margin}%` }} />
                          </div>
                          <span className="text-amber-300 font-medium">{margin}%</span>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
              <tfoot className="border-t-2 border-teal-500/20">
                <tr>
                  <td colSpan={3} className="pt-4 text-navy-400 font-semibold text-sm">Totals</td>
                  <td className="pt-4 text-green-400 font-bold">${totalRevenue}</td>
                  <td className="pt-4 text-blue-400 font-bold">${totalPayout}</td>
                  <td className="pt-4 text-amber-400 font-bold">${totalCommission}</td>
                  <td className="pt-4 text-amber-300 font-bold">{Math.round((totalCommission/totalRevenue)*100)}%</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </div>
    </>
  )
}
