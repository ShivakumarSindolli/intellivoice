import React, { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Zap, ChevronRight } from 'lucide-react'

const links = [
  { label: 'Dashboard', href: '/dashboard' },
  { label: 'Solutions', href: '/solutions' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'About', href: '/about' },
  { label: 'Demo', href: '/demo' },
  { label: 'Docs', href: '/docs' },
]

export default function Navbar({ onGetStarted }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  const isActive = (href) => {
    if (href === '/') return location.pathname === '/'
    return location.pathname.startsWith(href.replace('/#features', '/'))
  }

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0b1220]/85 backdrop-blur-xl border-b border-white/5 shadow-lg shadow-black/20'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group flex-shrink-0">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center shadow-lg shadow-blue-500/30 group-hover:shadow-blue-500/50 transition-shadow">
            <Zap size={16} className="text-white" />
          </div>
          <span className="font-bold text-white text-lg tracking-tight">
            IntelliVoice<span className="text-blue-400"> AI</span>
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-1">
          {links.map((link) => {
            const active = isActive(link.href)
            return link.href.startsWith('/#') ? (
              <a
                key={link.label}
                href={link.href}
                className={`text-sm px-3 py-1.5 rounded-lg transition-all duration-200 font-medium ${
                  active ? 'text-white bg-white/8' : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {link.label}
              </a>
            ) : (
              <Link
                key={link.label}
                to={link.href}
                className={`text-sm px-3 py-1.5 rounded-lg transition-all duration-200 font-medium ${
                  active ? 'text-white bg-white/8' : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {link.label}
              </Link>
            )
          })}
        </div>

        {/* CTA Buttons */}
        <div className="hidden md:flex items-center gap-2">
          <Link
            to="/contact"
            className="text-sm text-slate-400 hover:text-white transition-colors font-medium px-3 py-1.5 rounded-lg hover:bg-white/5"
          >
            Contact
          </Link>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={onGetStarted || (() => navigate('/demo'))}
            className="text-sm font-semibold bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-cyan-500 text-white px-5 py-2 rounded-xl shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all duration-200 ml-1"
          >
            Get demo
          </motion.button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-slate-400 hover:text-white transition-colors p-1"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#0f172a]/98 backdrop-blur-xl border-b border-white/5 overflow-hidden"
          >
            <div className="px-5 py-4 space-y-1">
              {links.map((link) => (
                link.href.startsWith('/#') ? (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between w-full text-sm text-slate-300 hover:text-white py-2.5 px-3 rounded-xl hover:bg-white/5 transition-all"
                  >
                    {link.label}
                    <ChevronRight size={14} className="text-slate-600" />
                  </a>
                ) : (
                  <Link
                    key={link.label}
                    to={link.href}
                    className="flex items-center justify-between w-full text-sm text-slate-300 hover:text-white py-2.5 px-3 rounded-xl hover:bg-white/5 transition-all"
                  >
                    {link.label}
                    <ChevronRight size={14} className="text-slate-600" />
                  </Link>
                )
              ))}
              <div className="pt-3 mt-2 border-t border-white/5 flex flex-col gap-2">
                <Link
                  to="/contact"
                  className="text-sm text-center text-slate-400 border border-white/10 hover:border-white/20 py-2.5 rounded-xl hover:bg-white/5 transition-all"
                >
                  Contact sales
                </Link>
                <button
                  onClick={() => { setMobileOpen(false); navigate('/demo') }}
                  className="text-sm font-semibold bg-gradient-to-r from-blue-600 to-blue-500 text-white py-3 rounded-xl shadow-lg shadow-blue-500/25"
                >
                  Get demo
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
