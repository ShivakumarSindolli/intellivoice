import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Mail, Phone, MapPin, CheckCircle, Zap, ArrowRight } from 'lucide-react'
import Navbar from '../components/Navbar'
import ScrollProgress from '../components/ScrollProgress'
import Footer from '../components/Footer'

const reasons = [
  'Sub-200ms real-time ASR across 4 languages',
  'Domain-adaptive extraction — no retraining needed',
  'Outbound call automation with zero agents',
  'Fully editable structured reports',
  'On-premise enterprise deployment available',
]

export default function Contact() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', org: '', domain: '', message: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <div className="min-h-screen bg-[#0b1220]">
      <ScrollProgress />
      <Navbar />
      <div className="pt-28 pb-24 relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-blue-600/7 rounded-full blur-[130px] pointer-events-none" />

        <div className="max-w-6xl mx-auto px-6">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-14">
            <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-1.5 mb-6">
              <Zap size={12} className="text-blue-400" />
              <span className="text-blue-400 text-xs font-semibold tracking-wider uppercase">Request a demo</span>
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold text-white mb-5 leading-tight">
              Let's talk{' '}
              <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-400 bg-clip-text text-transparent">
                AI
              </span>
            </h1>
            <p className="text-slate-400 text-lg max-w-xl mx-auto">
              Book a 30-minute demo. We'll show you live multilingual transcription, structured extraction, and the full pipeline — tailored to your domain.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-[1fr_420px] gap-10">
            {/* Left: Info */}
            <div>
              <h3 className="text-base font-bold text-white mb-6">Why teams choose IntelliVoice AI</h3>
              <div className="space-y-4 mb-10">
                {reasons.map((r, i) => (
                  <motion.div key={i} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.07 }} className="flex items-start gap-3">
                    <CheckCircle size={16} className="text-green-400 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-slate-300">{r}</span>
                  </motion.div>
                ))}
              </div>

              <div className="space-y-4 mb-10">
                {[
                  { icon: Mail, label: 'hello@intellivoice.ai', sub: 'We reply within 2 hours' },
                  { icon: Phone, label: '+91 98765 43210', sub: 'Mon–Fri, 9am–6pm IST' },
                  { icon: MapPin, label: 'Bengaluru, Karnataka, India', sub: 'Registered HQ' },
                ].map(({ icon: Icon, label, sub }) => (
                  <div key={label} className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-blue-500/12 border border-blue-500/25 flex items-center justify-center flex-shrink-0">
                      <Icon size={16} className="text-blue-400" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-white">{label}</div>
                      <div className="text-xs text-slate-500">{sub}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Mini map placeholder */}
              <div className="bg-[#111827] border border-white/8 rounded-2xl h-48 flex items-center justify-center">
                <div className="text-center">
                  <MapPin size={28} className="text-slate-700 mx-auto mb-2" />
                  <p className="text-xs text-slate-600">Bengaluru, India</p>
                </div>
              </div>
            </div>

            {/* Right: Form */}
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
              <div className="bg-[#111827] border border-white/8 rounded-2xl p-7">
                <AnimatePresence mode="wait">
                  {sent ? (
                    <motion.div key="thanks" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-8">
                      <div className="w-16 h-16 rounded-full bg-green-500/20 border border-green-500/30 flex items-center justify-center mx-auto mb-5">
                        <CheckCircle size={28} className="text-green-400" />
                      </div>
                      <h3 className="text-xl font-bold text-white mb-2">Request received!</h3>
                      <p className="text-sm text-slate-400 max-w-xs mx-auto">
                        We'll be in touch within 2 hours to schedule your personalised demo.
                      </p>
                    </motion.div>
                  ) : (
                    <motion.form key="form" onSubmit={handleSubmit} className="space-y-4">
                      <h3 className="text-base font-bold text-white mb-5">Book your demo</h3>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs text-slate-500 mb-1.5">Full name *</label>
                          <input required value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                            className="w-full bg-[#0f172a] border border-white/8 hover:border-white/15 focus:border-blue-500/50 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none transition-colors"
                            placeholder="Ravi Kumar" />
                        </div>
                        <div>
                          <label className="block text-xs text-slate-500 mb-1.5">Work email *</label>
                          <input required type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                            className="w-full bg-[#0f172a] border border-white/8 hover:border-white/15 focus:border-blue-500/50 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none transition-colors"
                            placeholder="ravi@hospital.in" />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs text-slate-500 mb-1.5">Organisation *</label>
                        <input required value={form.org} onChange={e => setForm(f => ({ ...f, org: e.target.value }))}
                          className="w-full bg-[#0f172a] border border-white/8 hover:border-white/15 focus:border-blue-500/50 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none transition-colors"
                          placeholder="Apollo Hospitals / SBI Finance" />
                      </div>

                      <div>
                        <label className="block text-xs text-slate-500 mb-1.5">Primary domain</label>
                        <select value={form.domain} onChange={e => setForm(f => ({ ...f, domain: e.target.value }))}
                          className="w-full bg-[#0f172a] border border-white/8 hover:border-white/15 focus:border-blue-500/50 rounded-xl px-3.5 py-2.5 text-sm text-slate-400 focus:outline-none transition-colors">
                          <option value="">Select domain...</option>
                          <option>Healthcare</option>
                          <option>Financial services</option>
                          <option>Government / NGO</option>
                          <option>Other</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs text-slate-500 mb-1.5">Tell us about your use case</label>
                        <textarea rows={3} value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                          placeholder="E.g. We want to automate patient intake in Kannada across 12 PHCs..."
                          className="w-full bg-[#0f172a] border border-white/8 hover:border-white/15 focus:border-blue-500/50 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none transition-colors resize-none" />
                      </div>

                      <motion.button type="submit" whileHover={{ scale: 1.02, boxShadow: '0 0 30px rgba(59,130,246,0.35)' }}
                        whileTap={{ scale: 0.97 }}
                        className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-cyan-500 text-white font-semibold py-3.5 rounded-xl shadow-xl shadow-blue-500/25 transition-all">
                        Book demo <ArrowRight size={16} />
                      </motion.button>

                      <p className="text-[10px] text-slate-600 text-center">
                        No credit card. No commitment. 30-minute session.
                      </p>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}
