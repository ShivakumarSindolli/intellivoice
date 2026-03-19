import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, X, Zap, ArrowRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import ScrollProgress from '../components/ScrollProgress'
import Footer from '../components/Footer'

const plans = [
  {
    name: 'Starter',
    price: { monthly: '₹12,999', annual: '₹9,999' },
    desc: 'Perfect for clinics, small teams & pilots',
    color: 'border-white/10',
    badge: null,
    features: [
      { text: '2 languages (Kannada + English)', ok: true },
      { text: 'Healthcare domain only', ok: true },
      { text: 'Up to 500 sessions/month', ok: true },
      { text: 'Basic dashboard', ok: true },
      { text: 'Structured report export', ok: true },
      { text: 'Outbound call automation', ok: false },
      { text: 'Finance domain', ok: false },
      { text: 'Priority support', ok: false },
    ],
    cta: 'Get started',
    ctaStyle: 'bg-white/5 border border-white/10 hover:bg-white/10 text-white',
  },
  {
    name: 'Growth',
    price: { monthly: '₹34,999', annual: '₹27,999' },
    desc: 'For hospitals, NBFCs & mid-size teams',
    color: 'border-blue-500/40',
    badge: 'Most popular',
    features: [
      { text: '4 languages + code-mixed speech', ok: true },
      { text: 'Healthcare + Finance domains', ok: true },
      { text: 'Up to 5,000 sessions/month', ok: true },
      { text: 'Full analytics dashboard', ok: true },
      { text: 'Structured report export + PDF', ok: true },
      { text: 'Outbound call automation', ok: true },
      { text: 'Priority email support', ok: true },
      { text: 'On-premise deployment', ok: false },
    ],
    cta: 'Get started',
    ctaStyle: 'bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-cyan-500 text-white shadow-xl shadow-blue-500/25',
  },
  {
    name: 'Enterprise',
    price: { monthly: 'Custom', annual: 'Custom' },
    desc: 'For large organisations & government',
    color: 'border-violet-500/30',
    badge: null,
    features: [
      { text: 'Unlimited languages + custom models', ok: true },
      { text: 'Custom domain schemas', ok: true },
      { text: 'Unlimited sessions', ok: true },
      { text: 'Advanced analytics + reporting', ok: true },
      { text: 'On-premise / private cloud deploy', ok: true },
      { text: 'Dedicated SLA + uptime guarantee', ok: true },
      { text: '24/7 dedicated support', ok: true },
      { text: 'Custom integrations / EHR / CRM', ok: true },
    ],
    cta: 'Contact sales',
    ctaStyle: 'bg-violet-500/15 border border-violet-500/30 hover:bg-violet-500/25 text-violet-300',
  },
]

const faqs = [
  { q: 'Can I switch plans later?', a: 'Yes — you can upgrade or downgrade at any time. Changes take effect from the next billing cycle.' },
  { q: 'What languages are supported on Starter?', a: 'Kannada and English. Hindi and code-mixed speech are available from Growth onwards.' },
  { q: 'Is there a free trial?', a: 'Yes, all plans come with a 14-day free trial. No credit card required to start.' },
  { q: 'How is a session counted?', a: 'One session = one complete conversation interaction, regardless of length or turn count.' },
  { q: 'What is on-premise deployment?', a: 'Enterprise customers can run the entire platform on their own servers or private cloud — no data leaves their infrastructure.' },
]

