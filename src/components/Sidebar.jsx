import React from 'react'
import { motion } from 'framer-motion'
import { Home, MessageSquare, FileText, Clock, BarChart3, Settings, Zap, ExternalLink, Heart, DollarSign } from 'lucide-react'
import { Link } from 'react-router-dom'

const navItems = [
  { icon: Home,          label: 'Home',         tab: 'home' },
  { icon: MessageSquare, label: 'Conversation',  tab: 'conversation' },
  { icon: FileText,      label: 'Reports',       tab: 'reports' },
  { icon: Clock,         label: 'History',       tab: 'history' },
  { icon: BarChart3,     label: 'Analytics',     tab: 'analytics' },
  { icon: Settings,      label: 'Settings',      tab: 'settings' },
]

export default function Sidebar({ activeTab, setActiveTab, domain }) {
  return (
    <motion.aside
      initial={{ x: -60, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="w-16 lg:w-56 bg-[#0f172a] border-r border-white/5 flex flex-col h-full"
    >
      {/* Logo */}
      <div className="px-4 py-5 border-b border-white/5">
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center flex-shrink-0 shadow-lg shadow-blue-500/25">
            <Zap size={14} className="text-white" />
          </div>
          <span className="hidden lg:block font-bold text-white text-sm tracking-tight">
            IntelliVoice<span className="text-blue-400"> AI</span>
          </span>
        </Link>
      </div>

      {/* Domain indicator */}
      <div className="hidden lg:block px-4 py-3 border-b border-white/5">
        <div className="text-[10px] text-slate-600 uppercase tracking-wider mb-1.5">Active domain</div>
        <div className={`flex items-center gap-2 text-xs font-semibold px-2.5 py-1.5 rounded-lg border ${
          domain === 'healthcare'
            ? 'bg-red-500/10 text-red-400 border-red-500/20'
            : 'bg-green-500/10 text-green-400 border-green-500/20'
        }`}>
          {domain === 'healthcare' ? <Heart size={11} /> : <DollarSign size={11} />}
          {domain === 'healthcare' ? 'Healthcare' : 'Finance'}
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-2 py-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = activeTab === item.tab || (activeTab === 'conversation' && item.tab === 'conversation')
          return (
            <motion.button
              key={item.label}
              whileHover={{ x: 2 }}
              onClick={() => item.tab === 'home' ? null : setActiveTab(item.tab)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 ${
                isActive
                  ? 'bg-blue-500/15 text-blue-400 border border-blue-500/20'
                  : 'text-slate-500 hover:text-slate-300 hover:bg-white/5'
              }`}
            >
              {item.tab === 'home' ? (
                <Link to="/" className="flex items-center gap-3 w-full">
                  <item.icon size={17} className="flex-shrink-0" />
                  <span className="hidden lg:block">{item.label}</span>
                </Link>
              ) : (
                <>
                  <item.icon size={17} className="flex-shrink-0" />
                  <span className="hidden lg:block">{item.label}</span>
                </>
              )}
            </motion.button>
          )
        })}
      </nav>

      {/* Quick links */}
      <div className="hidden lg:block px-4 py-3 border-t border-white/5 space-y-1">
        {[
          { label: 'Solutions', to: '/solutions' },
          { label: 'Pricing', to: '/pricing' },
        ].map(l => (
          <Link key={l.label} to={l.to}
            className="flex items-center justify-between text-xs text-slate-600 hover:text-slate-400 transition-colors py-1">
            {l.label}
            <ExternalLink size={10} />
          </Link>
        ))}
      </div>

      {/* Bottom User */}
      <div className="px-3 py-4 border-t border-white/5">
        <div className="flex items-center gap-2.5 px-1">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-500 to-violet-500 flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
            R
          </div>
          <div className="hidden lg:block">
            <div className="text-xs font-medium text-white">Ravi Kumar</div>
            <div className="text-xs text-slate-500">Admin · Healthcare</div>
          </div>
        </div>
      </div>
    </motion.aside>
  )
}
