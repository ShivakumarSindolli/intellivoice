import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Book } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const docLinks = ['Overview', 'Architecture', 'API Endpoints', 'Use Cases', 'Tech Stack']

const codeSnippet = `# IntelliVoice AI - REST API
POST /api/v1/conversation/analyze

# Request
{
  "audio_url": "https://...",
  "language": "auto",
  "extract_fields": [
    "symptoms", "duration",
    "intent", "entities"
  ]
}

# Response
{
  "transcript": "I have fever...",
  "language": "en",
  "intent": "symptom_report",
  "confidence": 0.92,
  "entities": {
    "symptom": ["fever", "cough"],
    "duration": "2 days"
  }
}`

export default function DocsPreview() {
  const [activeDoc, setActiveDoc] = useState('API Endpoints')
  const navigate = useNavigate()

  return (
    <section id="docs" className="py-24 relative">
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-cyan-600/6 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/20 rounded-full px-4 py-1.5 mb-6">
            <Book size={12} className="text-green-400" />
            <span className="text-green-400 text-xs font-medium tracking-wider uppercase">Developer Docs</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Built for{' '}
            <span className="bg-gradient-to-r from-green-400 to-cyan-400 bg-clip-text text-transparent">
              developers
            </span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Simple REST APIs, comprehensive docs, and SDKs for seamless integration.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-[220px_1fr] gap-6">
          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-[#111827] border border-white/8 rounded-2xl p-4 h-fit"
          >
            <div className="text-xs text-slate-500 font-medium uppercase tracking-wider mb-3 px-2">Contents</div>
            <div className="space-y-1">
              {docLinks.map((link) => (
                <button
                  key={link}
                  onClick={() => setActiveDoc(link)}
                  className={`w-full text-left text-sm px-3 py-2 rounded-lg transition-all duration-150 ${
                    activeDoc === link
                      ? 'bg-blue-500/15 text-blue-400 border border-blue-500/20'
                      : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {link}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Main Content */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="bg-[#111827] border border-white/8 rounded-2xl overflow-hidden"
          >
            {/* Code header */}
            <div className="flex items-center gap-2 px-5 py-4 border-b border-white/5 bg-[#0f172a]">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/60" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                <div className="w-3 h-3 rounded-full bg-green-500/60" />
              </div>
              <span className="text-xs font-mono text-slate-500 ml-2">api-reference.py</span>
              <div className="ml-auto">
                <span className="text-xs text-green-400 bg-green-400/10 border border-green-400/20 rounded px-2 py-0.5">v2.1.0</span>
              </div>
            </div>

            {/* Code */}
            <div className="p-6">
              <pre className="text-sm font-mono text-slate-300 leading-relaxed overflow-x-auto">
                {codeSnippet.split('\n').map((line, i) => (
                  <div key={i} className="flex gap-4">
                    <span className="text-slate-700 select-none w-6 text-right flex-shrink-0">{i + 1}</span>
                    <span className={
                      line.startsWith('#') ? 'text-slate-500' :
                      line.includes('"') ? 'text-green-400' :
                      line.includes(':') && !line.includes('//') ? 'text-blue-300' :
                      'text-slate-300'
                    }>
                      {line || ' '}
                    </span>
                  </div>
                ))}
              </pre>
            </div>

            {/* Architecture quick view */}
            <div className="px-6 pb-6">
              <div className="bg-[#0f172a] border border-white/5 rounded-xl p-4">
                <div className="text-xs text-slate-500 mb-3">Architecture Overview</div>
                <div className="flex items-center gap-2 flex-wrap">
                  {['Audio', 'ASR', 'LLM', 'Extraction', 'Storage', 'Dashboard'].map((node, i) => (
                    <React.Fragment key={node}>
                      <div className="text-xs bg-blue-500/15 border border-blue-500/25 rounded-lg px-3 py-1.5 text-blue-300">
                        {node}
                      </div>
                      {i < 5 && <span className="text-slate-600 text-xs">→</span>}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate('/docs')}
            className="inline-flex items-center gap-2 bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 text-white font-semibold px-7 py-3.5 rounded-xl transition-all duration-200"
          >
            View Full Docs
            <ArrowRight size={15} />
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
