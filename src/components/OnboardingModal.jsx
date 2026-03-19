import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Zap, Mic, Brain, BarChart3, ArrowRight, Check } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const steps = [
  {
    icon: Mic,
    color: 'from-blue-500 to-cyan-500',
    title: 'Capture Voice',
    subtitle: 'Step 1 of 3',
    desc: 'Record live conversations or upload audio files. Supports WebRTC browser recording, phone call integration, and batch file upload in any common format.',
    visual: () => (
      <div className="flex flex-col items-center gap-4">
        <div className="relative">
          <div className="w-16 h-16 rounded-2xl bg-blue-500/20 border border-blue-500/30 flex items-center justify-center">
            <Mic size={28} className="text-blue-400" />
          </div>
          <motion.div animate={{ scale: [1, 1.5, 1], opacity: [0.4, 0, 0.4] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute inset-0 rounded-2xl border-2 border-blue-400/30" />
        </div>
        <div className="flex items-center gap-[3px] h-8">
          {Array.from({ length: 22 }).map((_, i) => (
            <motion.div key={i} className="w-[3px] rounded-full bg-gradient-to-t from-blue-600 to-cyan-400"
              animate={{ scaleY: [0.2, 0.4 + (i % 5) * 0.12, 0.2] }}
              transition={{ duration: 0.6 + (i % 3) * 0.2, repeat: Infinity, delay: i * 0.05 }}
              style={{ height: '100%', originY: 1 }} />
          ))}
        </div>
        <div className="flex gap-2">
          {['English', 'हिंदी', 'ಕನ್ನಡ'].map(l => (
            <span key={l} className="text-xs bg-white/5 border border-white/10 rounded-full px-3 py-1 text-slate-400">{l}</span>
          ))}
        </div>
      </div>
    ),
  },
  {
    icon: Brain,
    color: 'from-violet-500 to-purple-500',
    title: 'AI Analyzes',
    subtitle: 'Step 2 of 3',
    desc: 'Our pipeline transcribes with Whisper, detects language automatically, understands intent with GPT-4, and extracts structured fields — all in under 200ms.',
    visual: () => (
      <div className="space-y-2 w-full">
        {[
          { label: 'Language Detected', val: 'Kannada + English', color: 'text-orange-400', w: '92%' },
          { label: 'Intent Classified', val: 'Symptom Report', color: 'text-violet-400', w: '88%' },
          { label: 'Entities Extracted', val: 'Fever · 2 days', color: 'text-cyan-400', w: '95%' },
          { label: 'Confidence Score', val: '92%', color: 'text-green-400', w: '92%' },
        ].map((item, i) => (
          <motion.div key={item.label} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.12 }} className="bg-[#0f172a] border border-white/5 rounded-xl p-2.5">
            <div className="flex justify-between mb-1.5">
              <span className="text-[10px] text-slate-500">{item.label}</span>
              <span className={`text-[10px] font-semibold ${item.color}`}>{item.val}</span>
            </div>
            <div className="w-full bg-slate-800 rounded-full h-1">
              <motion.div initial={{ width: 0 }} animate={{ width: item.w }}
                transition={{ delay: i * 0.12 + 0.3, duration: 0.6 }}
                className="h-1 rounded-full bg-gradient-to-r from-violet-500 to-blue-500" />
            </div>
          </motion.div>
        ))}
      </div>
    ),
  },
  {
    icon: BarChart3,
    color: 'from-green-500 to-emerald-500',
    title: 'Reports & Insights',
    subtitle: 'Step 3 of 3',
    desc: 'Auto-generate structured reports, review AI-extracted data, export PDFs, and track performance across all sessions in the analytics dashboard.',
    visual: () => (
      <div className="w-full space-y-3">
        <div className="bg-[#0f172a] border border-white/5 rounded-xl p-3">
          <div className="text-[10px] text-slate-500 mb-2">Generated Report Preview</div>
          {[['Patient', 'Ravi Kumar'], ['Symptom', 'Fever, Mild Cough'], ['Duration', '2 days'], ['Risk', 'Medium']].map(([k, v]) => (
            <div key={k} className="flex justify-between py-1 border-b border-white/[0.04] last:border-0">
              <span className="text-[10px] text-slate-500">{k}</span>
              <span className="text-[10px] text-slate-300 font-medium">{v}</span>
            </div>
          ))}
        </div>
        <div className="flex gap-2">
          {[['12K', 'Sessions', 'text-green-400', 'bg-green-500/10 border-green-500/20'],
            ['92%', 'Accuracy', 'text-blue-400', 'bg-blue-500/10 border-blue-500/20'],
            ['3', 'Domains', 'text-violet-400', 'bg-violet-500/10 border-violet-500/20']].map(([val, lbl, tc, bg]) => (
            <div key={lbl} className={`flex-1 ${bg} border rounded-xl p-2.5 text-center`}>
              <div className={`text-xl font-bold ${tc}`}>{val}</div>
              <div className="text-[9px] text-slate-500 mt-0.5">{lbl}</div>
            </div>
          ))}
        </div>
      </div>
    ),
  },
]

