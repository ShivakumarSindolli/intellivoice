import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search, Bell, Plus, BarChart3, Users, CheckCircle, Clock, TrendingUp, Zap,
  Heart, DollarSign, Filter, Download
} from 'lucide-react'
import Sidebar from '../components/Sidebar'
import ConversationPanel from '../components/ConversationPanel'
import InsightsPanel from '../components/InsightsPanel'
import ReportDrawer from '../components/ReportDrawer'
import { ToastContainer, useToast } from '../components/Toast'

const chartBars = [55, 72, 48, 88, 65, 92, 70, 85, 60, 95, 78, 90]

const sessions = [
  { id: '#4821', patient: 'Ravi Kumar', lang: 'KN+EN', domain: 'healthcare', status: 'Active', time: '2 min ago', risk: 'Medium', intent: 'Symptom Report' },
  { id: '#4820', patient: 'Priya Sharma', lang: 'EN', domain: 'healthcare', status: 'Done', time: '18 min ago', risk: 'Low', intent: 'Follow-up' },
  { id: '#7234', patient: 'Arjun Finance', lang: 'HI+EN', domain: 'finance', status: 'Done', time: '34 min ago', risk: 'High', intent: 'Payment Recovery' },
  { id: '#4818', patient: 'Deepa S.', lang: 'KN', domain: 'healthcare', status: 'Done', time: '1hr ago', risk: 'Low', intent: 'Immunization' },
  { id: '#7220', patient: 'Loan Account 9876', lang: 'HI', domain: 'finance', status: 'Done', time: '2hr ago', risk: 'Medium', intent: 'KYC Verification' },
  { id: '#4810', patient: 'Meena Devi', lang: 'KN+EN', domain: 'healthcare', status: 'Done', time: '3hr ago', risk: 'High', intent: 'Pregnancy Data' },
]

function TopBar({ onNewSession, domain, setDomain }) {
  return (
    <div className="h-14 bg-[#0f172a] border-b border-white/5 flex items-center gap-3 px-5 flex-shrink-0">
      <div className="flex-1 flex items-center gap-2 bg-white/[0.04] border border-white/8 rounded-xl px-3 py-1.5 max-w-sm">
        <Search size={13} className="text-slate-500" />
        <input placeholder="Search sessions, patients, accounts..." className="bg-transparent text-sm text-slate-400 placeholder-slate-600 focus:outline-none flex-1 w-full" />
      </div>

      {/* Domain Toggle */}
      <div className="flex items-center gap-1 bg-[#111827] border border-white/8 rounded-xl p-1">
        <button
          onClick={() => setDomain('healthcare')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
            domain === 'healthcare' ? 'bg-red-500/15 text-red-400 border border-red-500/25' : 'text-slate-500 hover:text-slate-300'
          }`}
        >
          <Heart size={12} /> Healthcare
        </button>
        <button
          onClick={() => setDomain('finance')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
            domain === 'finance' ? 'bg-green-500/15 text-green-400 border border-green-500/25' : 'text-slate-500 hover:text-slate-300'
          }`}
        >
          <DollarSign size={12} /> Finance
        </button>
      </div>

      <div className="flex items-center gap-2 ml-auto">
        <motion.button
          whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
          onClick={onNewSession}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold px-4 py-1.5 rounded-xl transition-colors shadow-lg shadow-blue-500/25"
        >
          <Plus size={14} />
          <span className="hidden sm:block">New Session</span>
        </motion.button>
        <button className="relative w-8 h-8 rounded-xl bg-white/5 border border-white/8 flex items-center justify-center text-slate-400 hover:text-white transition-colors">
          <Bell size={14} />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-blue-400 rounded-full" />
        </button>
        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500 to-violet-500 flex items-center justify-center text-xs font-bold text-white">R</div>
      </div>
    </div>
  )
}