export default function Pricing() {
  const [annual, setAnnual] = useState(false)
  const [openFaq, setOpenFaq] = useState(null)
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-[#0b1220]">
      <ScrollProgress />
      <Navbar />
      <div className="pt-28 pb-24 relative">
        {/* Glows */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-blue-600/7 rounded-full blur-[130px] pointer-events-none" />
        <div className="absolute top-32 right-1/4 w-[400px] h-[300px] bg-violet-600/6 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-6xl mx-auto px-6">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-14">
            <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-1.5 mb-6">
              <Zap size={12} className="text-blue-400" />
              <span className="text-blue-400 text-xs font-semibold tracking-wider uppercase">Transparent pricing</span>
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold text-white mb-5 leading-tight">
              Simple,{' '}
              <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-400 bg-clip-text text-transparent">
                honest
              </span>{' '}
              pricing
            </h1>
            <p className="text-slate-400 text-lg max-w-xl mx-auto mb-8">
              Start free. Pay only when you scale. No hidden fees, no per-seat surprises.
            </p>
            {/* Toggle */}
            <div className="inline-flex items-center gap-3 bg-[#111827] border border-white/8 rounded-2xl p-1.5">
              <button onClick={() => setAnnual(false)}
                className={`px-5 py-2 rounded-xl text-sm font-semibold transition-all ${!annual ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}>
                Monthly
              </button>
              <button onClick={() => setAnnual(true)}
                className={`px-5 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-2 ${annual ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}>
                Annual
                <span className="text-[10px] bg-green-500/20 text-green-400 border border-green-500/25 rounded-full px-2 py-0.5">Save 23%</span>
              </button>
            </div>
          </motion.div>

          {/* Plan Cards */}
          <div className="grid lg:grid-cols-3 gap-5 mb-20">
            {plans.map((plan, i) => (
              <motion.div key={plan.name} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className={`relative bg-[#111827] border ${plan.color} rounded-2xl p-6 flex flex-col ${plan.badge ? 'ring-1 ring-blue-500/30' : ''}`}>
                {plan.badge && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="text-xs bg-blue-600 text-white font-semibold px-4 py-1 rounded-full shadow-lg shadow-blue-500/30">
                      {plan.badge}
                    </span>
                  </div>
                )}
                <div className="mb-5">
                  <div className="text-lg font-bold text-white mb-1">{plan.name}</div>
                  <div className="text-xs text-slate-500 mb-4">{plan.desc}</div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-bold text-white">{annual ? plan.price.annual : plan.price.monthly}</span>
                    {plan.price.monthly !== 'Custom' && (
                      <span className="text-sm text-slate-500">/month</span>
                    )}
                  </div>
                  {annual && plan.price.monthly !== 'Custom' && (
                    <div className="text-xs text-green-400 mt-1">Billed annually — save ₹{
                      parseInt(plan.price.monthly.replace(/[₹,]/g, '')) - parseInt(plan.price.annual.replace(/[₹,]/g, ''))
                    } /mo</div>
                  )}
                </div>

                <div className="flex-1 space-y-3 mb-6">
                  {plan.features.map(f => (
                    <div key={f.text} className="flex items-center gap-3">
                      {f.ok
                        ? <Check size={14} className="text-green-400 flex-shrink-0" />
                        : <X size={14} className="text-slate-700 flex-shrink-0" />}
                      <span className={`text-sm ${f.ok ? 'text-slate-300' : 'text-slate-600'}`}>{f.text}</span>
                    </div>
                  ))}
                </div>

                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                  onClick={() => navigate('/demo')}
                  className={`w-full py-3 rounded-xl font-semibold text-sm transition-all ${plan.ctaStyle}`}>
                  {plan.cta} {plan.badge && <ArrowRight size={14} className="inline ml-1" />}
                </motion.button>
              </motion.div>
            ))}
          </div>

          {/* FAQ */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently asked questions</h2>
            <div className="max-w-2xl mx-auto space-y-3">
              {faqs.map((faq, i) => (
                <div key={i} className="bg-[#111827] border border-white/8 rounded-2xl overflow-hidden">
                  <button onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full flex items-center justify-between px-5 py-4 text-left">
                    <span className="text-sm font-semibold text-white">{faq.q}</span>
                    <span className={`text-slate-500 transition-transform ${openFaq === i ? 'rotate-45' : ''}`}>+</span>
                  </button>
                  {openFaq === i && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                      className="px-5 pb-4">
                      <p className="text-sm text-slate-400 leading-relaxed">{faq.a}</p>
                    </motion.div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
      <Footer />
    </div>
  )
}
