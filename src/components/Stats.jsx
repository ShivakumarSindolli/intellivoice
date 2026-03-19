import React from 'react'
import { motion } from 'framer-motion'
import { Globe, Zap, Target, PhoneCall, GitBranch, Shield } from 'lucide-react'

const stats = [
  {
    icon: Globe,
    value: '3+',
    label: 'Indic Languages',
    sub: 'Kannada · Hindi · English + Code-Mixed',
    color: 'from-orange-500 to-amber-500',
    glow: 'shadow-orange-500/15',
    ref: 'PS §3.2',
  },
  {
    icon: Zap,
    value: '<200ms',
    label: 'ASR Latency',
    sub: 'Real-time transcription pipeline',
    color: 'from-blue-500 to-cyan-500',
    glow: 'shadow-blue-500/15',
    ref: 'PS §6',
  },
  {
    icon: Target,
    value: '92%',
    label: 'Extraction Accuracy',
    sub: 'Structured field precision',
    color: 'from-violet-500 to-purple-500',
    glow: 'shadow-violet-500/15',
    ref: 'PS §6',
  },
  {
    icon: PhoneCall,
    value: '2-Way',
    label: 'Live + Outbound Calls',
    sub: 'Automated outbound handling',
    color: 'from-green-500 to-emerald-500',
    glow: 'shadow-green-500/15',
    ref: 'PS §3.1',
  },
  {
    icon: GitBranch,
    value: '2',
    label: 'Domain Schemas',
    sub: 'Healthcare · Finance / Survey',
    color: 'from-cyan-500 to-blue-500',
    glow: 'shadow-cyan-500/15',
    ref: 'PS §4',
  },
  {
    icon: Shield,
    value: '4-Stage',
    label: 'Full Pipeline',
    sub: 'ASR → LLM → Extract → TTS',
    color: 'from-pink-500 to-rose-500',
    glow: 'shadow-pink-500/15',
    ref: 'PS §5',
  },
]

const impactPoints = [
  'Reduced documentation burden',
  'Automated conversational workflows',
  'Improved structured data capture',
  'Enhanced longitudinal tracking',
  'Faster operational decision-making',
  'Inclusive multilingual access',
]

export default function Stats() {
  return (
    <section className="py-20 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-950/8 to-transparent pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6">

        {/* Stat Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-14">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -4, scale: 1.02 }}
              className={`relative bg-[#111827] border border-white/8 rounded-2xl p-5 shadow-xl ${stat.glow} overflow-hidden group cursor-default`}
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: 'radial-gradient(circle at 50% 0%, rgba(59,130,246,0.05), transparent 60%)' }}
              />
              <div className="flex items-start justify-between mb-3">
                <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-lg`}>
                  <stat.icon size={16} className="text-white" />
                </div>
                <span className="text-[9px] font-mono text-slate-600 bg-white/5 border border-white/5 rounded px-1.5 py-0.5">{stat.ref}</span>
              </div>
              <div className="text-2xl font-bold text-white mb-0.5">{stat.value}</div>
              <div className="text-xs font-semibold text-slate-200 mb-1">{stat.label}</div>
              <div className="text-[10px] text-slate-500">{stat.sub}</div>
            </motion.div>
          ))}
        </div>

        {/* Expected Impact Strip — directly from PS §7 */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-blue-500/5 via-violet-500/5 to-blue-500/5 border border-white/8 rounded-2xl p-6"
        >
          <div className="text-xs text-slate-500 uppercase tracking-widest mb-4 font-medium">Expected Impact · PS §7</div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {impactPoints.map((point, i) => (
              <motion.div
                key={point}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="flex items-center gap-2 text-sm text-slate-300"
              >
                <div className="w-1.5 h-1.5 bg-blue-400 rounded-full flex-shrink-0" />
                {point}
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  )
}
