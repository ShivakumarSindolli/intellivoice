import React, { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle, AlertCircle, Info, X } from 'lucide-react'

const icons = {
  success: { icon: CheckCircle, color: 'text-green-400', bg: 'bg-green-500/10 border-green-500/25' },
  error:   { icon: AlertCircle, color: 'text-red-400',   bg: 'bg-red-500/10 border-red-500/25' },
  info:    { icon: Info,        color: 'text-blue-400',  bg: 'bg-blue-500/10 border-blue-500/25' },
}

export function Toast({ id, type = 'success', message, onDismiss, duration = 3500 }) {
  const { icon: Icon, color, bg } = icons[type] || icons.info

  useEffect(() => {
    const t = setTimeout(() => onDismiss(id), duration)
    return () => clearTimeout(t)
  }, [id, duration, onDismiss])

  return (
    <motion.div
      initial={{ opacity: 0, y: 16, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -8, scale: 0.95 }}
      transition={{ type: 'spring', damping: 22, stiffness: 300 }}
      className={`flex items-center gap-3 ${bg} border rounded-xl px-4 py-3 shadow-xl shadow-black/30 backdrop-blur-sm min-w-[260px] max-w-sm`}
    >
      <Icon size={15} className={color} />
      <span className="text-sm text-slate-200 flex-1">{message}</span>
      <button onClick={() => onDismiss(id)} className="text-slate-500 hover:text-white transition-colors">
        <X size={13} />
      </button>
    </motion.div>
  )
}

export function ToastContainer({ toasts, onDismiss }) {
  return (
    <div className="fixed bottom-5 right-5 z-[100] flex flex-col gap-2">
      <AnimatePresence>
        {toasts.map(t => (
          <Toast key={t.id} {...t} onDismiss={onDismiss} />
        ))}
      </AnimatePresence>
    </div>
  )
}

// Hook
let _id = 0
export function useToast() {
  const [toasts, setToasts] = React.useState([])

  const addToast = React.useCallback((message, type = 'success') => {
    const id = ++_id
    setToasts(prev => [...prev, { id, message, type }])
  }, [])

  const dismiss = React.useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id))
  }, [])

  return { toasts, addToast, dismiss }
}
