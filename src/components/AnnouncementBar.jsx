import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Zap } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function AnnouncementBar() {
  const [visible, setVisible] = useState(true)

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="bg-gradient-to-r from-blue-600/90 via-blue-500/90 to-violet-600/90 backdrop-blur-sm overflow-hidden"
        >
          <div className="max-w-7xl mx-auto px-6 py-2.5 flex items-center justify-between gap-4">
            <div className="flex-1" />
            <div className="flex items-center gap-2 text-sm text-white text-center">
              <Zap size={13} className="text-white/80 flex-shrink-0" />
              <span className="font-medium">
                🏆 Hackathon 2026 — AI / Speech / NLP Track submission.
              </span>
              <Link to="/demo" className="underline underline-offset-2 hover:no-underline font-semibold whitespace-nowrap">
                See the live demo →
              </Link>
            </div>
            <div className="flex-1 flex justify-end">
              <button
                onClick={() => setVisible(false)}
                className="text-white/60 hover:text-white transition-colors p-1 rounded"
                aria-label="Close"
              >
                <X size={14} />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
