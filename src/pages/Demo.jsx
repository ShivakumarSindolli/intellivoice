import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Mic, MicOff, Send, Brain, Globe, Target, Shield, Lightbulb,
         ArrowLeft, Zap, Heart, DollarSign, RotateCcw, Copy, CheckCircle2 } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'

const DOMAINS = {
  healthcare: {
    label: 'Healthcare',
    icon: Heart,
    color: 'text-red-400',
    bg: 'bg-red-500/10',
    border: 'border-red-500/25',
    greeting: "Hello! I'm your AI health assistant. Please describe your symptoms and I'll extract structured clinical data in real time.",
    hints: ["I have fever for 2 days", "I have a cough and headache", "Feeling very tired since yesterday", "I have body pain and mild fever"],
    replies: [
      "Can you describe the intensity of the fever — mild, moderate, or high?",
      "Have you taken any temperature readings? If so, what was the highest?",
      "Are you experiencing any difficulty breathing or chest tightness?",
      "Has anyone in your household had similar symptoms recently?",
      "I've updated the structured report. Any other symptoms to mention?",
    ],
    extractLabel: 'Clinical extraction',
    extractFields: (msgs) => {
      const text = msgs.map(m => m.text).join(' ').toLowerCase()
      const hasFever = /fever|temperature|ಜ್ವರ|बुखार/.test(text)
      const hasCough = /cough|ಕೆಮ್ಮು|खांसी/.test(text)
      const hasHeadache = /headache|head|ತಲೆನೋವು/.test(text)
      const hasPain = /pain|ache|ನೋವು|दर्द/.test(text)
      const dur = text.match(/(\d+)\s*(day|week|hour|din|ದಿನ)/i)
      return [
        { key: 'Symptom', val: [hasFever && 'Fever', hasCough && 'Cough', hasHeadache && 'Headache', hasPain && 'Body pain'].filter(Boolean).join(', ') || '—', color: 'text-orange-400' },
        { key: 'Duration', val: dur ? dur[0] : '—', color: 'text-cyan-400' },
        { key: 'Severity', val: hasFever ? 'Moderate' : '—', color: 'text-yellow-400' },
        { key: 'Risk level', val: (hasFever && hasCough) ? 'Medium' : hasFever ? 'Low-Medium' : '—', color: 'text-orange-400' },
      ]
    },
  },
  finance: {
    label: 'Finance',
    icon: DollarSign,
    color: 'text-green-400',
    bg: 'bg-green-500/10',
    border: 'border-green-500/25',
    greeting: "Hello! I'm your AI financial assistant. I'll help collect and verify payment details through this conversation.",
    hints: ["My account number is LN-9876543", "I paid ₹15,000 via UPI on 15th March", "I couldn't pay due to job loss", "Payment will be done by end of month"],
    replies: [
      "Thank you. Can you confirm the account holder's full name for verification?",
      "Noted. What payment mode did you use — UPI, cash, NEFT or cheque?",
      "I understand. What is the reason for the payment delay?",
      "When can you make the next payment? We can arrange a follow-up.",
      "I've recorded the payment details. Is there anything else to note?",
    ],
    extractLabel: 'Payment extraction',
    extractFields: (msgs) => {
      const text = msgs.map(m => m.text).join(' ').toLowerCase()
      const acct = text.match(/ln[-\s]?\d+|account\s+[\w-]+/i)
      const amount = text.match(/₹[\d,]+|rs\.?\s*[\d,]+|\d+,\d+/i)
      const mode = /upi|phonepe|gpay|neft|cash|cheque/.test(text) ? text.match(/upi|phonepe|gpay|neft|cash|cheque/i)?.[0] : null
      const date = text.match(/\d{1,2}(st|nd|rd|th)?\s+(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec|\d{1,2})/i)
      return [
        { key: 'Account', val: acct ? acct[0].toUpperCase() : '—', color: 'text-blue-400' },
        { key: 'Amount', val: amount ? amount[0] : '—', color: 'text-green-400' },
        { key: 'Mode', val: mode ? mode.charAt(0).toUpperCase() + mode.slice(1) : '—', color: 'text-cyan-400' },
        { key: 'Date', val: date ? date[0] : '—', color: 'text-violet-400' },
      ]
    },
  },
}

const WaveBar = ({ active, i }) => (
  <motion.div
    className="w-[3px] rounded-full bg-gradient-to-t from-blue-600 to-cyan-400"
    animate={active ? { scaleY: [0.2, Math.sin(i * 0.8) * 0.5 + 0.6, 0.2] } : { scaleY: 0.15 }}
    transition={{ duration: 0.5 + (i % 3) * 0.2, repeat: active ? Infinity : 0, delay: i * 0.06, ease: 'easeInOut' }}
    style={{ height: '100%', originY: 1 }}
  />
)

