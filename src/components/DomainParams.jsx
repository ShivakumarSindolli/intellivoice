import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, DollarSign, ClipboardList, CheckCircle } from 'lucide-react'

const domains = {
  healthcare: {
    label: '🏥 Healthcare',
    icon: Heart,
    color: 'text-red-400',
    border: 'border-red-500/25',
    activeBg: 'bg-red-500/10',
    section: '§4.1',
    desc: 'Clinical data extraction from doctor-patient conversations, ASHA worker interactions, and tele-health sessions.',
    groups: [
      {
        title: 'Symptoms & History',
        fields: ['Chief Complaint / Symptom', 'Duration of Symptom', 'Past Medical History', 'Family History', 'Current Medications'],
      },
      {
        title: 'Clinical Observations',
        fields: ['Clinical Observations / Findings', 'ENT Findings', 'Injury & Mobility Details', 'Risk Indicators'],
      },
      {
        title: 'Diagnosis & Plan',
        fields: ['Provisional Diagnosis', 'Treatment / Action Plan', 'Advice Given', 'Follow-up Date'],
      },
      {
        title: 'Special Parameters',
        fields: ['Immunization Status & History', 'Pregnancy Data', 'Nutritional Status', 'Referred To'],
      },
    ],
    sample: {
      chief_complaint: 'Fever and body ache',
      duration: '2 days',
      past_history: 'Diabetes (controlled)',
      diagnosis: 'Viral Infection (suspected)',
      treatment: 'Paracetamol 500mg, rest, hydration',
      risk: 'Medium',
      followup: '3 days',
    },
  },
  finance: {
    label: '💰 Finance & Survey',
    icon: DollarSign,
    color: 'text-green-400',
    border: 'border-green-500/25',
    activeBg: 'bg-green-500/10',
    section: '§4.2',
    desc: 'Structured data extraction for loan recovery calls, KYC verification, payment collection, and customer surveys.',
    groups: [
      {
        title: 'Identity Verification',
        fields: ['Customer Name', 'Identity Verification', 'Account / Loan Number', 'Payer Identity Confirmation'],
      },
      {
        title: 'Payment Details',
        fields: ['Payment Status', 'Amount Paid', 'Payment Date', 'Payment Mode (cash/UPI/NEFT)', 'Reason for Payment Delay'],
      },
      {
        title: 'Interaction Metadata',
        fields: ['Executive Name', 'Executive Interaction Notes', 'Customer Sentiment', 'Call Outcome'],
      },
      {
        title: 'Survey Responses',
        fields: ['Survey Question Responses', 'Structured Survey Outputs', 'Verification Confirmations', 'Next Action / Escalation'],
      },
    ],
    sample: {
      customer: 'Ravi Kumar',
      account: 'LN-9876543',
      payment_status: 'Partial',
      amount_paid: '₹15,000',
      payment_mode: 'UPI (PhonePe)',
      payment_date: '2026-03-15',
      next_action: 'Follow-up in 7 days',
    },
  },
}

export default function DomainParams() {
  const [active, setActive] = useState('healthcare')
  const d = domains[active]

  return (
    <section id="domains" className="py-24 relative">
      <div className="absolute top-0 right-0 w-[500px] h-[400px] bg-green-600/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/20 rounded-full px-4 py-1.5 mb-5">
            <ClipboardList size={12} className="text-green-400" />
            <span className="text-green-400 text-xs font-semibold tracking-wider uppercase">Domain-Specific Parameters · PS §4</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Adaptive extraction for{' '}
            <span className="bg-gradient-to-r from-green-400 to-cyan-400 bg-clip-text text-transparent">every domain</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            The system dynamically switches its extraction schema based on domain configuration — the same pipeline, different field sets for healthcare and financial workflows.
          </p>
        </motion.div>

        {/* Domain Toggle */}
        <div className="flex justify-center mb-10">
          <div className="flex bg-[#111827] border border-white/8 rounded-2xl p-1 gap-1">
            {Object.entries(domains).map(([key, val]) => (
              <button
                key={key}
                onClick={() => setActive(key)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
                  active === key
                    ? `${val.activeBg} ${val.color} border ${val.border}`
                    : 'text-slate-500 hover:text-slate-300'
                }`}
              >
                <span>{val.label}</span>
                <span className="text-[10px] font-mono opacity-60">{val.section}</span>
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="grid lg:grid-cols-[1fr_380px] gap-6"
          >
            {/* Left: Field Groups */}
            <div className="space-y-4">
              <p className="text-slate-400 text-sm mb-5">{d.desc}</p>
              <div className="grid sm:grid-cols-2 gap-4">
                {d.groups.map((group, gi) => (
                  <motion.div
                    key={group.title}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: gi * 0.07 }}
                    className="bg-[#111827] border border-white/8 rounded-2xl p-4"
                  >
                    <div className={`text-xs font-bold mb-3 ${d.color}`}>{group.title}</div>
                    <div className="space-y-2">
                      {group.fields.map(field => (
                        <div key={field} className="flex items-center gap-2 text-xs text-slate-400">
                          <CheckCircle size={11} className={`${d.color} opacity-70 flex-shrink-0`} />
                          <span>{field}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Right: Sample JSON Output */}
            <div className="bg-[#111827] border border-white/8 rounded-2xl overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-[#0f172a]">
                <div className="flex gap-1.5">
                  {['bg-red-500/60', 'bg-yellow-500/60', 'bg-green-500/60'].map((c, i) => (
                    <div key={i} className={`w-2.5 h-2.5 rounded-full ${c}`} />
                  ))}
                </div>
                <span className="text-xs font-mono text-slate-500 ml-2">structured_output.json</span>
                <span className={`ml-auto text-[10px] font-semibold ${d.color} ${d.activeBg} border ${d.border} rounded px-1.5 py-0.5`}>
                  {active === 'healthcare' ? 'Healthcare' : 'Finance'} Schema
                </span>
              </div>
              <div className="p-5">
                <pre className="text-xs font-mono text-slate-300 leading-relaxed overflow-x-auto">
                  {JSON.stringify(
                    active === 'healthcare'
                      ? {
                          domain: 'healthcare',
                          session_id: '4821',
                          language: 'Kannada + English',
                          confidence: 0.92,
                          extraction: d.sample,
                          pipeline: 'ASR → LLM → Extractor → TTS',
                        }
                      : {
                          domain: 'finance',
                          session_id: '7234',
                          language: 'Hindi + English',
                          confidence: 0.95,
                          extraction: d.sample,
                          pipeline: 'ASR → LLM → Extractor → TTS',
                        },
                    null, 2
                  ).split('\n').map((line, i) => (
                    <span key={i} className={
                      line.includes('"domain"') || line.includes('"pipeline"') ? 'text-violet-400' :
                      line.includes(':') && !line.includes('{') ? 'text-slate-300' :
                      line.includes('{') || line.includes('}') ? 'text-slate-500' :
                      'text-green-400'
                    }>
                      {line}{'\n'}
                    </span>
                  ))}
                </pre>
              </div>

              {/* Domain switch note */}
              <div className="px-5 pb-5">
                <div className="bg-gradient-to-r from-blue-500/10 to-violet-500/10 border border-blue-500/15 rounded-xl p-3 text-xs text-slate-400 leading-relaxed">
                  <span className="text-blue-400 font-semibold">Domain-Adaptive: </span>
                  Same ASR → LLM → Extractor → TTS pipeline. Switch domain via config — extraction schema changes automatically with no code changes.
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
