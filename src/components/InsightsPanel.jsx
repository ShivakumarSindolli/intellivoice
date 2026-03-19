import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Brain, Globe, Target, Shield, Lightbulb, Edit3, FileDown, RefreshCw } from 'lucide-react'

const suggestedQuestions = [
  '"Have you taken any medication so far?"',
  '"Do you have a thermometer reading?"',
  '"Are you experiencing shortness of breath?"',
  '"Have you been in contact with someone unwell?"',
]

export default function InsightsPanel({ onSaveReport, refreshTick }) {
  const [confidence, setConfidence] = useState(88)
  const [currentSuggestion, setCurrentSuggestion] = useState(0)
  const [updated, setUpdated] = useState(false)

  useEffect(() => {
    if (refreshTick > 0) {
      setUpdated(true)
      setConfidence(prev => Math.min(99, prev + Math.floor(Math.random() * 4)))
      setCurrentSuggestion(prev => (prev + 1) % suggestedQuestions.length)
      setTimeout(() => setUpdated(false), 1200)
    }
  }, [refreshTick])

  const entities = [
    { key: 'Symptom', val: 'Fever, Mild Cough', color: 'text-orange-400' },
    { key: 'Duration', val: '2 days', color: 'text-cyan-400' },
    { key: 'Headache', val: 'Positive', color: 'text-yellow-400' },
    { key: 'Risk Level', val: 'Medium', color: 'text-orange-400' },
    { key: 'Medication', val: 'None reported', color: 'text-slate-400' },
  ]

  return (
    <motion.div
      initial={{ x: 30, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="flex flex-col h-full bg-[#0f172a] border-l border-white/5 overflow-y-auto"
    >
      {/* Header */}
      <div className="px-4 py-4 border-b border-white/5 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-2">
          <Brain size={15} className="text-violet-400" />
          <span className="text-sm font-semibold text-white">Live AI Insights</span>
        </div>
        <AnimatePresence>
          {updated && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-1 text-xs text-green-400"
            >
              <RefreshCw size={10} />
              <span>Updated</span>
            </motion.div>
          )}
        </AnimatePresence>
        <motion.div
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-1.5 h-1.5 bg-green-400 rounded-full"
        />
      </div>

      <div className="p-4 space-y-3 flex-1">
        {/* Language + Intent */}
        <div className="grid grid-cols-2 gap-2">
          <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-3">
            <div className="flex items-center gap-1.5 mb-1.5">
              <Globe size={11} className="text-blue-400" />
              <span className="text-[10px] text-slate-500 uppercase tracking-wide">Language</span>
            </div>
            <div className="text-sm font-semibold text-blue-300">English</div>
            <div className="text-[10px] text-slate-600 mt-0.5">+ Kannada</div>
          </div>
          <div className="bg-violet-500/10 border border-violet-500/20 rounded-xl p-3">
            <div className="flex items-center gap-1.5 mb-1.5">
              <Target size={11} className="text-violet-400" />
              <span className="text-[10px] text-slate-500 uppercase tracking-wide">Intent</span>
            </div>
            <div className="text-sm font-semibold text-violet-300">Health</div>
            <div className="text-[10px] text-slate-600 mt-0.5">Check-up</div>
          </div>
        </div>

        {/* Confidence */}
        <div className="bg-[#111827] border border-white/5 rounded-xl p-3">
          <div className="flex items-center gap-1.5 mb-2">
            <Shield size={11} className="text-green-400" />
            <span className="text-[10px] text-slate-500 uppercase tracking-wide">Confidence Score</span>
            <span className="ml-auto text-sm font-bold text-green-400">{confidence}%</span>
          </div>
          <div className="w-full bg-slate-800 rounded-full h-1.5">
            <motion.div
              animate={{ width: `${confidence}%` }}
              transition={{ duration: 0.5 }}
              className="h-1.5 rounded-full bg-gradient-to-r from-green-500 to-cyan-400"
            />
          </div>
        </div>

        {/* Extracted Data */}
        <div className="bg-[#111827] border border-white/5 rounded-xl p-3">
          <div className="text-[10px] text-slate-500 uppercase tracking-wide mb-3">Extracted Data</div>
          <div className="space-y-2.5">
            {entities.map((e) => (
              <div key={e.key} className="flex items-center justify-between">
                <span className="text-xs text-slate-500">{e.key}</span>
                <span className={`text-xs font-medium ${e.color}`}>{e.val}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Suggested Next Question */}
        <div className="bg-gradient-to-br from-violet-500/10 to-blue-500/10 border border-violet-500/20 rounded-xl p-3">
          <div className="flex items-center gap-1.5 mb-2">
            <Lightbulb size={11} className="text-yellow-400" />
            <span className="text-[10px] text-slate-500 uppercase tracking-wide">Next Question</span>
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSuggestion}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="text-sm text-slate-300 italic leading-snug"
            >
              {suggestedQuestions[currentSuggestion]}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* JSON Preview */}
        <div className="bg-[#0b1220] border border-white/5 rounded-xl p-3">
          <div className="text-[10px] text-slate-600 font-mono mb-2">structured_output.json</div>
          <pre className="text-[10px] font-mono text-slate-400 leading-relaxed overflow-x-hidden">
{`{
  "intent": "symptom_report",
  "lang": "en",
  "confidence": ${confidence / 100},
  "entities": {
    "symptom": ["fever","cough"],
    "duration": "2 days",
    "risk": "medium"
  }
}`}
          </pre>
        </div>
      </div>

      {/* Actions */}
      <div className="px-4 pb-4 space-y-2 flex-shrink-0">
        <button className="w-full flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/8 text-slate-300 hover:text-white text-sm py-2.5 rounded-xl transition-all font-medium">
          <Edit3 size={13} />
          Edit Extraction
        </button>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          onClick={onSaveReport}
          className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white text-sm py-2.5 rounded-xl transition-all font-semibold shadow-lg shadow-blue-500/20"
        >
          <FileDown size={13} />
          Save Report
        </motion.button>
      </div>
    </motion.div>
  )
}
