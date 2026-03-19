import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Mic, Globe, Brain, Database, FileText, BarChart3, PhoneCall, Volume2, GitBranch, Shield, Search, Bell, Plus, Users, CheckCircle, Clock, TrendingUp, Heart, DollarSign, Filter, Download, Zap } from 'lucide-react'

const features = [
  {
    icon: Mic,
    section: '§3.1',
    title: 'Voice Interaction Layer',
    desc: 'Secure in-person conversation recording and automated outbound call handling with real-time two-way conversational processing.',
    detail: 'Covers both live and remote voice workflows — in-clinic, call-centre, and automated IVR-style outbound calling.',
    color: 'from-blue-500/15 to-blue-600/5',
    border: 'border-blue-500/20',
    iconBg: 'bg-blue-500/20 text-blue-400',
    tags: ['Live Recording', 'Outbound Calls', 'Real-Time'],
  },
  {
    icon: Globe,
    section: '§3.2',
    title: 'Multilingual ASR Engine',
    desc: 'Kannada, Hindi, English and code-mixed speech transcription using Whisper / IndicASR with automatic language detection.',
    detail: 'Handles mid-sentence language switching — e.g. "ಮೈ ನೋವು ಇದೆ — body pain also" — without manual selection.',
    color: 'from-orange-500/15 to-orange-600/5',
    border: 'border-orange-500/20',
    iconBg: 'bg-orange-500/20 text-orange-400',
    tags: ['Kannada', 'Hindi', 'Code-Mixed'],
  },
  {
    icon: Brain,
    section: '§3.3',
    title: 'Conversational Intelligence',
    desc: 'Context retention across turns, intent recognition, dynamic question branching, and flow control based on user responses.',
    detail: 'LLM-powered dialogue manager that adapts follow-up questions based on what has already been said in the session.',
    color: 'from-violet-500/15 to-violet-600/5',
    border: 'border-violet-500/20',
    iconBg: 'bg-violet-500/20 text-violet-400',
    tags: ['Intent Recognition', 'Context Memory', 'Branching'],
  },
  {
    icon: Database,
    section: '§3.4',
    title: 'Structured Data Generation',
    desc: 'Auto-generates complaint/query, background history, observations, diagnosis, action plan, and verification data as structured JSON.',
    detail: 'Dynamically switches extraction schema based on domain — healthcare fields vs. financial fields — from the same pipeline.',
    color: 'from-cyan-500/15 to-cyan-600/5',
    border: 'border-cyan-500/20',
    iconBg: 'bg-cyan-500/20 text-cyan-400',
    tags: ['Healthcare', 'Finance', 'Survey'],
  },
  {
    icon: FileText,
    section: '§3.5',
    title: 'Editable Review Interface',
    desc: 'Human validation and correction layer — reviewers can edit any extracted field in real time before finalizing the report.',
    detail: 'Field-by-field diff view shows AI-extracted values alongside original transcript so reviewers can spot and fix errors instantly.',
    color: 'from-pink-500/15 to-pink-600/5',
    border: 'border-pink-500/20',
    iconBg: 'bg-pink-500/20 text-pink-400',
    tags: ['Human-in-Loop', 'Edit & Correct', 'Audit Trail'],
  },
  {
    icon: BarChart3,
    section: '§3.6',
    title: 'Longitudinal Dashboard',
    desc: 'Searchable past interactions, structured history tracking, and analytics-ready records across all sessions and domains.',
    detail: 'Filter by date, domain, language, risk level, or patient/client ID. Exportable to CSV/PDF for reporting.',
    color: 'from-green-500/15 to-green-600/5',
    border: 'border-green-500/20',
    iconBg: 'bg-green-500/20 text-green-400',
    tags: ['Searchable History', 'Analytics', 'Export'],
  },
  {
    icon: Volume2,
    section: '§5',
    title: 'Multilingual TTS',
    desc: 'Natural multilingual speech synthesis — responds back in Kannada, Hindi, or English matching the user\'s language automatically.',
    detail: 'Closes the full ASR → LLM → Extractor → TTS loop as specified in the problem statement pipeline.',
    color: 'from-teal-500/15 to-teal-600/5',
    border: 'border-teal-500/20',
    iconBg: 'bg-teal-500/20 text-teal-400',
    tags: ['Kannada TTS', 'Hindi TTS', 'Auto-Match'],
  },
  {
    icon: PhoneCall,
    section: '§3.1',
    title: 'Outbound Call Automation',
    desc: 'Automated outbound call handling for payment verification, appointment reminders, and survey collection — no human agent needed.',
    detail: 'Uses TTS to conduct structured conversations autonomously, collecting structured data and storing results in the dashboard.',
    color: 'from-emerald-500/15 to-emerald-600/5',
    border: 'border-emerald-500/20',
    iconBg: 'bg-emerald-500/20 text-emerald-400',
    tags: ['IVR-style', 'Payment Verify', 'Surveys'],
  },
  {
    icon: GitBranch,
    section: '§4',
    title: 'Domain-Adaptive Extraction',
    desc: 'Dynamically adapts extraction fields based on domain: 10+ healthcare parameters and 8+ financial/survey parameters.',
    detail: 'Switch domains with one config — from clinical symptoms, immunization, ENT findings to loan status, payer identity, payment mode.',
    color: 'from-purple-500/15 to-purple-600/5',
    border: 'border-purple-500/20',
    iconBg: 'bg-purple-500/20 text-purple-400',
    tags: ['Healthcare', 'Finance', 'Survey'],
  },
]

