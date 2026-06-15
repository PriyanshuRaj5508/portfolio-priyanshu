import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { useScrollTop } from '../hooks'

/* ── Loading Screen ── */
export function Loader({ onDone }) {
  const [pct, setPct] = useState(0)

  useEffect(() => {
    const steps = [20, 50, 75, 95, 100]
    let i = 0
    const tick = () => {
      if (i < steps.length) {
        setPct(steps[i++])
        setTimeout(tick, i === steps.length ? 300 : 280)
      } else {
        setTimeout(onDone, 200)
      }
    }
    setTimeout(tick, 100)
  }, [onDone])

  return (
    <motion.div
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 0.4, ease: 'easeInOut' }}
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[#0a0a0f]"
      aria-label="Loading portfolio"
      role="status"
    >
      {/* Glow bg */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-purple-600/10 blur-[120px]" />
      </div>

      {/* Logo */}
      <motion.div
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="mb-10 relative z-10"
      >
        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-purple-600 via-cyan-500 to-pink-500 flex items-center justify-center">
          <span className="font-mono text-2xl font-bold text-white">PR</span>
        </div>
      </motion.div>

      {/* Progress bar */}
      <div className="relative z-10 w-48">
        <div className="h-px bg-white/10 rounded-full overflow-hidden mb-2">
          <motion.div
            className="h-full bg-gradient-to-r from-purple-500 via-cyan-500 to-pink-500 rounded-full"
            animate={{ width: `${pct}%` }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          />
        </div>
        <p className="text-center font-mono text-xs text-[#8888aa]">
          {pct < 100 ? 'Loading...' : 'Ready ✓'}
        </p>
      </div>
    </motion.div>
  )
}

/* ── Scroll To Top Button ── */
export function ScrollToTop() {
  const visible = useScrollTop()

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.7 }}
          transition={{ duration: 0.2 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 right-6 z-50 w-10 h-10 rounded-full glass border border-purple-500/30 flex items-center justify-center text-purple-300 hover:text-white hover:border-purple-400 hover:bg-purple-500/20 transition-all shadow-lg"
          aria-label="Scroll to top"
        >
          <ArrowUp size={16} />
        </motion.button>
      )}
    </AnimatePresence>
  )
}
