import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowLeft, Zap, TrendingUp, Users, CheckCircle, Clock, Download, Filter,
         Globe, Heart, DollarSign, BarChart3, Activity, PieChart } from 'lucide-react'

const DAYS = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun','Mon','Tue','Wed','Thu','Fri']
const datasets = {
  healthcare: [42, 68, 51, 83, 60, 90, 72, 88, 55, 97, 75, 93],
  finance:    [28, 45, 35, 61, 48, 70, 52, 67, 44, 78, 59, 74],
  all:        [70, 113, 86, 144, 108, 160, 124, 155, 99, 175, 134, 167],
}
const MAX = { healthcare: 100, finance: 80, all: 180 }

const langData = [
  { lang: 'English', pct: 38, color: 'bg-blue-500', sessions: 4882 },
  { lang: 'Kannada', pct: 31, color: 'bg-orange-500', sessions: 3982 },
  { lang: 'Hindi',   pct: 19, color: 'bg-green-500',  sessions: 2441 },
  { lang: 'Code-Mix', pct: 12, color: 'bg-violet-500', sessions: 1542 },
]

const intentData = [
  { label: 'Symptom Report', pct: 44, color: 'from-red-500 to-orange-500' },
  { label: 'Follow-up',      pct: 22, color: 'from-blue-500 to-cyan-500' },
  { label: 'Payment Query',  pct: 18, color: 'from-green-500 to-emerald-500' },
  { label: 'KYC / Verify',   pct: 16, color: 'from-violet-500 to-purple-500' },
]

const recentSessions = [
  { id: '#4821', name: 'Ravi Kumar',      lang: 'KN+EN', intent: 'Symptom Report',    risk: 'Medium', domain: 'healthcare', time: '2m ago',  conf: 92 },
  { id: '#7234', name: 'Loan A/C 9876',   lang: 'HI+EN', intent: 'Payment Recovery',  risk: 'High',   domain: 'finance',    time: '18m ago', conf: 88 },
  { id: '#4820', name: 'Priya Sharma',    lang: 'EN',    intent: 'Follow-up',         risk: 'Low',    domain: 'healthcare', time: '34m ago', conf: 95 },
  { id: '#7220', name: 'Deepa S.',        lang: 'KN',    intent: 'Immunization',      risk: 'Low',    domain: 'healthcare', time: '1h ago',  conf: 91 },
  { id: '#7210', name: 'Arun Finance',    lang: 'HI',    intent: 'KYC Verification',  risk: 'Medium', domain: 'finance',    time: '2h ago',  conf: 86 },
]

function Chip({ domain }) {
  return domain === 'healthcare'
    ? <span className="text-[10px] bg-red-500/15 text-red-400 border border-red-500/20 rounded-full px-2 py-0.5">🏥 Health</span>
    : <span className="text-[10px] bg-green-500/15 text-green-400 border border-green-500/20 rounded-full px-2 py-0.5">💰 Finance</span>
}

function RiskBadge({ risk }) {
  const map = { High: 'bg-red-500/15 text-red-400 border-red-500/20', Medium: 'bg-orange-500/15 text-orange-400 border-orange-500/20', Low: 'bg-green-500/15 text-green-400 border-green-500/20' }
  return <span className={`text-[10px] border rounded-full px-2 py-0.5 font-medium ${map[risk]}`}>{risk}</span>
}

