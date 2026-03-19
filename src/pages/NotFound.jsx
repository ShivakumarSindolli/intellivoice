import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Zap, ArrowLeft, Home, LayoutDashboard, FileText, DollarSign } from 'lucide-react'

const quickLinks = [
  { icon: Home,          label: 'Home',      to: '/',          desc: 'Back to landing page' },
  { icon: LayoutDashboard, label: 'Dashboard', to: '/dashboard', desc: 'Open your workspace' },
  { icon: FileText,      label: 'Docs',       to: '/docs',      desc: 'Developer documentation' },
  { icon: DollarSign,    label: 'Pricing',    to: '/pricing',   desc: 'See our plans' },
]

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0b1220] flex flex-col items-center justify-center px-6 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-blue-600/8 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[300px] bg-violet-600/6 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute inset-0 opacity-[0.025]"
        style={{ backgroundImage: 'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)', backgroundSize: '44px 44px' }} />

      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
        className="relative text-center max-w-lg w-full">
        <Link to="/" className="inline-flex items-center gap-2 mb-12">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center">
            <Zap size={15} className="text-white" />
          </div>
          <span className="font-bold text-white">IntelliVoice<span className="text-blue-400"> AI</span></span>
        </Link>

        <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }} className="mb-6">
          <div className="text-[110px] font-black leading-none bg-gradient-to-b from-white/20 to-white/5 bg-clip-text text-transparent select-none">404</div>
        </motion.div>

        <h1 className="text-2xl font-bold text-white mb-3">Page not found</h1>
        <p className="text-slate-400 mb-10 leading-relaxed text-sm max-w-sm mx-auto">
          The page you're looking for doesn't exist or has been moved. Here are some helpful links.
        </p>

        <div className="grid grid-cols-3 gap-3 mb-8 text-left">
          {quickLinks.map(({ icon: Icon, label, to, desc }) => (
            <Link key={to} to={to}
              className="bg-[#111827] border border-white/8 hover:border-blue-500/30 hover:bg-blue-500/5 rounded-2xl p-3.5 transition-all group">
              <div className="w-7 h-7 rounded-lg bg-white/5 group-hover:bg-blue-500/15 flex items-center justify-center mb-2.5 transition-colors">
                <Icon size={13} className="text-slate-400 group-hover:text-blue-400 transition-colors" />
              </div>
              <div className="text-xs font-semibold text-white mb-0.5">{label}</div>
              <div className="text-[10px] text-slate-600">{desc}</div>
            </Link>
          ))}
        </div>

        <Link to="/">
          <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
            className="inline-flex items-center gap-2 text-slate-400 hover:text-white font-medium text-sm transition-colors">
            <ArrowLeft size={14} /> Back to homepage
          </motion.button>
        </Link>
      </motion.div>
    </div>
  )
}
