import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Zap } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export default function CTASection({ onGetStarted }) {
  const navigate = useNavigate()
  const handleStart = onGetStarted || (() => navigate('/dashboard'))
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-950/40 via-[#0b1220] to-violet-950/30" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-blue-600/15 rounded-full blur-[100px]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[300px] bg-violet-600/10 rounded-full blur-[80px]" />

      {/* Grid */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: 'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }}
      />

      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-1.5 mb-8">
            <Zap size={12} className="text-blue-400" />
            <span className="text-blue-400 text-xs font-medium tracking-wider uppercase">Get Started Today</span>
          </div>

          <h2 className="text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Ready to transform{' '}
            <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-400 bg-clip-text text-transparent">
              conversations
            </span>
            {' '}with AI?
          </h2>

          <p className="text-xl text-slate-400 mb-12 max-w-2xl mx-auto leading-relaxed">
            Build multilingual conversational workflows with real-time insights. Start free, scale as you grow.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(59,130,246,0.5)' }}
              whileTap={{ scale: 0.97 }}
              onClick={handleStart}
              className="flex items-center gap-3 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-cyan-500 text-white font-bold px-10 py-4 rounded-xl shadow-xl shadow-blue-500/30 transition-all duration-200 text-lg"
            >
              Get Started Now
              <ArrowRight size={20} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate('/docs')}
              className="flex items-center gap-2 text-slate-300 hover:text-white font-semibold px-8 py-4 rounded-xl border border-white/10 hover:border-white/20 hover:bg-white/5 transition-all duration-200"
            >
              Read the Docs
            </motion.button>
          </div>

          <div className="mt-12 flex items-center justify-center gap-8 text-sm text-slate-600">
            <span>✓ Free to start</span>
            <span>✓ No credit card required</span>
            <span>✓ Open source friendly</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
