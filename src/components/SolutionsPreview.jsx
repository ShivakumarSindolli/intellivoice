import React from 'react'
import { motion } from 'framer-motion'
import { Heart, DollarSign, ArrowRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const cards = [
  {
    icon: Heart,
    title: 'Healthcare',
    color: 'text-red-400',
    border: 'border-red-500/25',
    bg: 'bg-red-500/10',
    gradient: 'from-red-500/12 to-transparent',
    metrics: [
      { val: '95%', label: 'Field accuracy' },
      { val: '60%', label: 'Docs time saved' },
      { val: '16+', label: 'Extracted fields' },
    ],
    usecases: ['Patient intake in Kannada / Hindi', 'ASHA worker data capture', 'Tele-health transcription', 'Risk indicator auto-flagging'],
  },
  {
    icon: DollarSign,
    title: 'Financial services',
    color: 'text-green-400',
    border: 'border-green-500/25',
    bg: 'bg-green-500/10',
    gradient: 'from-green-500/12 to-transparent',
    metrics: [
      { val: '88%', label: 'Call resolution' },
      { val: '3x', label: 'Agent throughput' },
      { val: '16+', label: 'Extracted fields' },
    ],
    usecases: ['Payment recovery calls', 'KYC voice verification', 'Loan confirmation automation', 'Customer sentiment capture'],
  },
]

export default function SolutionsPreview() {
  const navigate = useNavigate()
  return (
    <section className="py-24 relative">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-green-600/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/20 rounded-full px-4 py-1.5 mb-5">
            <span className="text-green-400 text-xs font-semibold tracking-wider uppercase">Industry solutions</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            One platform,{' '}
            <span className="bg-gradient-to-r from-green-400 to-cyan-400 bg-clip-text text-transparent">
              every domain
            </span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            The same pipeline dynamically adapts its extraction schema — switch between healthcare and finance with a single config change.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6 mb-10">
          {cards.map((card, i) => (
            <motion.div key={card.title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className={`bg-gradient-to-br ${card.gradient} bg-[#111827] border ${card.border} rounded-2xl p-6 hover:border-opacity-60 transition-all`}>
              <div className="flex items-center gap-3 mb-5">
                <div className={`w-10 h-10 rounded-xl ${card.bg} border ${card.border} flex items-center justify-center`}>
                  <card.icon size={18} className={card.color} />
                </div>
                <span className="text-lg font-bold text-white">{card.title}</span>
              </div>

              {/* Metrics */}
              <div className="flex gap-4 mb-6">
                {card.metrics.map(m => (
                  <div key={m.label}>
                    <div className={`text-xl font-bold ${card.color}`}>{m.val}</div>
                    <div className="text-xs text-slate-500">{m.label}</div>
                  </div>
                ))}
              </div>

              {/* Use cases */}
              <div className="space-y-2.5">
                {card.usecases.map(uc => (
                  <div key={uc} className="flex items-center gap-2.5 text-sm text-slate-400">
                    <div className={`w-1.5 h-1.5 rounded-full ${card.bg} border ${card.border} flex-shrink-0`} />
                    {uc}
                  </div>
                ))}
              </div>

              <button onClick={() => navigate('/solutions')}
                className={`mt-5 flex items-center gap-1.5 text-sm font-semibold ${card.color} hover:opacity-80 transition-opacity`}>
                Explore {card.title.toLowerCase()} features <ArrowRight size={14} />
              </button>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
            onClick={() => navigate('/solutions')}
            className="inline-flex items-center gap-2 bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 text-white font-semibold px-7 py-3.5 rounded-xl transition-all duration-200">
            View all solutions <ArrowRight size={15} />
          </motion.button>
        </div>
      </div>
    </section>
  )
}
