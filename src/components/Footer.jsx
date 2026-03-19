import React from 'react'
import { Link } from 'react-router-dom'
import { Zap, Github, Twitter, Linkedin, Mail } from 'lucide-react'

const navCols = [
  {
    title: 'Product',
    links: [
      { label: 'Features', to: '/#features' },
      { label: 'Solutions', to: '/solutions' },
      { label: 'Pricing', to: '/pricing' },
      { label: 'Live demo', to: '/demo' },
      { label: 'Analytics', to: '/analytics' },
      { label: 'Dashboard', to: '/dashboard' },
    ],
  },
  {
    title: 'Developers',
    links: [
      { label: 'Documentation', to: '/docs' },
      { label: 'API reference', to: '/docs' },
      { label: 'Architecture', to: '/docs' },
      { label: 'Tech stack', to: '/docs' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About us', to: '/about' },
      { label: 'Contact', to: '/contact' },
      { label: 'Press', to: '/contact' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy policy', to: '/' },
      { label: 'Terms of service', to: '/' },
      { label: 'Cookie policy', to: '/' },
      { label: 'Data processing', to: '/' },
    ],
  },
]

const badges = ['Kannada', 'Hindi', 'English', 'Code-Mixed']

export default function Footer() {
  return (
    <footer className="bg-[#0b1220] border-t border-white/5">
      {/* Status strip */}
      <div className="border-b border-white/5 py-3">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-slate-600">
            <span className="text-slate-500 font-medium">Languages:</span>
            {badges.map(b => (
              <span key={b} className="bg-white/5 border border-white/8 rounded px-2 py-0.5">{b}</span>
            ))}
          </div>
          <div className="flex items-center gap-4 text-xs text-slate-600">
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
              All systems operational
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr_1fr] gap-10 mb-14">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-5 group">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center shadow-lg shadow-blue-500/30">
                <Zap size={17} className="text-white" />
              </div>
              <span className="font-bold text-white text-lg tracking-tight">
                IntelliVoice<span className="text-blue-400"> AI</span>
              </span>
            </Link>
            <p className="text-sm text-slate-500 leading-relaxed mb-6 max-w-xs">
              End-to-end multilingual conversational intelligence. ASR → LLM → Extractor → TTS — built for India's 500 million multilingual speakers.
            </p>
            <div className="flex items-center gap-2.5 mb-6">
              {[
                { icon: Github, href: '#', label: 'GitHub' },
                { icon: Twitter, href: '#', label: 'Twitter' },
                { icon: Linkedin, href: '#', label: 'LinkedIn' },
                { icon: Mail, href: 'mailto:hello@intellivoice.ai', label: 'Email' },
              ].map(({ icon: Icon, href, label }) => (
                <a key={label} href={href} aria-label={label}
                  className="w-8 h-8 rounded-lg bg-white/5 border border-white/8 hover:bg-white/10 hover:border-white/15 flex items-center justify-center text-slate-500 hover:text-white transition-all">
                  <Icon size={14} />
                </a>
              ))}
            </div>
            {/* Mini pipeline badge */}
            <div className="bg-[#111827] border border-white/8 rounded-xl px-3 py-2.5">
              <div className="text-[9px] text-slate-600 uppercase tracking-wider mb-1.5">Pipeline</div>
              <div className="flex items-center gap-1.5 flex-wrap">
                {['ASR','LLM','Extractor','TTS'].map((step, i, arr) => (
                  <React.Fragment key={step}>
                    <span className="text-[10px] text-blue-300 bg-blue-500/15 border border-blue-500/20 rounded px-1.5 py-0.5 font-mono font-medium">{step}</span>
                    {i < arr.length - 1 && <span className="text-slate-700 text-xs">→</span>}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>

          {/* Nav cols */}
          {navCols.map(col => (
            <div key={col.title}>
              <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4">{col.title}</div>
              <ul className="space-y-3">
                {col.links.map(link => (
                  <li key={link.label}>
                    <Link to={link.to} className="text-sm text-slate-500 hover:text-white transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-sm text-slate-600">
            © 2026 IntelliVoice AI Pvt. Ltd. · Bengaluru, Karnataka, India
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-full px-3 py-1 font-medium">
              Hackathon 2026 — AI / Speech / NLP Track
            </span>
            <Link to="/contact" className="text-xs text-slate-500 hover:text-white transition-colors">Contact sales →</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
