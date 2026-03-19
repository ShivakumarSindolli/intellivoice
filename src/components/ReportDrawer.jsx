import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, FileDown, Printer, CheckCircle } from 'lucide-react'

const fields = [
  { label: 'Patient Name', key: 'name', value: 'Ravi Kumar' },
  { label: 'Language', key: 'lang', value: 'English + Kannada' },
  { label: 'Primary Symptom', key: 'symptom', value: 'Fever, Mild Cough' },
  { label: 'Duration', key: 'duration', value: '2 days' },
  { label: 'Associated Symptoms', key: 'associated', value: 'Headache' },
  { label: 'Provisional Diagnosis', key: 'diagnosis', value: 'Viral Infection (Suspected)' },
  { label: 'Risk Level', key: 'risk', value: 'Medium' },
  { label: 'Recommended Action', key: 'advice', value: 'Rest, hydration, paracetamol' },
]

export default function ReportDrawer({ open, onClose, onSaved, onExported }) {
  const [formData, setFormData] = useState(
    Object.fromEntries(fields.map(f => [f.key, f.value]))
  )
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    setSaved(true)
    onSaved?.()
    setTimeout(() => setSaved(false), 2500)
  }

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-[#0f172a] border-l border-white/8 z-50 flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/5">
              <div>
                <h2 className="text-base font-bold text-white">Generated Report</h2>
                <p className="text-xs text-slate-500 mt-0.5">Session #4821 · {new Date().toLocaleDateString()}</p>
              </div>
              <button
                onClick={onClose}
                className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-slate-400 hover:text-white transition-all"
              >
                <X size={15} />
              </button>
            </div>

            {/* Form */}
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
              <AnimatePresence>
                {saved && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-2 bg-green-500/10 border border-green-500/25 rounded-xl px-4 py-2.5 text-sm text-green-400"
                  >
                    <CheckCircle size={14} />
                    Report saved successfully!
                  </motion.div>
                )}
              </AnimatePresence>

              {fields.map((f, i) => (
                <motion.div
                  key={f.key}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                >
                  <label className="block text-xs text-slate-500 mb-1.5 font-medium">{f.label}</label>
                  <input
                    value={formData[f.key]}
                    onChange={e => setFormData(prev => ({ ...prev, [f.key]: e.target.value }))}
                    className="w-full bg-[#111827] border border-white/8 hover:border-white/15 focus:border-blue-500/50 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none transition-colors"
                  />
                </motion.div>
              ))}

              {/* Notes */}
              <div>
                <label className="block text-xs text-slate-500 mb-1.5 font-medium">Clinical Notes</label>
                <textarea
                  rows={3}
                  defaultValue="Patient presents with 2-day history of fever and mild cough. No significant travel history mentioned. Advised symptomatic management."
                  className="w-full bg-[#111827] border border-white/8 hover:border-white/15 focus:border-blue-500/50 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none transition-colors resize-none"
                />
              </div>

              {/* AI Summary */}
              <div className="bg-gradient-to-br from-blue-500/8 to-violet-500/8 border border-blue-500/15 rounded-xl p-4">
                <div className="text-xs text-blue-400 font-medium mb-2">AI Summary</div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Patient reports 2-day fever with mild cough and headache. No medication taken. Risk level assessed as <span className="text-orange-400 font-medium">Medium</span>. Likely viral origin. Recommend monitoring for 48–72 hours.
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="px-5 py-4 border-t border-white/5 flex gap-2">
              <button className="flex-1 flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/8 text-slate-300 text-sm py-2.5 rounded-xl transition-all">
                <Printer size={13} />
                Print
              </button>
              <button onClick={() => onExported?.()} className="flex-1 flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/8 text-slate-300 text-sm py-2.5 rounded-xl transition-all">
                <FileDown size={13} />
                Export PDF
              </button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleSave}
                className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-violet-600 text-white text-sm py-2.5 rounded-xl font-semibold shadow-lg shadow-blue-500/20"
              >
                <CheckCircle size={13} />
                Save
              </motion.button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