function AnalyticsDashboard() {
  const metrics = [
    { icon: Users, label: 'Total Sessions', value: '12,847', change: '+18%', color: 'text-blue-400', bg: 'bg-blue-500/10 border-blue-500/20' },
    { icon: CheckCircle, label: 'ASR Accuracy', value: '92.4%', change: '+2.1%', color: 'text-green-400', bg: 'bg-green-500/10 border-green-500/20' },
    { icon: Clock, label: 'Avg Session', value: '4m 32s', change: '-12s', color: 'text-cyan-400', bg: 'bg-cyan-500/10 border-cyan-500/20' },
    { icon: TrendingUp, label: 'Extractions/Day', value: '3,291', change: '+24%', color: 'text-violet-400', bg: 'bg-violet-500/10 border-violet-500/20' },
  ]
  const langDist = [
    { label: 'English', pct: 42, color: 'bg-blue-500' },
    { label: 'Kannada', pct: 31, color: 'bg-orange-500' },
    { label: 'Hindi', pct: 18, color: 'bg-green-500' },
    { label: 'Code-Mixed', pct: 9, color: 'bg-violet-500' },
  ]
  return (
    <div className="flex-1 overflow-y-auto p-5">
      <div className="mb-5">
        <h2 className="text-xl font-bold text-white mb-1">Analytics Dashboard</h2>
        <p className="text-sm text-slate-500">Longitudinal tracking · PS §3.6</p>
      </div>
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-5">
        {metrics.map((m, i) => (
          <motion.div key={m.label} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
            whileHover={{ y: -3 }} className={`${m.bg} border rounded-2xl p-4`}
          >
            <div className="flex items-center justify-between mb-3">
              <m.icon size={16} className={m.color} />
              <span className="text-xs font-medium text-green-400 bg-green-400/10 rounded-full px-2 py-0.5">{m.change}</span>
            </div>
            <div className="text-2xl font-bold text-white">{m.value}</div>
            <div className="text-xs text-slate-500 mt-0.5">{m.label}</div>
          </motion.div>
        ))}
      </div>
      <div className="grid lg:grid-cols-3 gap-5 mb-5">
        <div className="lg:col-span-2 bg-[#111827] border border-white/8 rounded-2xl p-5">
          <div className="font-semibold text-white text-sm mb-1">Daily Interaction Trend</div>
          <div className="text-xs text-slate-500 mb-4">Sessions by day — last 12 days</div>
          <div className="flex items-end gap-1.5 h-28">
            {chartBars.map((h, i) => (
              <motion.div key={i} initial={{ height: 0 }} animate={{ height: `${h}%` }} transition={{ delay: i * 0.04, duration: 0.5 }}
                className="flex-1 bg-gradient-to-t from-blue-700 to-blue-400/70 rounded-t-sm" />
            ))}
          </div>
          <div className="flex justify-between mt-2">
            {['M','T','W','T','F','S','S','M','T','W','T','F'].map((d,i) => (
              <span key={i} className="text-[9px] text-slate-700 flex-1 text-center">{d}</span>
            ))}
          </div>
        </div>
        <div className="bg-[#111827] border border-white/8 rounded-2xl p-5">
          <div className="font-semibold text-white text-sm mb-1">Language Distribution</div>
          <div className="text-xs text-slate-500 mb-4">Indic ASR usage breakdown</div>
          <div className="space-y-3.5">
            {langDist.map(l => (
              <div key={l.label}>
                <div className="flex justify-between mb-1">
                  <span className="text-xs text-slate-400">{l.label}</span>
                  <span className="text-xs text-slate-400">{l.pct}%</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-1.5">
                  <motion.div initial={{ width: 0 }} animate={{ width: `${l.pct}%` }} transition={{ duration: 0.7, delay: 0.2 }}
                    className={`h-1.5 rounded-full ${l.color}`} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="bg-[#111827] border border-white/8 rounded-2xl overflow-hidden">
        <div className="px-5 py-4 border-b border-white/5 flex items-center justify-between">
          <span className="font-semibold text-white text-sm">Recent Sessions</span>
          <button className="text-xs text-blue-400 hover:underline">View all</button>
        </div>
        <div className="divide-y divide-white/5">
          {sessions.map((s, i) => (
            <motion.div key={s.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.05 }}
              className="px-5 py-3.5 flex items-center gap-4 hover:bg-white/[0.02] transition-colors"
            >
              <span className="text-xs font-mono text-slate-500 w-12">{s.id}</span>
              <div className="flex-1">
                <div className="text-sm font-medium text-white">{s.patient}</div>
                <div className="text-xs text-slate-500">{s.lang} · {s.intent} · {s.time}</div>
              </div>
              <span className={`text-[10px] px-2 py-0.5 rounded font-medium ${s.domain === 'healthcare' ? 'bg-red-500/10 text-red-400' : 'bg-green-500/10 text-green-400'}`}>
                {s.domain === 'healthcare' ? '🏥' : '💰'} {s.domain}
              </span>
              <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                s.risk === 'High' ? 'bg-red-500/15 text-red-400 border border-red-500/20' :
                s.risk === 'Medium' ? 'bg-orange-500/15 text-orange-400 border border-orange-500/20' :
                'bg-green-500/15 text-green-400 border border-green-500/20'
              }`}>{s.risk}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

function HistoryTab() {
  const [searchQuery, setSearchQuery] = useState('')
  const [filterDomain, setFilterDomain] = useState('all')
  const [filterLang, setFilterLang] = useState('all')

  const filtered = sessions.filter(s => {
    const matchSearch = !searchQuery || s.patient.toLowerCase().includes(searchQuery.toLowerCase()) || s.id.includes(searchQuery) || s.intent.toLowerCase().includes(searchQuery.toLowerCase())
    const matchDomain = filterDomain === 'all' || s.domain === filterDomain
    const matchLang = filterLang === 'all' || s.lang.includes(filterLang)
    return matchSearch && matchDomain && matchLang
  })

  return (
    <div className="flex-1 overflow-y-auto p-5">
      <div className="mb-5">
        <h2 className="text-xl font-bold text-white mb-1">Session History</h2>
        <p className="text-sm text-slate-500">Searchable longitudinal records · PS §3.6</p>
      </div>

      {/* Search + Filters */}
      <div className="flex flex-wrap items-center gap-3 mb-5">
        <div className="flex-1 min-w-[200px] flex items-center gap-2 bg-[#111827] border border-white/8 rounded-xl px-3 py-2">
          <Search size={13} className="text-slate-500" />
          <input
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search patient, session ID, intent..."
            className="bg-transparent text-sm text-white placeholder-slate-600 focus:outline-none flex-1"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter size={13} className="text-slate-500" />
          <select value={filterDomain} onChange={e => setFilterDomain(e.target.value)}
            className="bg-[#111827] border border-white/8 text-xs text-slate-400 rounded-lg px-2.5 py-1.5 focus:outline-none">
            <option value="all">All Domains</option>
            <option value="healthcare">Healthcare</option>
            <option value="finance">Finance</option>
          </select>
          <select value={filterLang} onChange={e => setFilterLang(e.target.value)}
            className="bg-[#111827] border border-white/8 text-xs text-slate-400 rounded-lg px-2.5 py-1.5 focus:outline-none">
            <option value="all">All Languages</option>
            <option value="KN">Kannada</option>
            <option value="HI">Hindi</option>
            <option value="EN">English</option>
          </select>
          <button className="flex items-center gap-1.5 text-xs bg-white/5 border border-white/8 text-slate-400 rounded-lg px-3 py-1.5 hover:bg-white/10 transition-colors">
            <Download size={11} /> Export
          </button>
        </div>
      </div>

      <div className="bg-[#111827] border border-white/8 rounded-2xl overflow-hidden">
        <div className="px-5 py-3 border-b border-white/5">
          <span className="text-xs text-slate-500">{filtered.length} sessions found</span>
        </div>
        <div className="divide-y divide-white/5">
          {filtered.map((s, i) => (
            <motion.div key={s.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.04 }}
              className="px-5 py-4 flex items-center gap-4 hover:bg-white/[0.02] cursor-pointer transition-colors"
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500/15 to-violet-500/15 border border-blue-500/15 flex items-center justify-center">
                <Zap size={12} className="text-blue-400" />
              </div>
              <div className="flex-1">
                <div className="text-sm font-medium text-white">{s.patient}</div>
                <div className="text-xs text-slate-500">{s.id} · {s.lang} · {s.intent} · {s.time}</div>
              </div>
              <span className={`text-[10px] px-2 py-0.5 rounded font-medium ${s.domain === 'healthcare' ? 'bg-red-500/10 text-red-400' : 'bg-green-500/10 text-green-400'}`}>
                {s.domain === 'healthcare' ? '🏥 Healthcare' : '💰 Finance'}
              </span>
              <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                s.risk === 'High' ? 'bg-red-500/15 text-red-400' :
                s.risk === 'Medium' ? 'bg-orange-500/15 text-orange-400' :
                'bg-green-500/15 text-green-400'
              }`}>{s.risk}</span>
              <button className="text-xs text-blue-400 hover:underline whitespace-nowrap">View Report →</button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

function SettingsTab() {
  const [domain, setDomain] = useState('healthcare')
  return (
    <div className="flex-1 overflow-y-auto p-5">
      <div className="mb-5">
        <h2 className="text-xl font-bold text-white mb-1">Settings</h2>
        <p className="text-sm text-slate-500">Configure pipeline and domain parameters</p>
      </div>
      <div className="grid md:grid-cols-2 gap-4 max-w-2xl">
        {[
          { label: 'ASR Engine', value: 'Whisper Large v3 (IndicASR)', desc: 'PS §3.2 · Kannada/Hindi/English/Code-Mixed' },
          { label: 'LLM Model', value: 'GPT-4 Turbo', desc: 'PS §3.3 · Context-aware conversation manager' },
          { label: 'TTS Engine', value: 'Coqui TTS (Multilingual)', desc: 'PS §5 · Kannada + Hindi + English synthesis' },
          { label: 'Active Domain', value: domain === 'healthcare' ? '🏥 Healthcare' : '💰 Finance', desc: 'PS §4 · Switches extraction schema automatically' },
          { label: 'Context Window', value: '8,192 tokens', desc: 'Persistent context management across turns' },
          { label: 'Storage', value: 'PostgreSQL + Redis', desc: 'PS §6 · Secure, compliant data handling' },
        ].map(s => (
          <div key={s.label} className="bg-[#111827] border border-white/8 rounded-2xl p-4">
            <div className="text-xs font-semibold text-slate-300 mb-0.5">{s.label}</div>
            <div className="text-xs text-slate-500 mb-2">{s.desc}</div>
            <div className="text-sm text-blue-400 bg-blue-500/10 border border-blue-500/20 rounded-lg px-3 py-1.5 font-medium">{s.value}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('conversation')
  const [reportOpen, setReportOpen] = useState(false)
  const [insightTick, setInsightTick] = useState(0)
  const [domain, setDomain] = useState('healthcare')
  const { toasts, addToast, dismiss } = useToast()

  const handleInsightUpdate = () => setInsightTick(t => t + 1)

  const renderMain = () => {
    switch (activeTab) {
      case 'analytics': return <AnalyticsDashboard />
      case 'history': return <HistoryTab />
      case 'settings': return <SettingsTab />
      case 'reports':
        return (
          <div className="flex-1 overflow-y-auto p-5">
            <div className="mb-5">
              <h2 className="text-xl font-bold text-white mb-1">Reports</h2>
              <p className="text-sm text-slate-500">Editable structured reports · PS §3.5</p>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              {sessions.filter(s => s.status === 'Done').map((s, i) => (
                <div key={i} className="bg-[#111827] border border-white/8 rounded-2xl p-4 hover:border-blue-500/25 transition-colors">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="font-semibold text-white text-sm">{s.patient}</div>
                      <div className="text-xs text-slate-500">{s.id} · {s.intent} · {s.time}</div>
                    </div>
                    <span className={`text-[10px] px-2 py-0.5 rounded ${s.domain === 'healthcare' ? 'bg-red-500/10 text-red-400' : 'bg-green-500/10 text-green-400'}`}>
                      {s.domain}
                    </span>
                  </div>
                  <div className="text-xs text-slate-500 space-y-1 mb-3">
                    <div>Language: <span className="text-slate-400">{s.lang}</span></div>
                    <div>Risk: <span className={s.risk === 'High' ? 'text-red-400' : s.risk === 'Medium' ? 'text-orange-400' : 'text-green-400'}>{s.risk}</span></div>
                  </div>
                  <button onClick={() => setReportOpen(true)}
                    className="text-xs bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-lg px-3 py-1.5 hover:bg-blue-500/20 transition-colors font-medium">
                    Open & Edit Report →
                  </button>
                </div>
              ))}
            </div>
          </div>
        )
      default:
        return (
          <div className="flex flex-1 min-h-0">
            <div className="flex-1 min-w-0">
              <ConversationPanel onInsightUpdate={handleInsightUpdate} activeDomain={domain} />
            </div>
            <div className="w-64 xl:w-72 flex-shrink-0 hidden lg:flex flex-col">
              <InsightsPanel refreshTick={insightTick} onSaveReport={() => setReportOpen(true)} activeDomain={domain} />
            </div>
          </div>
        )
    }
  }

  return (
    <div className="h-screen bg-[#0b1220] flex flex-col overflow-hidden">
      <TopBar onNewSession={() => { setActiveTab('conversation'); addToast('New session started', 'info') }} domain={domain} setDomain={setDomain} />
      <div className="flex flex-1 min-h-0">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} domain={domain} />
        <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
          {renderMain()}
        </main>
      </div>
      <ReportDrawer open={reportOpen} onClose={() => setReportOpen(false)} activeDomain={domain}
        onSaved={() => addToast('Report saved successfully!', 'success')}
        onExported={() => addToast('Exported as PDF', 'info')} />
      <ToastContainer toasts={toasts} onDismiss={dismiss} />
    </div>
  )
}
