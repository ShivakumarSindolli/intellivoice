import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, Zap, ExternalLink } from 'lucide-react'
import { Link } from 'react-router-dom'

const sections = {
  overview: {
    title: 'Overview',
    content: (
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-white mb-3">IntelliVoice AI Platform</h2>
          <p className="text-slate-400 leading-relaxed">
            IntelliVoice AI is an end-to-end multilingual conversational intelligence platform. It captures voice input, transcribes using Whisper, analyzes with GPT-4, and extracts structured data in real time — designed for healthcare, finance, and enterprise use cases.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          {[
            { title: 'Real-Time ASR', desc: 'Sub-200ms transcription using Whisper Large v3', color: 'border-blue-500/25 bg-blue-500/8' },
            { title: 'Multilingual', desc: 'English, Hindi, Kannada with auto-detect', color: 'border-violet-500/25 bg-violet-500/8' },
            { title: 'LLM-Powered', desc: 'GPT-4 Turbo for intent and entity extraction', color: 'border-cyan-500/25 bg-cyan-500/8' },
            { title: 'REST API', desc: 'Simple endpoints with JSON responses', color: 'border-green-500/25 bg-green-500/8' },
          ].map(c => (
            <div key={c.title} className={`${c.color} border rounded-xl p-4`}>
              <div className="font-semibold text-white text-sm mb-1">{c.title}</div>
              <div className="text-xs text-slate-400">{c.desc}</div>
            </div>
          ))}
        </div>
      </div>
    )
  },
  architecture: {
    title: 'Architecture',
    content: (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-white mb-3">System Architecture</h2>
        <p className="text-slate-400 mb-6">The platform uses a modular pipeline design where each stage is independently scalable.</p>
        <div className="space-y-2">
          {[
            { node: 'Audio Input', desc: 'WebRTC / File Upload', color: 'border-blue-500/35 bg-blue-500/10 text-blue-300' },
            { node: 'ASR Engine', desc: 'OpenAI Whisper Large v3', color: 'border-violet-500/35 bg-violet-500/10 text-violet-300' },
            { node: 'LLM Analysis', desc: 'GPT-4 Turbo (intent, entities, context)', color: 'border-purple-500/35 bg-purple-500/10 text-purple-300' },
            { node: 'Structured Extraction', desc: 'JSON output with entities, intent, confidence', color: 'border-cyan-500/35 bg-cyan-500/10 text-cyan-300' },
            { node: 'Storage Layer', desc: 'PostgreSQL + Redis cache', color: 'border-green-500/35 bg-green-500/10 text-green-300' },
            { node: 'Dashboard & API', desc: 'FastAPI backend + React frontend', color: 'border-orange-500/35 bg-orange-500/10 text-orange-300' },
          ].map((n, i) => (
            <React.Fragment key={n.node}>
              <div className={`${n.color} border rounded-xl px-4 py-3 flex justify-between items-center`}>
                <span className="font-medium text-sm">{n.node}</span>
                <span className="text-xs text-slate-500">{n.desc}</span>
              </div>
              {i < 5 && <div className="flex justify-center text-slate-700">↓</div>}
            </React.Fragment>
          ))}
        </div>
      </div>
    )
  },
  api: {
    title: 'API Endpoints',
    content: (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-white mb-3">REST API Reference</h2>
        {[
          {
            method: 'POST', path: '/api/v1/conversation/analyze',
            desc: 'Analyze audio or text and return structured extraction',
            code: `fetch('/api/v1/conversation/analyze', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json',
              'Authorization': 'Bearer YOUR_KEY' },
  body: JSON.stringify({
    audio_url: "https://...",
    language: "auto",
    extract_fields: ["symptoms","intent","entities"]
  })
})`,
          },
          {
            method: 'GET', path: '/api/v1/session/:id',
            desc: 'Retrieve a session transcript and extracted data',
            code: `fetch('/api/v1/session/4821', {
  headers: { 'Authorization': 'Bearer YOUR_KEY' }
})`,
          },
          {
            method: 'POST', path: '/api/v1/report/generate',
            desc: 'Generate a structured PDF report from a session',
            code: `fetch('/api/v1/report/generate', {
  method: 'POST',
  body: JSON.stringify({ session_id: "4821",
                         template: "healthcare" })
})`,
          },
        ].map(ep => (
          <div key={ep.path} className="bg-[#111827] border border-white/8 rounded-2xl overflow-hidden">
            <div className="px-4 py-3 border-b border-white/5 flex items-center gap-3">
              <span className={`text-xs font-bold font-mono px-2 py-0.5 rounded ${
                ep.method === 'POST' ? 'bg-green-500/20 text-green-400' : 'bg-blue-500/20 text-blue-400'
              }`}>{ep.method}</span>
              <code className="text-sm text-slate-300 font-mono">{ep.path}</code>
            </div>
            <div className="px-4 py-3">
              <p className="text-sm text-slate-400 mb-3">{ep.desc}</p>
              <pre className="text-xs font-mono text-slate-300 bg-[#0b1220] border border-white/5 rounded-xl p-4 overflow-x-auto leading-relaxed">
                {ep.code}
              </pre>
            </div>
          </div>
        ))}
      </div>
    )
  },
  usecases: {
    title: 'Use Cases',
    content: (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-white mb-3">Use Cases</h2>
        {[
          { title: '🏥 Healthcare', desc: 'Patient intake, symptom collection, triage support. Auto-extract symptoms, duration, medications, and generate structured clinical notes.', tags: ['Symptom Extraction', 'Clinical Notes', 'Triage'] },
          { title: '💰 Finance', desc: 'KYC conversations, complaint capture, investment advisory. Extract intent, risk level, and action items from client calls automatically.', tags: ['KYC', 'Complaint Capture', 'Risk Analysis'] },
          { title: '📊 Surveys & Research', desc: 'Multilingual survey collection from rural or diverse populations. Auto-transcribe and extract structured data from open-ended responses.', tags: ['Multilingual', 'Data Collection', 'Analysis'] },
          { title: '🎓 Education', desc: 'Student interaction analysis, feedback capture, comprehension checks via voice in multiple regional languages.', tags: ['Feedback', 'Assessment', 'Regional Languages'] },
        ].map(uc => (
          <div key={uc.title} className="bg-[#111827] border border-white/8 rounded-2xl p-5">
            <div className="text-base font-bold text-white mb-2">{uc.title}</div>
            <p className="text-sm text-slate-400 mb-3 leading-relaxed">{uc.desc}</p>
            <div className="flex flex-wrap gap-2">
              {uc.tags.map(t => (
                <span key={t} className="text-xs bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-full px-2.5 py-0.5">{t}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    )
  },
  techstack: {
    title: 'Tech Stack',
    content: (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-white mb-3">Technology Stack</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {[
            { layer: 'Frontend', items: [{ name: 'React 18', role: 'UI Framework' }, { name: 'Vite', role: 'Build Tool' }, { name: 'Tailwind CSS', role: 'Styling' }, { name: 'Framer Motion', role: 'Animations' }], color: 'border-blue-500/25 bg-blue-500/5' },
            { layer: 'Backend', items: [{ name: 'FastAPI', role: 'REST API' }, { name: 'Python 3.11', role: 'Runtime' }, { name: 'Pydantic', role: 'Validation' }, { name: 'Uvicorn', role: 'ASGI Server' }], color: 'border-green-500/25 bg-green-500/5' },
            { layer: 'AI / ML', items: [{ name: 'OpenAI Whisper', role: 'Speech-to-Text' }, { name: 'GPT-4 Turbo', role: 'LLM Analysis' }, { name: 'LangChain', role: 'Chain Orchestration' }, { name: 'Transformers', role: 'NLP Models' }], color: 'border-violet-500/25 bg-violet-500/5' },
            { layer: 'Infrastructure', items: [{ name: 'PostgreSQL', role: 'Primary DB' }, { name: 'Redis', role: 'Cache / Queue' }, { name: 'Docker', role: 'Containerization' }, { name: 'AWS S3', role: 'Audio Storage' }], color: 'border-orange-500/25 bg-orange-500/5' },
          ].map(s => (
            <div key={s.layer} className={`${s.color} border rounded-2xl p-4`}>
              <div className="text-sm font-bold text-white mb-3">{s.layer}</div>
              <div className="space-y-2">
                {s.items.map(i => (
                  <div key={i.name} className="flex justify-between">
                    <span className="text-sm font-medium text-slate-300">{i.name}</span>
                    <span className="text-xs text-slate-500">{i.role}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }
}

export default function Docs() {
  const [active, setActive] = useState('overview')
  const keys = Object.keys(sections)

  return (
    <div className="min-h-screen bg-[#0b1220]">
      {/* Navbar */}
      <div className="sticky top-0 z-10 bg-[#0f172a]/90 backdrop-blur-xl border-b border-white/5 px-6 py-4 flex items-center gap-4">
        <Link to="/" className="flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors text-sm">
          <ArrowLeft size={15} />
          <span>Back</span>
        </Link>
        <div className="w-px h-4 bg-white/10" />
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center">
            <Zap size={12} className="text-white" />
          </div>
          <span className="font-bold text-white text-sm">IntelliVoice <span className="text-green-400">Docs</span></span>
        </div>
        <div className="ml-auto">
          <span className="text-xs text-slate-500 font-mono">v2.1.0</span>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-[220px_1fr] gap-6">
          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-[#111827] border border-white/8 rounded-2xl p-4 h-fit sticky top-24"
          >
            <div className="text-[10px] text-slate-600 uppercase tracking-widest mb-3 px-2">Documentation</div>
            {keys.map(key => (
              <button
                key={key}
                onClick={() => setActive(key)}
                className={`w-full text-left text-sm px-3 py-2.5 rounded-xl mb-1 transition-all duration-150 ${
                  active === key
                    ? 'bg-blue-500/15 text-blue-400 border border-blue-500/20 font-medium'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {sections[key].title}
              </button>
            ))}
            <div className="mt-4 pt-4 border-t border-white/5">
              <Link to="/dashboard">
                <button className="w-full text-xs text-center text-blue-400 hover:text-blue-300 flex items-center justify-center gap-1.5 transition-colors">
                  <ExternalLink size={11} />
                  Open Dashboard
                </button>
              </Link>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="bg-[#111827] border border-white/8 rounded-2xl p-7 min-h-[500px]"
          >
            {sections[active].content}
          </motion.div>
        </div>
      </div>
    </div>
  )
}