export default function Demo() {
  const [domain, setDomain] = useState('healthcare')
  const d = DOMAINS[domain]
  const [messages, setMessages] = useState([{ id: 1, role: 'ai', text: d.greeting }])
  const [input, setInput] = useState('')
  const [recording, setRecording] = useState(false)
  const [typing, setTyping] = useState(false)
  const [replyIdx, setReplyIdx] = useState(0)
  const [copied, setCopied] = useState(false)
  const [insights, setInsights] = useState({ language: 'Detecting...', intent: '—', confidence: 0, entities: [], suggestion: 'Start the conversation to see AI suggestions' })
  const endRef = useRef(null)
  const navigate = useNavigate()

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [messages, typing])

  const switchDomain = (key) => {
    setDomain(key)
    setMessages([{ id: Date.now(), role: 'ai', text: DOMAINS[key].greeting }])
    setInsights({ language: 'Detecting...', intent: '—', confidence: 0, entities: [], suggestion: 'Start the conversation to see AI suggestions' })
    setReplyIdx(0)
    setInput('')
  }

  const updateInsights = (allMsgs) => {
    const entities = d.extractFields(allMsgs)
    const filled = entities.filter(e => e.val !== '—').length
    setInsights({
      language: 'English',
      intent: domain === 'healthcare' ? 'Symptom Report' : 'Payment Query',
      confidence: Math.min(95, 45 + filled * 14),
      entities,
      suggestion: d.replies[(replyIdx) % d.replies.length],
    })
  }

  const handleSend = (text) => {
    const msg = text || input
    if (!msg.trim()) return
    const userMsg = { id: Date.now(), role: 'user', text: msg }
    const newMsgs = [...messages, userMsg]
    setMessages(newMsgs)
    updateInsights(newMsgs)
    setInput('')
    setTyping(true)
    setTimeout(() => {
      setTyping(false)
      const aiMsg = { id: Date.now() + 1, role: 'ai', text: d.replies[replyIdx % d.replies.length] }
      setMessages(prev => [...prev, aiMsg])
      setReplyIdx(r => r + 1)
    }, 1400)
  }

  const handleCopyJSON = () => {
    const json = JSON.stringify({ domain, session: `#${Math.floor(Math.random()*9000)+1000}`, language: insights.language, intent: insights.intent, confidence: (insights.confidence / 100).toFixed(2), entities: Object.fromEntries(insights.entities.map(e => [e.key.toLowerCase().replace(/ /g,'_'), e.val])) }, null, 2)
    navigator.clipboard.writeText(json).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000) })
  }

  return (
    <div className="min-h-screen bg-[#0b1220] flex flex-col">
      {/* Top Bar */}
      <div className="sticky top-0 z-10 bg-[#0f172a]/95 backdrop-blur-xl border-b border-white/5 px-6 py-3.5 flex items-center gap-4 flex-shrink-0">
        <Link to="/" className="flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors text-sm">
          <ArrowLeft size={14} /> Back
        </Link>
        <div className="w-px h-4 bg-white/10" />
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center">
            <Zap size={12} className="text-white" />
          </div>
          <span className="font-bold text-white text-sm">IntelliVoice <span className="text-blue-400">Live Demo</span></span>
        </div>

        {/* Domain switcher */}
        <div className="flex items-center gap-1 bg-[#111827] border border-white/8 rounded-xl p-1 ml-4">
          {Object.entries(DOMAINS).map(([key, val]) => (
            <button key={key} onClick={() => switchDomain(key)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                domain === key ? `${val.bg} ${val.color} border ${val.border}` : 'text-slate-500 hover:text-slate-300'
              }`}>
              <val.icon size={11} /> {val.label}
            </button>
          ))}
        </div>

        <div className="ml-auto flex items-center gap-3">
          <button onClick={() => switchDomain(domain)}
            className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-white bg-white/5 border border-white/8 rounded-lg px-3 py-1.5 transition-all">
            <RotateCcw size={11} /> Reset
          </button>
          <motion.div animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 2, repeat: Infinity }}
            className="flex items-center gap-1.5 text-xs text-green-400 bg-green-400/10 border border-green-400/20 rounded-full px-3 py-1">
            <span className="w-1.5 h-1.5 bg-green-400 rounded-full" /> Live session
          </motion.div>
          <button onClick={() => navigate('/dashboard')}
            className="text-xs text-blue-400 hover:text-blue-300 bg-blue-500/10 border border-blue-500/20 rounded-lg px-3 py-1.5 transition-all font-medium">
            Open workspace →
          </button>
        </div>
      </div>

      {/* Main layout */}
      <div className="flex-1 max-w-6xl mx-auto w-full px-4 py-5 grid lg:grid-cols-[1fr_320px] gap-5" style={{ minHeight: 'calc(100vh - 57px)' }}>

        {/* Conversation panel */}
        <div className="flex flex-col bg-[#111827] border border-white/8 rounded-2xl overflow-hidden">
          <div className="flex items-center gap-3 px-5 py-4 border-b border-white/5 bg-[#0f172a]">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-violet-500 flex items-center justify-center">
              <Brain size={14} className="text-white" />
            </div>
            <div>
              <div className="text-sm font-semibold text-white">AI Conversation Panel</div>
              <div className="text-xs text-slate-500">Type or use mic · {d.label} mode</div>
            </div>
            <div className={`ml-auto text-xs font-semibold ${d.color} ${d.bg} border ${d.border} rounded-full px-2.5 py-0.5 flex items-center gap-1`}>
              <d.icon size={10} /> {d.label}
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            <AnimatePresence initial={false}>
              {messages.map(msg => (
                <motion.div key={msg.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                  className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  {msg.role === 'ai' && (
                    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Brain size={11} className="text-white" />
                    </div>
                  )}
                  <div className={`max-w-[78%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-blue-600 text-white rounded-br-sm'
                      : 'bg-[#1e293b] text-slate-300 border border-white/5 rounded-bl-sm'
                  }`}>{msg.text}</div>
                </motion.div>
              ))}
            </AnimatePresence>
            {typing && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-3">
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center flex-shrink-0">
                  <Brain size={11} className="text-white" />
                </div>
                <div className="bg-[#1e293b] border border-white/5 rounded-2xl rounded-bl-sm px-4 py-3 flex gap-1 items-center h-10">
                  {[0,1,2].map(i => (
                    <motion.div key={i} className="w-1.5 h-1.5 bg-slate-500 rounded-full"
                      animate={{ y: [0,-4,0] }} transition={{ duration: 0.6, repeat: Infinity, delay: i*0.15 }} />
                  ))}
                </div>
              </motion.div>
            )}
            <div ref={endRef} />
          </div>

          {/* Try hints */}
          <div className="px-5 py-3 border-t border-white/5 bg-[#0f172a]/50">
            <div className="text-[10px] text-slate-600 mb-2">Try saying...</div>
            <div className="flex flex-wrap gap-1.5">
              {d.hints.map(hint => (
                <button key={hint} onClick={() => handleSend(hint)}
                  className="text-[11px] text-slate-500 hover:text-white bg-white/[0.03] hover:bg-white/[0.07] border border-white/5 rounded-lg px-2.5 py-1 transition-all max-w-[200px] truncate">
                  "{hint}"
                </button>
              ))}
            </div>
          </div>

          {/* Recording bar */}
          <AnimatePresence>
            {recording && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                className="mx-4 mb-2 bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-2.5 flex items-center gap-3">
                <span className="w-2 h-2 bg-red-400 rounded-full animate-pulse" />
                <span className="text-xs text-red-400 font-medium">Recording in progress</span>
                <div className="flex items-center gap-[2px] h-5 mx-2">
                  {Array.from({ length: 18 }).map((_, i) => <WaveBar key={i} active i={i} />)}
                </div>
                <span className="ml-auto text-xs text-slate-600 font-mono">00:08</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Input */}
          <div className="px-4 py-4 border-t border-white/5 bg-[#0f172a] flex items-center gap-2">
            <motion.button whileTap={{ scale: 0.9 }} onClick={() => setRecording(r => !r)}
              className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all flex-shrink-0 ${
                recording ? 'bg-red-500/20 border border-red-500/30 text-red-400' : 'bg-blue-500/15 border border-blue-500/25 text-blue-400 hover:bg-blue-500/25'
              }`}>
              {recording ? <MicOff size={15} /> : <Mic size={15} />}
            </motion.button>
            <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleSend()}
              placeholder={domain === 'healthcare' ? 'Describe your symptoms...' : 'Share payment details...'}
              className="flex-1 bg-[#1e293b] border border-white/8 focus:border-blue-500/40 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none transition-colors" />
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.9 }} onClick={() => handleSend()} disabled={!input.trim()}
              className="w-10 h-10 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-40 flex items-center justify-center text-white transition-colors flex-shrink-0 shadow-lg shadow-blue-500/25">
              <Send size={14} />
            </motion.button>
          </div>
        </div>

        {/* Insights panel */}
        <div className="flex flex-col bg-[#111827] border border-white/8 rounded-2xl overflow-hidden">
          <div className="flex items-center justify-between px-4 py-4 border-b border-white/5 bg-[#0f172a]">
            <div className="flex items-center gap-2">
              <Brain size={14} className="text-violet-400" />
              <span className="text-sm font-semibold text-white">Live AI Insights</span>
            </div>
            <motion.div animate={{ opacity: [0.4,1,0.4] }} transition={{ duration: 2, repeat: Infinity }}
              className="text-xs text-green-400">● Live</motion.div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {/* Language + Intent */}
            <div className="grid grid-cols-2 gap-2">
              <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-3">
                <div className="flex items-center gap-1.5 mb-1"><Globe size={10} className="text-blue-400" /><span className="text-[10px] text-slate-500 uppercase tracking-wide">Language</span></div>
                <div className="text-sm font-semibold text-blue-300">{insights.language}</div>
              </div>
              <div className="bg-violet-500/10 border border-violet-500/20 rounded-xl p-3">
                <div className="flex items-center gap-1.5 mb-1"><Target size={10} className="text-violet-400" /><span className="text-[10px] text-slate-500 uppercase tracking-wide">Intent</span></div>
                <div className="text-sm font-semibold text-violet-300">{insights.intent}</div>
              </div>
            </div>

            {/* Confidence */}
            <div className="bg-[#0f172a] border border-white/5 rounded-xl p-3">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-1.5"><Shield size={11} className="text-green-400" /><span className="text-[10px] text-slate-500 uppercase tracking-wide">Confidence</span></div>
                <span className="text-sm font-bold text-green-400">{insights.confidence}%</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-1.5">
                <motion.div animate={{ width: `${insights.confidence}%` }} transition={{ duration: 0.5 }}
                  className="h-1.5 rounded-full bg-gradient-to-r from-green-500 to-cyan-400" />
              </div>
            </div>

            {/* Extracted entities */}
            <div className="bg-[#0f172a] border border-white/5 rounded-xl p-3">
              <div className="text-[10px] text-slate-500 uppercase tracking-wide mb-3">{d.extractLabel}</div>
              <div className="space-y-2">
                <AnimatePresence>
                  {insights.entities.map((e, i) => (
                    <motion.div key={`${e.key}-${i}`} initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }}
                      className="flex justify-between items-center">
                      <span className="text-xs text-slate-500">{e.key}</span>
                      <span className={`text-xs font-medium ${e.color}`}>{e.val}</span>
                    </motion.div>
                  ))}
                </AnimatePresence>
                {insights.entities.length === 0 && (
                  <div className="text-xs text-slate-600 italic">Waiting for input...</div>
                )}
              </div>
            </div>

            {/* Suggestion */}
            <div className="bg-gradient-to-br from-yellow-500/10 to-orange-500/10 border border-yellow-500/20 rounded-xl p-3">
              <div className="flex items-center gap-1.5 mb-2"><Lightbulb size={11} className="text-yellow-400" /><span className="text-[10px] text-slate-500 uppercase tracking-wide">AI suggestion</span></div>
              <AnimatePresence mode="wait">
                <motion.p key={insights.suggestion} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  className="text-xs text-slate-300 italic leading-relaxed">{insights.suggestion}</motion.p>
              </AnimatePresence>
            </div>

            {/* JSON output */}
            <div className="bg-[#0b1220] border border-white/5 rounded-xl p-3">
              <div className="flex items-center justify-between mb-2">
                <div className="text-[10px] text-slate-600 font-mono">structured_output.json</div>
                <button onClick={handleCopyJSON}
                  className="flex items-center gap-1 text-[10px] text-slate-500 hover:text-blue-400 transition-colors">
                  {copied ? <CheckCircle2 size={11} className="text-green-400" /> : <Copy size={11} />}
                  {copied ? 'Copied!' : 'Copy'}
                </button>
              </div>
              <pre className="text-[10px] font-mono text-slate-400 leading-relaxed overflow-x-hidden">
{`{
  "domain": "${domain}",
  "language": "${insights.language}",
  "intent": "${insights.intent}",
  "confidence": ${(insights.confidence/100).toFixed(2)},
  "entities": {
${insights.entities.map(e => `    "${e.key.toLowerCase().replace(/ /g,'_')}": "${e.val}"`).join(',\n')}
  }
}`}
              </pre>
            </div>
          </div>

          <div className="px-4 pb-4 pt-2">
            <Link to="/dashboard">
              <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                className="w-full bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white text-sm py-2.5 rounded-xl font-semibold shadow-lg shadow-blue-500/20 transition-all">
                Open full workspace →
              </motion.button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
