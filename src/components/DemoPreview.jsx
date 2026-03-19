import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Mic, Send, Brain, ArrowRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const messages = [
  { role: 'ai', text: 'Hello! How can I assist you today? Please describe your concern.' },
  { role: 'user', text: 'I have been having a fever for the past 2 days.' },
  { role: 'ai', text: 'I understand. Are you also experiencing any cough, headache, or body ache?' },
  { role: 'user', text: 'Yes, mild cough and headache.' },
  { role: 'ai', text: 'Thank you. Have you taken any medication so far?' },
]

export default function DemoPreview() {
  const navigate = useNavigate()

  return (
    <section id="demo" className="py-24 relative">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/6 rounded-full blur-[120px] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-1.5 mb-6">
            <span className="text-blue-400 text-xs font-medium tracking-wider uppercase">Live Demo</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            See it in{' '}
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              action
            </span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Real-time conversation analysis with live AI insights extracted from every turn.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Conversation Panel */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-[#111827] border border-white/8 rounded-2xl overflow-hidden shadow-xl"
          >
            {/* Header */}
            <div className="flex items-center gap-3 px-5 py-4 border-b border-white/5">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="font-semibold text-white text-sm">Conversation Panel</span>
              <div className="ml-auto flex items-center gap-1.5 text-xs text-slate-500">
                <span>Session #4821</span>
              </div>
            </div>

            {/* Messages */}
            <div className="p-5 space-y-4 min-h-[280px]">
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {msg.role === 'ai' && (
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center mr-2 flex-shrink-0 mt-1">
                      <Brain size={10} className="text-white" />
                    </div>
                  )}
                  <div className={`max-w-[75%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-blue-600 text-white rounded-br-sm'
                      : 'bg-[#1e293b] text-slate-300 border border-white/5 rounded-bl-sm'
                  }`}>
                    {msg.text}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Input */}
            <div className="px-5 py-4 border-t border-white/5 flex items-center gap-3">
              <button className="w-9 h-9 rounded-xl bg-blue-500/15 border border-blue-500/25 flex items-center justify-center text-blue-400 hover:bg-blue-500/25 transition-colors">
                <Mic size={15} />
              </button>
              <div className="flex-1 bg-[#1e293b] border border-white/8 rounded-xl px-4 py-2.5 text-sm text-slate-500">
                Type your message...
              </div>
              <button className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white hover:bg-blue-500 transition-colors">
                <Send size={14} />
              </button>
            </div>
          </motion.div>

          {/* Insights Panel */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="bg-[#111827] border border-white/8 rounded-2xl overflow-hidden shadow-xl"
          >
            <div className="flex items-center gap-3 px-5 py-4 border-b border-white/5">
              <Brain size={14} className="text-violet-400" />
              <span className="font-semibold text-white text-sm">Live AI Insights</span>
              <div className="ml-auto">
                <motion.div
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="text-xs text-green-400 bg-green-400/10 border border-green-400/20 rounded-full px-2.5 py-0.5"
                >
                  Live
                </motion.div>
              </div>
            </div>

            <div className="p-5 space-y-4">
              {/* Basic Info */}
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: 'Language', value: 'English', color: 'text-blue-400', bg: 'bg-blue-500/10 border-blue-500/20' },
                  { label: 'Intent', value: 'Health Check', color: 'text-violet-400', bg: 'bg-violet-500/10 border-violet-500/20' },
                ].map(item => (
                  <div key={item.label} className={`${item.bg} border rounded-xl p-3`}>
                    <div className="text-xs text-slate-500 mb-1">{item.label}</div>
                    <div className={`text-sm font-semibold ${item.color}`}>{item.value}</div>
                  </div>
                ))}
              </div>

              {/* Confidence */}
              <div className="bg-[#0f172a] border border-white/5 rounded-xl p-4">
                <div className="flex justify-between mb-2">
                  <span className="text-xs text-slate-500">Confidence Score</span>
                  <span className="text-xs font-bold text-green-400">92%</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-2">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: '92%' }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="h-2 rounded-full bg-gradient-to-r from-green-500 to-cyan-400"
                  />
                </div>
              </div>

              {/* Extracted Data */}
              <div className="bg-[#0f172a] border border-white/5 rounded-xl p-4">
                <div className="text-xs text-slate-400 font-medium mb-3">Extracted Data</div>
                <div className="space-y-2">
                  {[
                    { key: 'Symptom', val: 'Fever, Mild Cough' },
                    { key: 'Duration', val: '2 days' },
                    { key: 'Headache', val: 'Positive' },
                    { key: 'Risk Level', val: 'Medium' },
                  ].map(item => (
                    <div key={item.key} className="flex justify-between">
                      <span className="text-xs text-slate-500">{item.key}</span>
                      <span className="text-xs font-medium text-slate-300">{item.val}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Suggestion */}
              <div className="bg-gradient-to-br from-violet-500/10 to-blue-500/10 border border-violet-500/20 rounded-xl p-4">
                <div className="text-xs text-violet-400 font-medium mb-2">Suggested Next Question</div>
                <div className="text-sm text-slate-300 italic">
                  "Have you taken any medication so far?"
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.04, boxShadow: '0 0 30px rgba(59,130,246,0.3)' }}
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate('/demo')}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-cyan-500 text-white font-semibold px-8 py-4 rounded-xl shadow-xl shadow-blue-500/25 transition-all duration-200"
          >
            Open Full Demo
            <ArrowRight size={16} />
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
