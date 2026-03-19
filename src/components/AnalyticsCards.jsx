import React from 'react'
import { motion } from 'framer-motion'
import { TrendingUp, Users, Clock, CheckCircle } from 'lucide-react'

const metrics = [
  { icon: Users, label: 'Total Sessions', value: '12,847', change: '+18%', positive: true },
  { icon: CheckCircle, label: 'Accuracy Rate', value: '92.4%', change: '+2.1%', positive: true },
  { icon: Clock, label: 'Avg Session Time', value: '4m 32s', change: '-12s', positive: true },
  { icon: TrendingUp, label: 'Extractions/Day', value: '3,291', change: '+24%', positive: true },
]

const chartBars = [40, 65, 45, 80, 60, 90, 70, 85, 55, 95, 75, 88]
const symptoms = [
  { label: 'Fever', pct: 78 },
  { label: 'Cough', pct: 62 },
  { label: 'Headache', pct: 45 },
  { label: 'Fatigue', pct: 38 },
]

export default function AnalyticsCards() {
  return (
    <section id="analytics" className="py-24 relative">
      <div className="absolute top-0 right-1/4 w-[500px] h-[400px] bg-violet-600/6 rounded-full blur-[100px] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 rounded-full px-4 py-1.5 mb-6">
            <TrendingUp size={12} className="text-orange-400" />
            <span className="text-orange-400 text-xs font-medium tracking-wider uppercase">Analytics</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Enterprise-grade{' '}
            <span className="bg-gradient-to-r from-orange-400 to-pink-400 bg-clip-text text-transparent">
              analytics
            </span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Monitor performance, track extraction quality, and optimize your conversational AI workflows.
          </p>
        </motion.div>

        {/* Top Metric Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {metrics.map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -3 }}
              className="bg-[#111827] border border-white/8 rounded-2xl p-5"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="w-8 h-8 bg-white/5 rounded-lg flex items-center justify-center">
                  <m.icon size={15} className="text-slate-400" />
                </div>
                <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                  m.positive ? 'text-green-400 bg-green-400/10' : 'text-red-400 bg-red-400/10'
                }`}>{m.change}</span>
              </div>
              <div className="text-2xl font-bold text-white">{m.value}</div>
              <div className="text-xs text-slate-500 mt-0.5">{m.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Charts Row */}
        <div className="grid lg:grid-cols-2 gap-5">
          {/* Bar Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-[#111827] border border-white/8 rounded-2xl p-5"
          >
            <div className="flex items-center justify-between mb-5">
              <div>
                <div className="font-semibold text-white text-sm">Daily Interaction Trend</div>
                <div className="text-xs text-slate-500 mt-0.5">Last 12 days</div>
              </div>
              <select className="text-xs bg-white/5 border border-white/8 rounded-lg px-2 py-1 text-slate-400">
                <option>Last 12 days</option>
              </select>
            </div>
            <div className="flex items-end gap-1.5 h-24">
              {chartBars.map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ height: 0 }}
                  whileInView={{ height: `${h}%` }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05, duration: 0.5 }}
                  className="flex-1 bg-gradient-to-t from-blue-600 to-blue-400/60 rounded-t-md"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
            <div className="flex justify-between mt-2">
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map(d => (
                <span key={d} className="text-[9px] text-slate-600">{d}</span>
              ))}
            </div>
          </motion.div>

          {/* Top Symptoms */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-[#111827] border border-white/8 rounded-2xl p-5"
          >
            <div className="font-semibold text-white text-sm mb-1">Most Common Extractions</div>
            <div className="text-xs text-slate-500 mb-5">Healthcare use case</div>
            <div className="space-y-4">
              {symptoms.map((s, i) => (
                <div key={s.label}>
                  <div className="flex justify-between mb-1.5">
                    <span className="text-xs text-slate-400">{s.label}</span>
                    <span className="text-xs text-slate-400">{s.pct}%</span>
                  </div>
                  <div className="w-full bg-slate-800 rounded-full h-1.5">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${s.pct}%` }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 + 0.3, duration: 0.7 }}
                      className="h-1.5 rounded-full bg-gradient-to-r from-violet-500 to-blue-500"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
