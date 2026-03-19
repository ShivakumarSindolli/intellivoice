import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Play, Mic, Brain, Globe, PhoneCall, Volume2 } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const WaveformBars = ({ color = 'from-blue-600 to-cyan-400' }) => (
  <div className="flex items-center gap-[3px] h-7">
    {Array.from({ length: 20 }, (_, i) => (
      <motion.div
        key={i}
        className={`w-[3px] rounded-full bg-gradient-to-t ${color}`}
        animate={{ scaleY: [0.2, 0.35 + (i % 5) * 0.13, 0.2] }}
        transition={{ duration: 0.65 + (i % 3) * 0.22, repeat: Infinity, delay: i * 0.048, ease: 'easeInOut' }}
        style={{ height: '100%', originY: 1 }}
      />
    ))}
  </div>
)

const conversationCycles = [
  [
    { text: 'ನನಗೆ ಎರಡು ದಿನದಿಂದ ಜ್ವರ ಇದೆ', isUser: true, lang: 'KN', label: 'Kannada' },
    { text: 'How long have you had the fever?', isUser: false, lang: 'EN', label: 'AI' },
    { text: 'ಮೈ ನೋವು ಕೂಡ ಇದೆ — body pain also', isUser: true, lang: 'KN+EN', label: 'Code-Mixed' },
  ],
  [
    { text: 'मुझे दो दिन से बुखार है', isUser: true, lang: 'HI', label: 'Hindi' },
    { text: 'क्या आपको खांसी भी है?', isUser: false, lang: 'HI', label: 'AI' },
    { text: 'Haan, thodi cough bhi hai', isUser: true, lang: 'HI+EN', label: 'Code-Mixed' },
  ],
  [
    { text: 'Loan payment ಇನ್ನೂ process ಆಗಿಲ್ಲ', isUser: true, lang: 'KN+EN', label: 'Code-Mixed' },
    { text: 'Could you share your account number?', isUser: false, lang: 'EN', label: 'AI' },
    { text: 'Account number 9876, amount ₹15,000', isUser: true, lang: 'EN', label: 'English' },
  ],
]

const langColors = {
  KN: 'bg-orange-500/20 text-orange-300 border-orange-500/30',
  HI: 'bg-green-500/20 text-green-300 border-green-500/30',
  EN: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
  'KN+EN': 'bg-purple-500/20 text-purple-300 border-purple-500/30',
  'HI+EN': 'bg-violet-500/20 text-violet-300 border-violet-500/30',
}

const ChatBubble = ({ text, isUser, lang, label }) => (
  <motion.div
    initial={{ opacity: 0, x: isUser ? 12 : -12 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.3 }}
    className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
  >
    <div className={`max-w-[90%] flex flex-col ${isUser ? 'items-end' : 'items-start'} gap-0.5`}>
      <div className={`px-2.5 py-1.5 rounded-xl text-[10px] leading-relaxed font-medium ${
        isUser ? 'bg-blue-600 text-white rounded-br-sm' : 'bg-[#1e293b] text-slate-300 border border-white/5 rounded-bl-sm'
      }`}>
        {text}
      </div>
      <div className="flex items-center gap-1">
        <span className={`text-[8px] px-1.5 py-0.5 rounded border ${langColors[lang] || 'bg-slate-700/50 text-slate-400 border-slate-600/30'}`}>
          {lang}
        </span>
        <span className="text-[8px] text-slate-600">{label}</span>
      </div>
    </div>
  </motion.div>
)

const PipelineBadge = () => (
  <div className="bg-[#0f172a] border border-white/8 rounded-xl px-3 py-2.5">
    <div className="text-[8px] text-slate-600 mb-1.5 uppercase tracking-wider font-medium">System Pipeline (PS §5)</div>
    <div className="flex items-center gap-1 flex-wrap">
      {[
        { label: 'ASR', color: 'text-blue-400 bg-blue-500/15 border-blue-500/25' },
        { label: '→', plain: true },
        { label: 'LLM', color: 'text-violet-400 bg-violet-500/15 border-violet-500/25' },
        { label: '→', plain: true },
        { label: 'Extractor', color: 'text-cyan-400 bg-cyan-500/15 border-cyan-500/25' },
        { label: '→', plain: true },
        { label: 'TTS', color: 'text-green-400 bg-green-500/15 border-green-500/25' },
      ].map((item, i) =>
        item.plain
          ? <span key={i} className="text-[9px] text-slate-600">→</span>
          : <span key={i} className={`text-[9px] font-bold font-mono px-1.5 py-0.5 rounded border ${item.color}`}>{item.label}</span>
      )}
    </div>
  </div>
)

