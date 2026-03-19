import React from 'react'
import { motion } from 'framer-motion'
import { Mic, Brain, Database, Volume2, Server, LayoutDashboard } from 'lucide-react'

const pipeline = [
  {
    step: '01',
    icon: Mic,
    title: 'Multilingual ASR',
    sub: 'Whisper / IndicASR',
    desc: 'Captures live or outbound call audio. Transcribes Kannada, Hindi, English, and code-mixed speech with automatic language detection.',
    color: 'text-blue-400',
    bg: 'bg-blue-500/12',
    border: 'border-blue-500/25',
    glow: 'shadow-blue-500/15',
    tags: ['Kannada', 'Hindi', 'English', 'Code-Mixed'],
  },
  {
    step: '02',
    icon: Brain,
    title: 'Conversation Manager',
    sub: 'LLM (GPT-4 / Indic LLM)',
    desc: 'Context-aware dialogue controller. Retains turn history, identifies intent, performs dynamic question branching, controls flow based on responses.',
    color: 'text-violet-400',
    bg: 'bg-violet-500/12',
    border: 'border-violet-500/25',
    glow: 'shadow-violet-500/15',
    tags: ['Intent Recognition', 'Context Memory', 'Q-Branching'],
  },
  {
    step: '03',
    icon: Database,
    title: 'Structured Extractor',
    sub: 'Domain-Adaptive NLP',
    desc: 'Extracts structured fields in real time — symptoms, diagnosis, payment status, payer identity — based on active domain configuration.',
    color: 'text-cyan-400',
    bg: 'bg-cyan-500/12',
    border: 'border-cyan-500/25',
    glow: 'shadow-cyan-500/15',
    tags: ['Healthcare Fields', 'Finance Fields', 'JSON Output'],
  },
  {
    step: '04',
    icon: Volume2,
    title: 'Multilingual TTS',
    sub: 'Natural Speech Synthesis',
    desc: 'Synthesizes AI responses back in the user\'s detected language — Kannada, Hindi, or English — closing the full voice interaction loop.',
    color: 'text-green-400',
    bg: 'bg-green-500/12',
    border: 'border-green-500/25',
    glow: 'shadow-green-500/15',
    tags: ['Kannada TTS', 'Hindi TTS', 'Auto-Language'],
  },
  {
    step: '05',
    icon: Server,
    title: 'Secure Storage',
    sub: 'PostgreSQL + Redis',
    desc: 'Compliant data handling — transcripts, structured extractions, reports stored securely. Persistent context management across sessions.',
    color: 'text-orange-400',
    bg: 'bg-orange-500/12',
    border: 'border-orange-500/25',
    glow: 'shadow-orange-500/15',
    tags: ['Compliant', 'Persistent', 'Searchable'],
  },
  {
    step: '06',
    icon: LayoutDashboard,
    title: 'Dashboard & Review',
    sub: 'Longitudinal Analytics',
    desc: 'Searchable session history, human review/correction interface, analytics-ready records, and structured report generation with export.',
    color: 'text-pink-400',
    bg: 'bg-pink-500/12',
    border: 'border-pink-500/25',
    glow: 'shadow-pink-500/15',
    tags: ['Search History', 'Editable Reports', 'Analytics'],
  },
]

export default function HowItWorks() {
  return (
    <section id="architecture" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-950/10 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-5"
        >
          <div className="inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full px-4 py-1.5 mb-5">
            <span className="text-cyan-400 text-xs font-semibold tracking-wider uppercase">System Architecture · PS §5</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            End-to-end{' '}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              pipeline
            </span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto mb-8">
            The exact pipeline from the problem statement: <code className="text-cyan-400 text-sm bg-cyan-500/10 px-2 py-0.5 rounded">ASR → Conversation Manager (LLM) → Structured Extractor → TTS</code>
          </p>
        </motion.div>

        {/* Visual Pipeline Banner */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap items-center justify-center gap-2 mb-14 bg-[#111827] border border-white/8 rounded-2xl px-6 py-4"
        >
          {[
            { label: 'ASR', color: 'text-blue-400 bg-blue-500/15 border-blue-500/25' },
            { label: 'Conversation Manager (LLM)', color: 'text-violet-400 bg-violet-500/15 border-violet-500/25' },
            { label: 'Structured Extractor', color: 'text-cyan-400 bg-cyan-500/15 border-cyan-500/25' },
            { label: 'TTS', color: 'text-green-400 bg-green-500/15 border-green-500/25' },
            { label: 'Storage', color: 'text-orange-400 bg-orange-500/15 border-orange-500/25' },
            { label: 'Dashboard', color: 'text-pink-400 bg-pink-500/15 border-pink-500/25' },
          ].map((item, i) => (
            <React.Fragment key={item.label}>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className={`text-xs font-bold font-mono px-3 py-1.5 rounded-lg border ${item.color}`}
              >
                {item.label}
              </motion.div>
              {i < 5 && (
                <motion.span
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.3 }}
                  className="text-slate-600 text-sm font-mono"
                >
                  →
                </motion.span>
              )}
            </React.Fragment>
          ))}
        </motion.div>

        {/* Steps Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {pipeline.map((s, i) => (
            <motion.div
              key={s.step}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              className={`bg-[#111827] border ${s.border} rounded-2xl p-5 shadow-lg ${s.glow} group`}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-10 h-10 rounded-xl ${s.bg} border ${s.border} flex items-center justify-center`}>
                  <s.icon size={18} className={s.color} />
                </div>
                <div>
                  <div className={`text-[10px] font-mono font-bold ${s.color}`}>{s.step}</div>
                  <div className="font-bold text-white text-sm">{s.title}</div>
                </div>
              </div>

              <div className="text-[10px] text-slate-500 font-medium mb-2">{s.sub}</div>
              <p className="text-xs text-slate-400 leading-relaxed mb-3">{s.desc}</p>

              <div className="flex flex-wrap gap-1.5">
                {s.tags.map(tag => (
                  <span key={tag} className={`text-[9px] ${s.bg} border ${s.border} ${s.color} rounded-md px-1.5 py-0.5 font-medium`}>
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tech Stack */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-10 bg-[#111827] border border-white/8 rounded-2xl p-5"
        >
          <div className="text-xs text-slate-500 mb-4 font-medium uppercase tracking-wider">Technology Stack</div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { layer: 'ASR', tech: 'OpenAI Whisper Large v3 / IndicWhisper', color: 'text-blue-400' },
              { layer: 'LLM', tech: 'GPT-4 Turbo / Mistral / IndicBERT', color: 'text-violet-400' },
              { layer: 'Backend', tech: 'FastAPI (Python) + WebSockets', color: 'text-cyan-400' },
              { layer: 'Frontend', tech: 'React 18 + Vite + Tailwind CSS', color: 'text-green-400' },
              { layer: 'TTS', tech: 'gTTS / Coqui TTS / IndicTTS', color: 'text-orange-400' },
              { layer: 'Storage', tech: 'PostgreSQL + Redis + S3', color: 'text-pink-400' },
              { layer: 'NLP', tech: 'LangChain + Transformers (HF)', color: 'text-yellow-400' },
              { layer: 'Deploy', tech: 'Docker + AWS EC2 / GCP', color: 'text-teal-400' },
            ].map(item => (
              <div key={item.layer} className="flex flex-col gap-0.5">
                <div className={`text-[10px] font-bold ${item.color}`}>{item.layer}</div>
                <div className="text-[10px] text-slate-500">{item.tech}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
