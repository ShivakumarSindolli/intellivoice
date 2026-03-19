import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Mic, Send, Paperclip, Brain, MicOff, Square } from 'lucide-react'

const initialMessages = [
  { id: 1, role: 'ai', text: 'Hello! I\'m your AI health assistant. Please describe your concern and I\'ll help analyze and extract key information.', time: '14:01' },
  { id: 2, role: 'user', text: 'I have been having a fever for the past 2 days.', time: '14:02' },
  { id: 3, role: 'ai', text: 'I understand you\'re experiencing a fever for 2 days. Are you also experiencing any cough, headache, or body ache?', time: '14:02' },
  { id: 4, role: 'user', text: 'Yes, I have a mild cough and headache.', time: '14:03' },
  { id: 5, role: 'ai', text: 'Thank you for sharing that. Have you taken any medication so far? Also, have you been in contact with anyone who was recently unwell?', time: '14:03' },
]

const WaveformBars = ({ active }) => (
  <div className="flex items-center gap-[2px] h-5">
    {Array.from({ length: 16 }).map((_, i) => (
      <motion.div
        key={i}
        className="w-[2px] rounded-full bg-blue-400"
        animate={active ? {
          scaleY: [0.3, Math.random() * 0.7 + 0.4, 0.3],
        } : { scaleY: 0.2 }}
        transition={{
          duration: 0.6 + Math.random() * 0.4,
          repeat: active ? Infinity : 0,
          delay: i * 0.04,
          ease: 'easeInOut',
        }}
        style={{ height: '100%', originY: 1 }}
      />
    ))}
  </div>
)

export default function ConversationPanel({ onNewMessage, onInsightUpdate }) {
  const [messages, setMessages] = useState(initialMessages)
  const [input, setInput] = useState('')
  const [recording, setRecording] = useState(false)
  const [typing, setTyping] = useState(false)
  const endRef = useRef(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, typing])

  const aiResponses = [
    "I understand. Based on your symptoms, this sounds like it could be a viral infection. Can you tell me your temperature reading if you have a thermometer?",
    "That's helpful information. Have you experienced any shortness of breath or chest pain?",
    "I've noted all your symptoms. Let me generate a structured report for this session.",
    "Are you currently taking any prescribed medications or supplements?",
  ]

  const handleSend = () => {
    if (!input.trim()) return
    const userMsg = { id: Date.now(), role: 'user', text: input, time: new Date().toLocaleTimeString('en', { hour: '2-digit', minute: '2-digit' }) }
    setMessages(prev => [...prev, userMsg])
    onNewMessage?.(input)
    setInput('')
    setTyping(true)

    setTimeout(() => {
      setTyping(false)
      const aiMsg = {
        id: Date.now() + 1,
        role: 'ai',
        text: aiResponses[Math.floor(Math.random() * aiResponses.length)],
        time: new Date().toLocaleTimeString('en', { hour: '2-digit', minute: '2-digit' })
      }
      setMessages(prev => [...prev, aiMsg])
      onInsightUpdate?.()
    }, 1800)
  }

  const toggleRecording = () => setRecording(r => !r)

  return (
    <div className="flex flex-col h-full bg-[#0b1220]">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-white/5 bg-[#0f172a]">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-violet-500 flex items-center justify-center">
            <Brain size={14} className="text-white" />
          </div>
          <div>
            <div className="text-sm font-semibold text-white">AI Health Assistant</div>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
              <span className="text-xs text-slate-500">Active Session · #4821</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-600 font-mono">EN + KN</span>
          <div className="text-xs bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-full px-2.5 py-0.5">
            Live
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-5 py-5 space-y-4">
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {msg.role === 'ai' && (
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center flex-shrink-0 mt-1 shadow-lg shadow-blue-500/20">
                  <Brain size={12} className="text-white" />
                </div>
              )}
              <div className={`max-w-[75%] group`}>
                <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                  msg.role === 'user'
                    ? 'bg-blue-600 text-white rounded-br-sm shadow-lg shadow-blue-600/20'
                    : 'bg-[#1e293b] text-slate-300 border border-white/5 rounded-bl-sm'
                }`}>
                  {msg.text}
                </div>
                <div className={`text-[10px] text-slate-600 mt-1 ${msg.role === 'user' ? 'text-right' : 'text-left'}`}>
                  {msg.time}
                </div>
              </div>
              {msg.role === 'user' && (
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-slate-600 to-slate-700 flex items-center justify-center flex-shrink-0 mt-1 text-xs font-bold text-white">
                  R
                </div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Typing Indicator */}
        <AnimatePresence>
          {typing && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="flex gap-3 items-end"
            >
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center flex-shrink-0">
                <Brain size={12} className="text-white" />
              </div>
              <div className="bg-[#1e293b] border border-white/5 rounded-2xl rounded-bl-sm px-4 py-3">
                <div className="flex gap-1 items-center h-4">
                  {[0, 1, 2].map(i => (
                    <motion.div
                      key={i}
                      className="w-1.5 h-1.5 bg-slate-500 rounded-full"
                      animate={{ y: [0, -4, 0] }}
                      transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        <div ref={endRef} />
      </div>

      {/* Recording Indicator */}
      <AnimatePresence>
        {recording && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="mx-5 mb-2 bg-red-500/10 border border-red-500/25 rounded-xl px-4 py-2.5 flex items-center gap-3"
          >
            <span className="w-2 h-2 bg-red-400 rounded-full animate-pulse" />
            <span className="text-xs text-red-400 font-medium">Recording...</span>
            <WaveformBars active={true} />
            <span className="ml-auto text-xs text-slate-500">0:07</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Input Bar */}
      <div className="px-5 py-4 border-t border-white/5 bg-[#0f172a]">
        <div className="flex items-center gap-2">
          <button className="w-9 h-9 rounded-xl bg-white/5 hover:bg-white/10 border border-white/8 flex items-center justify-center text-slate-500 hover:text-slate-300 transition-all flex-shrink-0">
            <Paperclip size={15} />
          </button>
          <motion.button
            whileTap={{ scale: 0.92 }}
            onClick={toggleRecording}
            className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all flex-shrink-0 ${
              recording
                ? 'bg-red-500/20 border border-red-500/30 text-red-400'
                : 'bg-white/5 hover:bg-blue-500/15 border border-white/8 hover:border-blue-500/25 text-slate-500 hover:text-blue-400'
            }`}
          >
            {recording ? <MicOff size={15} /> : <Mic size={15} />}
          </motion.button>
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSend()}
            placeholder="Type your message..."
            className="flex-1 bg-[#1e293b] border border-white/8 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-blue-500/40 transition-colors"
          />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.92 }}
            onClick={handleSend}
            className="w-9 h-9 rounded-xl bg-blue-600 hover:bg-blue-500 flex items-center justify-center text-white transition-colors flex-shrink-0 shadow-lg shadow-blue-500/25"
          >
            <Send size={14} />
          </motion.button>
        </div>
      </div>
    </div>
  )
}
