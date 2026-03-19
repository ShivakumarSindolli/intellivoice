import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, DollarSign, CheckCircle, ArrowRight, Zap } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import ScrollProgress from '../components/ScrollProgress'
import Footer from '../components/Footer'

const domains = {
  healthcare: {
    icon: Heart,
    title: 'Healthcare',
    tagline: 'From clinic to community health — multilingual and structured',
    color: 'text-red-400',
    border: 'border-red-500/25',
    bg: 'bg-red-500/10',
    gradient: 'from-red-500/15 to-orange-500/5',
    usecases: [
      { title: 'Patient intake', desc: 'Collect symptoms, history and vitals from patients in their native language — Kannada, Hindi or English.' },
      { title: 'ASHA worker support', desc: 'Automate community health data capture from rural workers through voice — eliminating paper forms.' },
      { title: 'Tele-health sessions', desc: 'Transcribe remote consultations, extract clinical notes and generate structured reports instantly.' },
      { title: 'Risk flagging', desc: 'Auto-detect high-risk indicators like pregnancy complications, malnutrition or infection patterns in real time.' },
    ],
    fields: [
      'Chief Complaint / Symptom', 'Duration', 'Past Medical History', 'Family History',
      'Current Medications', 'Clinical Observations', 'ENT Findings', 'Injury & Mobility',
      'Risk Indicators', 'Provisional Diagnosis', 'Treatment Plan', 'Advice Given',
      'Immunization Status', 'Pregnancy Data', 'Nutritional Status', 'Follow-up Date',
    ],
    sample: { domain: 'healthcare', session: '#4821', language: 'Kannada + English', confidence: 0.92,
      extraction: { chief_complaint: 'Fever and body ache', duration: '2 days', past_history: 'Diabetes (controlled)',
        diagnosis: 'Viral Infection (suspected)', treatment: 'Paracetamol 500mg, rest, hydration',
        risk_level: 'Medium', followup_days: 3 } },
    stat: [['95%', 'Field extraction accuracy'], ['60%', 'Docs time reduced'], ['4 langs', 'Supported']],
  },
  finance: {
    icon: DollarSign,
    title: 'Financial services',
    tagline: 'From loan recovery to KYC — automated and compliant',
    color: 'text-green-400',
    border: 'border-green-500/25',
    bg: 'bg-green-500/10',
    gradient: 'from-green-500/15 to-emerald-500/5',
    usecases: [
      { title: 'Payment recovery calls', desc: 'Automated outbound calls that verify payment status, collect amounts and log structured outcomes — no agent needed.' },
      { title: 'KYC verification', desc: 'Voice-guided identity confirmation calls in the customer\'s preferred language with structured verification output.' },
      { title: 'Loan confirmation', desc: 'Confirm loan details, outstanding balances and repayment terms through automated multilingual calls.' },
      { title: 'Customer surveys', desc: 'Run structured voice surveys at scale — collect, transcribe and extract insights across thousands of calls.' },
    ],
    fields: [
      'Customer Name', 'Identity Verification', 'Account / Loan Number', 'Payer Identity',
      'Payment Status', 'Amount Paid', 'Payment Date', 'Payment Mode (UPI/cash/NEFT)',
      'Reason for Delay', 'Executive Notes', 'Customer Sentiment', 'Call Outcome',
      'Survey Responses', 'Verification Confirmations', 'Next Action', 'Escalation Flag',
    ],
    sample: { domain: 'finance', session: '#7234', language: 'Hindi + English', confidence: 0.95,
      extraction: { customer: 'Ravi Kumar', account: 'LN-9876543', payment_status: 'Partial',
        amount_paid: '₹15,000', payment_mode: 'UPI (PhonePe)', payment_date: '2026-03-15',
        next_action: 'Follow-up in 7 days' } },
    stat: [['88%', 'Call resolution rate'], ['3x', 'Agent throughput'], ['Zero', 'Manual transcription']],
  },
}