export default function Analytics() {
  const [domain, setDomain] = useState('all')
  const [hoverBar, setHoverBar] = useState(null)
  const bars = datasets[domain]
  const maxVal = MAX[domain]

  const metrics = [
    { icon: Users,       label: 'Total Sessions',   value: '12,847', change: '+18%',  color: 'text-blue-400',   bg: 'bg-blue-500/10 border-blue-500/20' },
    { icon: CheckCircle, label: 'Accuracy Rate',     value: '92.4%',  change: '+2.1%', color: 'text-green-400',  bg: 'bg-green-500/10 border-green-500/20' },
    { icon: Clock,       label: 'Avg Session Time',  value: '4m 32s', change: '-12s',  color: 'text-cyan-400',   bg: 'bg-cyan-500/10 border-cyan-500/20' },
    { icon: TrendingUp,  label: 'Extractions / Day', value: '3,291',  change: '+24%',  color: 'text-violet-400', bg: 'bg-violet-500/10 border-violet-500/20' },
  ]

  return (
    <div className="min-h-screen bg-[#0b1220]">
      {/* Topbar */}
      <div className="sticky top-0 z-10 bg-[#0f172a]/90 backdrop-blur-xl border-b border-white/5 px-6 py-3.5 flex items-center gap-4">
        <Link to="/" className="flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors text-sm">
          <ArrowLeft size={14} /> Back
        </Link>
        <div className="w-px h-4 bg-white/10" />
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center">
            <Zap size={12} className="text-white" />
          </div>
          <span className="font-bold text-white text-sm">Analytics <span className="text-orange-400">Dashboard</span></span>
        </div>

        {/* Domain filter */}
        <div className="ml-auto flex items-center gap-1 bg-[#111827] border border-white/8 rounded-xl p-1">
          {[['all','All','text-slate-300'], ['healthcare','Healthcare','text-red-400'], ['finance','Finance','text-green-400']].map(([val, lbl, tc]) => (
            <button key={val} onClick={() => setDomain(val)}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${domain === val ? `${tc} bg-white/8 border border-white/10` : 'text-slate-500 hover:text-slate-300'}`}>
              {val === 'healthcare' && <Heart size={11} />}
              {val === 'finance' && <DollarSign size={11} />}
              {val === 'all' && <Globe size={11} />}
              {lbl}
            </button>
          ))}
        </div>

        <button className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white bg-white/5 border border-white/8 rounded-xl px-3 py-1.5 transition-all">
          <Download size={12} /> Export
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8 space-y-6">

        {/* Metric cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {metrics.map((m, i) => (
            <motion.div key={m.label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }} whileHover={{ y: -3 }}
              className={`${m.bg} border rounded-2xl p-5`}>
              <div className="flex items-center justify-between mb-3">
                <m.icon size={16} className={m.color} />
                <span className="text-xs font-medium text-green-400 bg-green-400/10 border border-green-400/15 rounded-full px-2 py-0.5">{m.change}</span>
              </div>
              <div className="text-2xl font-bold text-white">{m.value}</div>
              <div className="text-xs text-slate-500 mt-0.5">{m.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Main charts row */}
        <div className="grid lg:grid-cols-[1fr_300px] gap-5">

          {/* Bar chart */}
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
            className="bg-[#111827] border border-white/8 rounded-2xl p-5">
            <div className="flex items-center justify-between mb-6">
              <div>
                <div className="font-semibold text-white">Daily Interaction Trend</div>
                <div className="text-xs text-slate-500 mt-0.5">Sessions processed per day · last 12 days</div>
              </div>
              <div className="flex items-center gap-3 text-xs text-slate-500">
                <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-blue-500" />Sessions</div>
              </div>
            </div>

            {/* Chart */}
            <div className="relative">
              {/* Y-axis guides */}
              <div className="absolute inset-0 flex flex-col justify-between pb-6 pointer-events-none">
                {[100, 75, 50, 25, 0].map(pct => (
                  <div key={pct} className="flex items-center gap-2">
                    <span className="text-[9px] text-slate-700 w-6 text-right">{Math.round(maxVal * pct / 100)}</span>
                    <div className="flex-1 border-t border-white/[0.04]" />
                  </div>
                ))}
              </div>

              <div className="pl-8 flex items-end gap-2 h-36">
                {bars.map((h, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1 group"
                    onMouseEnter={() => setHoverBar(i)} onMouseLeave={() => setHoverBar(null)}>
                    <AnimatePresence>
                      {hoverBar === i && (
                        <motion.div initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                          className="bg-[#1e293b] border border-white/10 rounded-lg px-2 py-1 text-[10px] text-white font-semibold whitespace-nowrap">
                          {h} sessions
                        </motion.div>
                      )}
                    </AnimatePresence>
                    <motion.div initial={{ height: 0 }} animate={{ height: `${(h / maxVal) * 100}%` }}
                      transition={{ delay: i * 0.04, duration: 0.5, ease: 'easeOut' }}
                      className={`w-full rounded-t-md transition-colors ${hoverBar === i ? 'bg-gradient-to-t from-blue-600 to-cyan-400' : 'bg-gradient-to-t from-blue-700 to-blue-500/70'}`}
                      style={{ maxHeight: '100%' }} />
                  </div>
                ))}
              </div>
              <div className="pl-8 flex gap-2 mt-1.5">
                {DAYS.map((d, i) => <span key={i} className="flex-1 text-[9px] text-slate-700 text-center">{d}</span>)}
              </div>
            </div>
          </motion.div>

          {/* Language breakdown */}
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="bg-[#111827] border border-white/8 rounded-2xl p-5">
            <div className="font-semibold text-white mb-1">Language Breakdown</div>
            <div className="text-xs text-slate-500 mb-4">By detected language</div>

            {/* Stacked bar */}
            <div className="flex h-3 rounded-full overflow-hidden mb-5 gap-px">
              {langData.map((l, i) => (
                <motion.div key={l.lang} initial={{ width: 0 }} animate={{ width: `${l.pct}%` }}
                  transition={{ delay: i * 0.08 + 0.3, duration: 0.6 }}
                  className={`${l.color} h-full`} title={l.lang} />
              ))}
            </div>

            <div className="space-y-3">
              {langData.map((l, i) => (
                <motion.div key={l.lang} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className={`w-2.5 h-2.5 rounded-full ${l.color}`} />
                    <span className="text-xs text-slate-300">{l.lang}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-slate-500">{l.sessions.toLocaleString()}</span>
                    <span className="text-xs font-semibold text-white w-8 text-right">{l.pct}%</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Second row */}
        <div className="grid lg:grid-cols-2 gap-5">

          {/* Intent distribution */}
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
            className="bg-[#111827] border border-white/8 rounded-2xl p-5">
            <div className="font-semibold text-white mb-1">Intent Distribution</div>
            <div className="text-xs text-slate-500 mb-5">Top classified user intents</div>
            <div className="space-y-4">
              {intentData.map((item, i) => (
                <div key={item.label}>
                  <div className="flex justify-between mb-1.5">
                    <span className="text-xs text-slate-400">{item.label}</span>
                    <span className="text-xs font-semibold text-white">{item.pct}%</span>
                  </div>
                  <div className="w-full bg-slate-800 rounded-full h-2">
                    <motion.div initial={{ width: 0 }} animate={{ width: `${item.pct}%` }}
                      transition={{ delay: i * 0.1 + 0.4, duration: 0.7 }}
                      className={`h-2 rounded-full bg-gradient-to-r ${item.color}`} />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Accuracy trend */}
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="bg-[#111827] border border-white/8 rounded-2xl p-5">
            <div className="font-semibold text-white mb-1">Accuracy Over Time</div>
            <div className="text-xs text-slate-500 mb-4">Extraction confidence (7-day rolling avg)</div>

            {/* Mini sparkline */}
            <div className="flex items-end gap-1 h-20 mb-4">
              {[84, 86, 88, 85, 90, 89, 92, 91, 93, 92, 94, 92].map((v, i) => (
                <motion.div key={i} initial={{ height: 0 }} animate={{ height: `${((v - 80) / 15) * 100}%` }}
                  transition={{ delay: i * 0.04, duration: 0.5 }}
                  className="flex-1 rounded-t-sm bg-gradient-to-t from-green-700 to-green-400/80" />
              ))}
            </div>

            <div className="grid grid-cols-3 gap-3">
              {[['Current', '92.4%', 'text-green-400'], ['Peak', '94.1%', 'text-cyan-400'], ['Avg', '90.2%', 'text-blue-400']].map(([lbl, val, tc]) => (
                <div key={lbl} className="bg-[#0f172a] border border-white/5 rounded-xl p-3 text-center">
                  <div className={`text-lg font-bold ${tc}`}>{val}</div>
                  <div className="text-[10px] text-slate-500 mt-0.5">{lbl}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Sessions table */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
          className="bg-[#111827] border border-white/8 rounded-2xl overflow-hidden">
          <div className="px-5 py-4 border-b border-white/5 flex items-center justify-between">
            <div>
              <span className="font-semibold text-white">Recent Sessions</span>
              <span className="ml-3 text-xs text-slate-500">Showing 5 of 12,847</span>
            </div>
            <button className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white bg-white/5 border border-white/8 rounded-lg px-3 py-1.5 transition-all">
              <Filter size={11} /> Filter
            </button>
          </div>

          {/* Table header */}
          <div className="px-5 py-2.5 grid grid-cols-[auto_1fr_auto_auto_auto_auto_auto] gap-4 border-b border-white/5 text-[10px] text-slate-600 uppercase tracking-wider">
            <span>ID</span><span>Patient / Account</span><span>Lang</span>
            <span>Intent</span><span>Domain</span><span>Risk</span><span>Conf.</span>
          </div>

          <div className="divide-y divide-white/[0.03]">
            {recentSessions.map((s, i) => (
              <motion.div key={s.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.06 }}
                className="px-5 py-3 grid grid-cols-[auto_1fr_auto_auto_auto_auto_auto] gap-4 items-center hover:bg-white/[0.02] transition-colors cursor-pointer">
                <span className="text-xs font-mono text-slate-500">{s.id}</span>
                <div>
                  <div className="text-sm font-medium text-white">{s.name}</div>
                  <div className="text-[10px] text-slate-600">{s.time}</div>
                </div>
                <span className="text-xs font-mono text-slate-400 bg-white/5 rounded px-1.5 py-0.5">{s.lang}</span>
                <span className="text-xs text-slate-400">{s.intent}</span>
                <Chip domain={s.domain} />
                <RiskBadge risk={s.risk} />
                <div className="flex items-center gap-1.5">
                  <div className="w-10 bg-slate-800 rounded-full h-1">
                    <div className="h-1 rounded-full bg-gradient-to-r from-green-500 to-cyan-400" style={{ width: `${s.conf}%` }} />
                  </div>
                  <span className="text-[10px] text-slate-400">{s.conf}%</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