const chartBars = [55, 72, 48, 88, 65, 92, 70, 85, 60, 95, 78, 90]

const sessions = [
  { id: '#4821', patient: 'Ravi Kumar', lang: 'KN+EN', domain: 'healthcare', status: 'Active', time: '2 min ago', risk: 'Medium', intent: 'Symptom Report' },
  { id: '#4820', patient: 'Priya Sharma', lang: 'EN', domain: 'healthcare', status: 'Done', time: '18 min ago', risk: 'Low', intent: 'Follow-up' },
  { id: '#7234', patient: 'Arjun Finance', lang: 'HI+EN', domain: 'finance', status: 'Done', time: '34 min ago', risk: 'High', intent: 'Payment Recovery' },
  { id: '#4818', patient: 'Deepa S.', lang: 'KN', domain: 'healthcare', status: 'Done', time: '1hr ago', risk: 'Low', intent: 'Immunization' },
  { id: '#7220', patient: 'Loan Account 9876', lang: 'HI', domain: 'finance', status: 'Done', time: '2hr ago', risk: 'Medium', intent: 'KYC Verification' },
  { id: '#4810', patient: 'Meena Devi', lang: 'KN+EN', domain: 'healthcare', status: 'Done', time: '3hr ago', risk: 'High', intent: 'Pregnancy Data' },
]