export default function Solutions() {
  const [active, setActive] = useState('healthcare')
  const d = domains[active]
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-[#0b1220]">
      <ScrollProgress />
      <Navbar />
      <div className="pt-28 pb-24 relative">
        <div className="absolute top-0 left-1/4 w-[600px] h-[400px] bg-blue-600/7 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[300px] bg-green-600/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-14">
            <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/20 rounded-full px-4 py-1.5 mb-6">
              <Zap size={12} className="text-green-400" />
              <span className="text-green-400 text-xs font-semibold tracking-wider uppercase">Domain solutions</span>
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold text-white mb-5 leading-tight">
              Built for your{' '}
              <span className="bg-gradient-to-r from-green-400 to-cyan-400 bg-clip-text text-transparent">industry</span>
            </h1>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              The same multilingual pipeline — dynamically adapts its extraction schema based on your domain. Switch with a config change, no code rewrite needed.
            </p>
          </motion.div>

          {/* Domain Toggle */}
          <div className="flex justify-center mb-12">
            <div className="flex bg-[#111827] border border-white/8 rounded-2xl p-1.5 gap-1">
              {Object.entries(domains).map(([key, val]) => (
                <button key={key} onClick={() => setActive(key)}
                  className={`flex items-center gap-2.5 px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-200 ${
                    active === key ? `${val.bg} ${val.color} border ${val.border}` : 'text-slate-500 hover:text-slate-300'
                  }`}>
                  <val.icon size={16} />
                  {val.title}
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div key={active} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.25 }}>

              {/* Hero banner */}
              <div className={`bg-gradient-to-br ${d.gradient} border ${d.border} rounded-2xl p-8 mb-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6`}>
                <div>
                  <div className={`text-2xl font-bold text-white mb-2`}>{d.tagline}</div>
                  <div className="flex gap-6 mt-4">
                    {d.stat.map(([val, label]) => (
                      <div key={label}>
                        <div className={`text-2xl font-bold ${d.color}`}>{val}</div>
                        <div className="text-xs text-slate-500">{label}</div>
                      </div>
                    ))}
                  </div>
                </div>
                <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                  onClick={() => navigate('/demo')}
                  className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-cyan-500 text-white font-semibold px-6 py-3 rounded-xl shadow-xl shadow-blue-500/25 text-sm whitespace-nowrap">
                  Try live demo <ArrowRight size={15} />
                </motion.button>
              </div>

              {/* Use cases + Fields grid */}
              <div className="grid lg:grid-cols-[1fr_380px] gap-6 mb-8">
                <div>
                  <h3 className="text-lg font-bold text-white mb-5">Use cases</h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {d.usecases.map(uc => (
                      <div key={uc.title} className={`bg-[#111827] border ${d.border} rounded-2xl p-5`}>
                        <div className={`text-sm font-bold ${d.color} mb-2`}>{uc.title}</div>
                        <p className="text-xs text-slate-400 leading-relaxed">{uc.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* JSON Sample */}
                <div className="bg-[#111827] border border-white/8 rounded-2xl overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-[#0f172a]">
                    <div className="flex gap-1.5">
                      {['bg-red-500/60','bg-yellow-500/60','bg-green-500/60'].map((c,i) => <div key={i} className={`w-2.5 h-2.5 rounded-full ${c}`} />)}
                    </div>
                    <span className="text-xs font-mono text-slate-500 ml-2">structured_output.json</span>
                    <span className={`ml-auto text-[10px] font-semibold ${d.color} ${d.bg} border ${d.border} rounded px-1.5 py-0.5`}>{d.title}</span>
                  </div>
                  <div className="p-5">
                    <pre className="text-xs font-mono text-slate-300 leading-relaxed overflow-x-auto">
                      {JSON.stringify(d.sample, null, 2).split('\n').map((line, i) => (
                        <span key={i} className={
                          line.includes('"domain"') ? 'text-violet-400' :
                          line.match(/:\s*"/) ? 'text-green-400' :
                          line.match(/[{}]/) ? 'text-slate-500' :
                          'text-slate-300'
                        }>{line}{'\n'}</span>
                      ))}
                    </pre>
                  </div>
                </div>
              </div>

              {/* Extracted Fields Grid */}
              <div className="bg-[#111827] border border-white/8 rounded-2xl p-6">
                <h3 className="text-sm font-bold text-white mb-4">All extracted fields — {d.title} schema</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
                  {d.fields.map(field => (
                    <div key={field} className="flex items-center gap-2 text-xs text-slate-400">
                      <CheckCircle size={11} className={`${d.color} opacity-70 flex-shrink-0`} />
                      <span>{field}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      <Footer />
    </div>
  )
}
