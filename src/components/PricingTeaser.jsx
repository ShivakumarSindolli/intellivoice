import React from 'react'
import { motion } from 'framer-motion'
import { Check, ArrowRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const highlights = [
  '14-day free trial — no credit card',
  'Kannada + Hindi + English + Code-mixed',
  'Healthcare and Finance domains',
  'On-premise enterprise option',
]

export default function PricingTeaser() {
  const navigate = useNavigate()
  return (
    <section className="py-16 relative">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="bg-gradient-to-br from-blue-500/8 via-[#111827] to-violet-500/8 border border-white/8 rounded-2xl p-8 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div>
            <div className="text-xs text-blue-400 font-semibold uppercase tracking-wider mb-3">Pricing</div>
            <h3 className="text-2xl font-bold text-white mb-4">Plans from ₹12,999/month</h3>
            <div className="grid sm:grid-cols-2 gap-2">
              {highlights.map(h => (
                <div key={h} className="flex items-center gap-2 text-sm text-slate-400">
                  <Check size={13} className="text-green-400 flex-shrink-0" />
                  {h}
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-3 flex-shrink-0">
            <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
              onClick={() => navigate('/pricing')}
              className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-cyan-500 text-white font-semibold px-7 py-3.5 rounded-xl shadow-xl shadow-blue-500/25 transition-all whitespace-nowrap">
              See all plans <ArrowRight size={15} />
            </motion.button>
            <button onClick={() => navigate('/contact')}
              className="text-sm text-center text-slate-500 hover:text-white transition-colors">
              Talk to sales →
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
