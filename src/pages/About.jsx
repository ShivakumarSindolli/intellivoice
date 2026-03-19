import React from 'react'
import { motion } from 'framer-motion'
import { Zap, Globe, Brain, Shield, Target, Users } from 'lucide-react'
import Navbar from '../components/Navbar'
import ScrollProgress from '../components/ScrollProgress'
import Footer from '../components/Footer'

const team = [
  { initials: 'AK', name: 'Arjun Kumar', role: 'Co-founder & CEO', bg: 'from-blue-500 to-violet-600', desc: 'Ex-Google, 10+ yrs AI/NLP research. Built speech systems for 5 Indian languages.' },
  { initials: 'PR', name: 'Priya Rao', role: 'Co-founder & CTO', bg: 'from-violet-500 to-pink-500', desc: 'IIT Bombay, led ASR at a top healthcare AI startup. Expert in Indic language models.' },
  { initials: 'SN', name: 'Sanjay Nair', role: 'Head of Product', bg: 'from-cyan-500 to-blue-500', desc: '8 yrs product at NBFC + health-tech. Deep domain expertise in finance workflows.' },
  { initials: 'DM', name: 'Deepika M.', role: 'Head of Engineering', bg: 'from-green-500 to-emerald-500', desc: 'Full-stack + MLOps. Built scalable pipelines processing 1M+ voice calls/day.' },
]

const values = [
  { icon: Globe, title: 'Inclusive by design', desc: 'We believe AI should work for everyone — not just English speakers. Every feature we build serves multilingual India first.', color: 'text-orange-400', bg: 'bg-orange-500/12 border-orange-500/25' },
  { icon: Brain, title: 'Intelligence that adapts', desc: 'Our platform isn\'t a one-size-fits-all chatbot. It learns domain context and adapts its extraction to what matters in each sector.', color: 'text-violet-400', bg: 'bg-violet-500/12 border-violet-500/25' },
  { icon: Shield, title: 'Privacy first', desc: 'Healthcare and finance data is sensitive. We\'re built on compliant infrastructure with end-to-end encryption and audit trails.', color: 'text-blue-400', bg: 'bg-blue-500/12 border-blue-500/25' },
  { icon: Target, title: 'Operator-grade reliability', desc: 'Real-time voice AI can\'t afford downtime. We\'re engineered for 99.9% uptime with sub-200ms latency on every turn.', color: 'text-green-400', bg: 'bg-green-500/12 border-green-500/25' },
]

const timeline = [
  { year: '2024 Q1', event: 'Founded in Bengaluru — born from a research project on Kannada ASR at IISc' },
  { year: '2024 Q3', event: 'Pilot deployment in 3 government health centres in Karnataka' },
  { year: '2024 Q4', event: 'Added Hindi + Finance domain. First NBFC client signed.' },
  { year: '2025 Q2', event: 'Series A — ₹12 Cr raised. Expanded to 6 states.' },
  { year: '2025 Q4', event: 'Launched outbound call automation. 1M+ sessions processed.' },
  { year: '2026', event: 'Hackathon demo — showcasing full ASR → LLM → Extractor → TTS pipeline' },
]

export default function About() {
  return (
    <div className="min-h-screen bg-[#0b1220]">
      <ScrollProgress />
      <Navbar />
      <div className="pt-28 pb-24 relative">
        <div className="absolute top-0 left-1/3 w-[600px] h-[400px] bg-violet-600/7 rounded-full blur-[130px] pointer-events-none" />

        <div className="max-w-6xl mx-auto px-6">

          {/* Mission */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-20">
            <div className="inline-flex items-center gap-2 bg-violet-500/10 border border-violet-500/20 rounded-full px-4 py-1.5 mb-6">
              <Zap size={12} className="text-violet-400" />
              <span className="text-violet-400 text-xs font-semibold tracking-wider uppercase">Our mission</span>
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight max-w-3xl mx-auto">
              Making AI{' '}
              <span className="bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">speak India's languages</span>
            </h1>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
              IntelliVoice AI was built because 500 million Indians can't access AI tools that understand how they speak —
              a mix of Kannada, Hindi, English and local dialects. We're changing that, one conversation at a time.
            </p>
          </motion.div>

          {/* Values */}
          <div className="mb-20">
            <h2 className="text-2xl font-bold text-white text-center mb-10">What we stand for</h2>
            <div className="grid md:grid-cols-2 gap-5">
              {values.map((v, i) => (
                <motion.div key={v.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                  className={`bg-gradient-to-br ${v.bg} border rounded-2xl p-6`}>
                  <div className={`w-10 h-10 rounded-xl ${v.bg} flex items-center justify-center mb-4 border`}>
                    <v.icon size={18} className={v.color} />
                  </div>
                  <h3 className="text-base font-bold text-white mb-2">{v.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{v.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Team */}
          <div className="mb-20">
            <div className="flex items-center gap-3 mb-10 justify-center">
              <Users size={20} className="text-blue-400" />
              <h2 className="text-2xl font-bold text-white">The team</h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
              {team.map((member, i) => (
                <motion.div key={member.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                  className="bg-[#111827] border border-white/8 rounded-2xl p-5 text-center hover:border-blue-500/25 transition-colors">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${member.bg} flex items-center justify-center text-xl font-bold text-white mx-auto mb-4 shadow-lg`}>
                    {member.initials}
                  </div>
                  <div className="text-sm font-bold text-white mb-0.5">{member.name}</div>
                  <div className="text-xs text-blue-400 mb-3">{member.role}</div>
                  <p className="text-xs text-slate-500 leading-relaxed">{member.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Timeline */}
          <div>
            <h2 className="text-2xl font-bold text-white text-center mb-10">Our journey</h2>
            <div className="max-w-2xl mx-auto">
              <div className="relative pl-8 border-l border-white/10 space-y-8">
                {timeline.map((item, i) => (
                  <motion.div key={i} initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }} transition={{ delay: i * 0.07 }} className="relative">
                    <div className="absolute -left-[37px] w-3.5 h-3.5 rounded-full bg-blue-500 border-2 border-[#0b1220] shadow-lg shadow-blue-500/40" />
                    <div className="text-xs text-blue-400 font-mono font-semibold mb-1">{item.year}</div>
                    <p className="text-sm text-slate-300">{item.event}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}
