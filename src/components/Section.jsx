import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

export default function Section({ id, label, title, titleEm, children, className = '', bg = false }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      id={id}
      ref={ref}
      className={`py-24 px-5 ${bg ? 'bg-[var(--bg2)]' : 'bg-[var(--bg)]'} ${className}`}
      aria-labelledby={`${id}-heading`}
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          {label && <span className="section-label">{label}</span>}
          {title && (
            <h2 id={`${id}-heading`} className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text)]">
              {title}{' '}
              {titleEm && (
                <em className="not-italic gradient-text">{titleEm}</em>
              )}
            </h2>
          )}
        </motion.div>
        {children}
      </div>
    </section>
  )
}

export function FadeIn({ children, delay = 0, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
