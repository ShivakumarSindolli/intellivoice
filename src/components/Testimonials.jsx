import React from 'react'
import { motion } from 'framer-motion'
import { Star } from 'lucide-react'

const testimonials = [
  {
    quote: 'IntelliVoice reduced our patient intake documentation time by 65%. Nurses now spend their time with patients, not paper.',
    name: 'Dr. Anita Rao',
    role: 'Chief Medical Officer',
    org: 'Karnataka Primary Health Network',
    initials: 'AR',
    bg: 'from-red-500 to-orange-500',
    domain: 'Healthcare',
    domainColor: 'bg-red-500/10 text-red-400 border-red-500/20',
  },
  {
    quote: 'Our loan recovery team processes 3x more calls per day. The Kannada + Hindi support is genuinely impressive — even code-switching works.',
    name: 'Suresh Babu',
    role: 'VP Collections',
    org: 'Sahyog Finance Ltd.',
    initials: 'SB',
    bg: 'from-green-500 to-emerald-500',
    domain: 'Finance',
    domainColor: 'bg-green-500/10 text-green-400 border-green-500/20',
  },
  {
    quote: 'We piloted with ASHA workers in 3 districts. The structured data we now collect is night and day compared to paper forms.',
    name: 'Meera Nair',
    role: 'Program Director',
    org: 'National Health Mission, Karnataka',
    initials: 'MN',
    bg: 'from-blue-500 to-cyan-500',
    domain: 'Healthcare',
    domainColor: 'bg-red-500/10 text-red-400 border-red-500/20',
  },
]

export default function Testimonials() {
  return (
    <section className="py-24 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-blue-600/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-1.5 mb-5">
            <Star size={12} className="text-blue-400" />
            <span className="text-blue-400 text-xs font-semibold tracking-wider uppercase">What our users say</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Trusted by{' '}
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              healthcare & finance
            </span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Real teams using IntelliVoice AI in production — from district hospitals to NBFCs.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <motion.div key={t.name} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className="bg-[#111827] border border-white/8 rounded-2xl p-6 flex flex-col">
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={13} className="text-yellow-400 fill-yellow-400" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-sm text-slate-300 leading-relaxed flex-1 mb-5 italic">
                "{t.quote}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${t.bg} flex items-center justify-center text-xs font-bold text-white flex-shrink-0`}>
                  {t.initials}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-white truncate">{t.name}</div>
                  <div className="text-xs text-slate-500 truncate">{t.role} · {t.org}</div>
                </div>
                <span className={`text-[10px] border rounded-full px-2 py-0.5 font-medium flex-shrink-0 ${t.domainColor}`}>
                  {t.domain}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