export default function OnboardingModal({ open, onClose }) {
  const [step, setStep] = useState(0)
  const navigate = useNavigate()
  const current = steps[step]
  const Visual = current.visual

  const handleFinish = () => {
    onClose()
    navigate('/dashboard')
  }

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose} className="fixed inset-0 bg-black/75 backdrop-blur-md z-50" />

          <motion.div initial={{ opacity: 0, scale: 0.9, y: 24 }} animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 16 }}
            transition={{ type: 'spring', damping: 26, stiffness: 300 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">

            <div className="pointer-events-auto w-full max-w-md bg-[#111827] border border-white/10 rounded-3xl shadow-2xl overflow-hidden">

              {/* Top accent bar */}
              <div className={`h-1 bg-gradient-to-r ${current.color}`} />

              <div className="px-6 pt-5 pb-6">
                {/* Header row */}
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center">
                      <Zap size={13} className="text-white" />
                    </div>
                    <span className="font-bold text-white text-sm">IntelliVoice AI</span>
                  </div>
                  <button onClick={onClose}
                    className="w-7 h-7 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-slate-500 hover:text-white transition-all">
                    <X size={13} />
                  </button>
                </div>

                {/* Step pills */}
                <div className="flex gap-1.5 mb-6">
                  {steps.map((_, i) => (
                    <motion.div key={i} animate={{ width: i === step ? 28 : 8 }}
                      transition={{ duration: 0.3 }}
                      className={`h-1.5 rounded-full transition-colors ${i === step ? `bg-gradient-to-r ${current.color}` : i < step ? 'bg-green-500/60' : 'bg-white/10'}`} />
                  ))}
                </div>

                {/* Step icon + label */}
                <AnimatePresence mode="wait">
                  <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.25 }}>

                    <div className="flex items-center gap-3 mb-2">
                      <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${current.color} flex items-center justify-center shadow-lg`}>
                        <current.icon size={17} className="text-white" />
                      </div>
                      <div>
                        <div className="text-[10px] text-slate-500 uppercase tracking-widest">{current.subtitle}</div>
                        <div className="text-lg font-bold text-white">{current.title}</div>
                      </div>
                    </div>

                    <p className="text-sm text-slate-400 leading-relaxed mb-5">{current.desc}</p>

                    {/* Visual */}
                    <div className="bg-[#0b1220] border border-white/5 rounded-2xl p-4 mb-5 flex items-center justify-center min-h-[180px]">
                      <Visual />
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Navigation */}
                <div className="flex items-center justify-between">
                  <button onClick={() => step > 0 && setStep(s => s - 1)}
                    className={`text-sm font-medium transition-colors px-4 py-2 rounded-xl ${step > 0 ? 'text-slate-400 hover:text-white hover:bg-white/5' : 'text-slate-700 cursor-default'}`}>
                    Back
                  </button>

                  <div className="flex items-center gap-2">
                    {step < steps.length - 1 ? (
                      <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
                        onClick={() => setStep(s => s + 1)}
                        className={`flex items-center gap-2 bg-gradient-to-r ${current.color} text-white font-semibold text-sm px-5 py-2.5 rounded-xl shadow-lg transition-all`}>
                        Next <ArrowRight size={14} />
                      </motion.button>
                    ) : (
                      <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
                        onClick={handleFinish}
                        className="flex items-center gap-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-semibold text-sm px-5 py-2.5 rounded-xl shadow-lg shadow-green-500/25">
                        <Check size={14} /> Open Dashboard
                      </motion.button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