export default function Hero({ onGetStarted }) {
  const navigate = useNavigate()
  const [cycleIdx, setCycleIdx] = useState(0)
  const [msgStep, setMsgStep] = useState(0)

  useEffect(() => {
    setMsgStep(0)
    const t1 = setTimeout(() => setMsgStep(1), 800)
    const t2 = setTimeout(() => setMsgStep(2), 1700)
    const t3 = setTimeout(() => setMsgStep(3), 2600)
    const next = setTimeout(() => setCycleIdx(c => (c + 1) % conversationCycles.length), 4000)
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(next) }
  }, [cycleIdx])

  const msgs = conversationCycles[cycleIdx].slice(0, msgStep)

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-16">
      <div className="absolute inset-0 bg-[#0b1220]" />
      <div className="absolute top-0 left-1/4 w-[700px] h-[600px] bg-blue-600/7 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute top-10 right-1/3 w-[450px] h-[450px] bg-violet-600/7 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[900px] h-[250px] bg-blue-900/15 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute inset-0 opacity-[0.025]"
        style={{ backgroundImage: 'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)', backgroundSize: '44px 44px' }}
      />

      <div className="relative max-w-7xl mx-auto px-6 py-24 w-full">
        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* LEFT */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-1.5 mb-7"
            >
              <span className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
              <span className="text-blue-400 text-xs font-semibold tracking-wider uppercase">Hackathon 2026 · AI / Speech / NLP</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="text-5xl lg:text-[3.3rem] font-bold leading-[1.07] tracking-tight mb-5"
            >
              Speech-Driven{' '}
              <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-400 bg-clip-text text-transparent">
                Conversational
              </span>
              <br />
              Intelligence for
              <br />
              <span className="text-slate-300">Multilingual India</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-base text-slate-400 leading-relaxed mb-7 max-w-[490px]"
            >
              End-to-end platform for{' '}
              <strong className="text-slate-300">Kannada, Hindi, English & code-mixed</strong>{' '}
              voice — capturing live and outbound calls, transcribing multilingual speech, extracting
              structured domain data, and synthesizing responses in real time.
            </motion.p>

            {/* Language pills */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="flex flex-wrap gap-2 mb-8"
            >
              {[
                { label: '🇮🇳 ಕನ್ನಡ Kannada', color: 'bg-orange-500/10 border-orange-500/25 text-orange-300' },
                { label: '🇮🇳 हिंदी Hindi', color: 'bg-green-500/10 border-green-500/25 text-green-300' },
                { label: '🌐 English', color: 'bg-blue-500/10 border-blue-500/25 text-blue-300' },
                { label: '🔀 Code-Mixed', color: 'bg-violet-500/10 border-violet-500/25 text-violet-300' },
              ].map(l => (
                <span key={l.label} className={`text-xs font-semibold px-3 py-1.5 rounded-full border ${l.color}`}>
                  {l.label}
                </span>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.32 }}
              className="flex flex-wrap gap-3 mb-10"
            >
              <motion.button
                whileHover={{ scale: 1.04, boxShadow: '0 0 30px rgba(59,130,246,0.4)' }}
                whileTap={{ scale: 0.97 }}
                onClick={onGetStarted || (() => navigate('/dashboard'))}
                className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-cyan-500 text-white font-semibold px-7 py-3.5 rounded-xl shadow-xl shadow-blue-500/25 transition-all duration-200"
              >
                Open Platform <ArrowRight size={15} />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => navigate('/demo')}
                className="flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-white font-semibold px-7 py-3.5 rounded-xl transition-all duration-200"
              >
                <Play size={14} className="text-blue-400" /> Live Demo
              </motion.button>
            </motion.div>

            {/* Capability grid */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.48 }}
              className="grid grid-cols-2 gap-y-2.5 gap-x-4"
            >
              {[
                { icon: Mic, label: 'Live + Outbound Call Recording', color: 'text-blue-400' },
                { icon: Globe, label: 'Indic ASR · Whisper / IndicASR', color: 'text-orange-400' },
                { icon: Brain, label: 'Context-Aware LLM Engine', color: 'text-violet-400' },
                { icon: Volume2, label: 'Multilingual TTS Synthesis', color: 'text-green-400' },
                { icon: PhoneCall, label: 'Outbound Call Automation', color: 'text-cyan-400' },
                { icon: ArrowRight, label: 'Domain-Adaptive Extraction', color: 'text-pink-400' },
              ].map(({ icon: Icon, label, color }) => (
                <div key={label} className="flex items-center gap-2 text-xs text-slate-400">
                  <Icon size={13} className={`${color} flex-shrink-0`} />
                  <span>{label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* RIGHT */}
          <motion.div
            initial={{ opacity: 0, x: 36 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, delay: 0.18 }}
            className="relative"
          >
            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="relative bg-[#111827] border border-white/10 rounded-2xl overflow-hidden shadow-2xl shadow-black/50"
            >
              {/* Chrome bar */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-[#0f172a]">
                <div className="flex gap-1.5">
                  {['bg-red-500/60', 'bg-yellow-500/60', 'bg-green-500/60'].map((c, i) => (
                    <div key={i} className={`w-2.5 h-2.5 rounded-full ${c}`} />
                  ))}
                </div>
                <div className="ml-2 flex-1 bg-white/5 rounded px-3 py-1 text-[10px] text-slate-500 font-mono">
                  intellivoice.ai/session · Healthcare Mode
                </div>
                <span className="text-[9px] text-blue-400 bg-blue-500/15 border border-blue-500/25 rounded px-1.5 py-0.5">🏥 Healthcare</span>
              </div>

              <div className="p-4 grid grid-cols-2 gap-3">
                {/* Conversation cycling through languages */}
                <div className="bg-[#0f172a] rounded-xl p-3 border border-white/5">
                  <div className="flex items-center gap-2 mb-2.5">
                    <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                    <span className="text-[10px] text-slate-400 font-medium">Conversation</span>
                    <span className="ml-auto text-[9px] text-orange-400">IndicASR</span>
                  </div>
                  <div className="space-y-2 min-h-[120px]">
                    <AnimatePresence>
                      {msgs.map((msg, i) => (
                        <ChatBubble key={`${cycleIdx}-${i}`} {...msg} />
                      ))}
                    </AnimatePresence>
                  </div>
                  <div className="mt-3 pt-2 border-t border-white/5">
                    <WaveformBars />
                  </div>
                </div>

                {/* Insights + Pipeline */}
                <div className="space-y-2.5">
                  <div className="bg-[#0f172a] rounded-xl p-3 border border-white/5">
                    <div className="flex items-center gap-1.5 mb-2">
                      <Brain size={11} className="text-violet-400" />
                      <span className="text-[10px] text-slate-400 font-medium">Live Insights</span>
                    </div>
                    <div className="space-y-1.5">
                      {[
                        { label: 'Language', value: cycleIdx === 0 ? 'Kannada' : cycleIdx === 1 ? 'Hindi' : 'Code-Mixed', color: 'text-orange-400' },
                        { label: 'Intent', value: 'Symptom Report', color: 'text-violet-400' },
                        { label: 'Symptom', value: 'Fever + Pain', color: 'text-red-400' },
                        { label: 'Duration', value: '2 days', color: 'text-cyan-400' },
                        { label: 'Risk', value: 'Medium', color: 'text-orange-400' },
                      ].map(item => (
                        <div key={item.label} className="flex justify-between">
                          <span className="text-[9px] text-slate-500">{item.label}</span>
                          <span className={`text-[9px] font-semibold ${item.color}`}>{item.value}</span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-1.5 w-full bg-slate-800 rounded-full h-1">
                      <motion.div animate={{ width: '92%' }} transition={{ delay: 1, duration: 0.8 }}
                        className="h-1 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400" />
                    </div>
                  </div>
                  <PipelineBadge />
                </div>
              </div>
            </motion.div>

            {/* Floating: Outbound Call */}
            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="absolute -left-10 -bottom-5 bg-[#111827] border border-green-500/25 rounded-xl p-3 shadow-xl w-52"
            >
              <div className="flex items-center gap-2 mb-2">
                <div className="w-6 h-6 bg-green-500/20 border border-green-500/30 rounded-lg flex items-center justify-center">
                  <PhoneCall size={11} className="text-green-400" />
                </div>
                <div>
                  <div className="text-[10px] text-white font-semibold">Outbound Call</div>
                  <div className="text-[9px] text-green-400">Automated · Live</div>
                </div>
              </div>
              <div className="text-[9px] text-slate-500 mb-1.5">Finance: Payment verification call</div>
              <WaveformBars color="from-green-600 to-emerald-400" />
            </motion.div>

            {/* Floating: Accuracy */}
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              className="absolute -right-6 top-8 bg-gradient-to-br from-blue-600/20 to-violet-600/20 border border-blue-500/30 rounded-xl p-3 shadow-xl backdrop-blur"
            >
              <div className="text-2xl font-bold text-white">92%</div>
              <div className="text-[10px] text-blue-400 font-medium">ASR Accuracy</div>
              <div className="text-[9px] text-slate-500">Indic + Code-Mixed</div>
            </motion.div>

            {/* Floating: Domain Mode */}
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
              className="absolute -right-4 bottom-14 bg-[#111827] border border-white/10 rounded-xl p-2.5 shadow-xl"
            >
              <div className="text-[9px] text-slate-500 mb-1.5">Domain Mode</div>
              <div className="flex flex-col gap-1">
                <span className="text-[10px] bg-blue-500/15 border border-blue-500/20 text-blue-300 rounded px-2 py-0.5 font-medium">🏥 Healthcare</span>
                <span className="text-[10px] bg-green-500/10 border border-green-500/20 text-green-400 rounded px-2 py-0.5">💰 Finance</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