export default function Features() {
  const [expanded, setExpanded] = useState(null)

  return (
    <section id="features" className="py-24 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-violet-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-violet-500/10 border border-violet-500/20 rounded-full px-4 py-1.5 mb-5">
            <span className="text-violet-400 text-xs font-semibold tracking-wider uppercase">Core Functionalities · PS §3</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Built exactly to the{' '}
            <span className="bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
              problem spec
            </span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-base leading-relaxed">
            Every module maps directly to a section of the hackathon problem statement — from Voice Interaction Layer (§3.1) to Longitudinal Dashboard (§3.6) to Domain Parameters (§4).
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              whileHover={{ y: -5 }}
              onClick={() => setExpanded(expanded === i ? null : i)}
              className={`relative bg-gradient-to-br ${f.color} border ${f.border} rounded-2xl p-5 cursor-pointer overflow-hidden group transition-all duration-200`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`w-10 h-10 rounded-xl ${f.iconBg} flex items-center justify-center`}>
                  <f.icon size={18} />
                </div>
                <span className="text-[10px] font-mono text-slate-600 bg-white/5 border border-white/5 rounded px-1.5 py-0.5">{f.section}</span>
              </div>

              <h3 className="text-base font-bold text-white mb-2">{f.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed mb-3">{f.desc}</p>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 mb-3">
                {f.tags.map(tag => (
                  <span key={tag} className="text-[9px] bg-white/5 border border-white/8 text-slate-400 rounded-md px-1.5 py-0.5">{tag}</span>
                ))}
              </div>

              {/* Expandable detail */}
              <AnimatePresence>
                {expanded === i && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="border-t border-white/8 pt-3 mt-1"
                  >
                    <p className="text-xs text-slate-300 leading-relaxed italic">{f.detail}</p>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="flex items-center gap-1 text-[10px] text-slate-600 group-hover:text-slate-400 transition-colors mt-1">
                <span>{expanded === i ? 'Click to collapse' : 'Click to expand'}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Dashboard Preview Section */}
        <div className="mt-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-1.5 mb-5">
              <span className="text-blue-400 text-xs font-semibold tracking-wider uppercase">Live Dashboard · PS §3.6</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
              Longitudinal{' '}
              <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Analytics & Tracking
              </span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-base leading-relaxed">
              Searchable session history, structured reports, analytics dashboards and longitudinal patient/client records across all interactions.
            </p>
          </motion.div>

          {/* Dashboard Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-slate-900/50 to-slate-900/30 border border-white/8 rounded-3xl p-6 overflow-hidden"
          >
            {/* Metrics Cards */}
            <div className="mb-6">
              <div className="mb-4">
                <h3 className="text-lg font-bold text-white mb-1">Analytics Dashboard</h3>
                <p className="text-sm text-slate-500">Longitudinal tracking · PS §3.6</p>
              </div>
              <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
                {[
                  { icon: Users, label: 'Total Sessions', value: '12,847', change: '+18%', color: 'text-blue-400', bg: 'bg-blue-500/10 border-blue-500/20' },
                  { icon: CheckCircle, label: 'ASR Accuracy', value: '92.4%', change: '+2.1%', color: 'text-green-400', bg: 'bg-green-500/10 border-green-500/20' },
                  { icon: Clock, label: 'Avg Session', value: '4m 32s', change: '-12s', color: 'text-cyan-400', bg: 'bg-cyan-500/10 border-cyan-500/20' },
                  { icon: TrendingUp, label: 'Extractions/Day', value: '3,291', change: '+24%', color: 'text-violet-400', bg: 'bg-violet-500/10 border-violet-500/20' },
                ].map((m, i) => (
                  <motion.div key={m.label} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}
                    className={`${m.bg} border rounded-2xl p-4`}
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
            </div>

            {/* Charts Section */}
            <div className="grid lg:grid-cols-3 gap-5 mb-5">
              {/* Daily Interaction Trend */}
              <div className="lg:col-span-2 bg-[#111827] border border-white/8 rounded-2xl p-5">
                <div className="font-semibold text-white text-sm mb-1">Daily Interaction Trend</div>
                <div className="text-xs text-slate-500 mb-4">Sessions by day — last 12 days</div>
                <div className="flex items-end gap-1.5 h-28">
                  {chartBars.map((h, i) => (
                    <motion.div key={i} initial={{ height: 0 }} whileInView={{ height: `${h}%` }} viewport={{ once: true }} transition={{ delay: i * 0.04, duration: 0.5 }}
                      className="flex-1 bg-gradient-to-t from-blue-700 to-blue-400/70 rounded-t-sm" />
                  ))}
                </div>
                <div className="flex justify-between mt-2">
                  {['M','T','W','T','F','S','S','M','T','W','T','F'].map((d,i) => (
                    <span key={i} className="text-[9px] text-slate-700 flex-1 text-center">{d}</span>
                  ))}
                </div>
              </div>

              {/* Language Distribution */}
              <div className="bg-[#111827] border border-white/8 rounded-2xl p-5">
                <div className="font-semibold text-white text-sm mb-1">Language Distribution</div>
                <div className="text-xs text-slate-500 mb-4">Indic ASR usage breakdown</div>
                <div className="space-y-3.5">
                  {[
                    { label: 'English', pct: 42, color: 'bg-blue-500' },
                    { label: 'Kannada', pct: 31, color: 'bg-orange-500' },
                    { label: 'Hindi', pct: 18, color: 'bg-green-500' },
                    { label: 'Code-Mixed', pct: 9, color: 'bg-violet-500' },
                  ].map(l => (
                    <div key={l.label}>
                      <div className="flex justify-between mb-1">
                        <span className="text-xs text-slate-400">{l.label}</span>
                        <span className="text-xs text-slate-400">{l.pct}%</span>
                      </div>
                      <div className="w-full bg-slate-800 rounded-full h-1.5">
                        <motion.div initial={{ width: 0 }} whileInView={{ width: `${l.pct}%` }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.2 }}
                          className={`h-1.5 rounded-full ${l.color}`} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Recent Sessions Table */}
            <div className="bg-[#111827] border border-white/8 rounded-2xl overflow-hidden">
              <div className="px-5 py-4 border-b border-white/5 flex items-center justify-between">
                <span className="font-semibold text-white text-sm">Recent Sessions</span>
                <button className="text-xs text-blue-400 hover:underline">View all</button>
              </div>
              <div className="divide-y divide-white/5">
                {sessions.map((s, i) => (
                  <motion.div key={s.id} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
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
          </motion.div>
        </div>
      </div>
    </section>
  )
}
