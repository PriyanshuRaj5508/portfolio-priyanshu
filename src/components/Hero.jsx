import { motion } from 'framer-motion'
import { ArrowDown, Download, Github, Linkedin, Mail, Code2, BookOpen } from 'lucide-react'
import { profile, stats } from '../data'
import { useTypingEffect } from '../hooks'

const roles = [
  'Full Stack Developer',
  'IEEE Researcher',
  'SAP Certified Dev',
  'ML Engineer',
  'MERN Stack Dev',
]

const particles = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  size: Math.random() * 4 + 2,
  x: Math.random() * 100,
  y: Math.random() * 100,
  dur: Math.random() * 8 + 5,
  delay: Math.random() * 4,
  opacity: Math.random() * 0.4 + 0.1,
}))

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: 'easeOut' },
})

const colorMap = {
  purple: 'border-purple-500/40 bg-purple-500/10 text-purple-300',
  cyan: 'border-cyan-500/40 bg-cyan-500/10 text-cyan-300',
  pink: 'border-pink-500/40 bg-pink-500/10 text-pink-300',
  green: 'border-green-500/40 bg-green-500/10 text-green-300',
  amber: 'border-amber-500/40 bg-amber-500/10 text-amber-300',
}

export default function Hero() {
  const typedRole = useTypingEffect(roles, 75, 2000)

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-24 pb-16 px-5 overflow-hidden"
      aria-label="Hero section"
    >
      {/* Particle Background */}
      <div className="particles-bg" aria-hidden="true">
        {particles.map(p => (
          <motion.div
            key={p.id}
            className="particle"
            style={{
              width: p.size,
              height: p.size,
              left: `${p.x}%`,
              top: `${p.y}%`,
              background: p.id % 3 === 0
                ? 'rgba(124,58,237,0.6)'
                : p.id % 3 === 1
                ? 'rgba(6,182,212,0.6)'
                : 'rgba(236,72,153,0.5)',
              opacity: p.opacity,
            }}
            animate={{ y: [0, -25, 0], opacity: [p.opacity, p.opacity * 0.4, p.opacity] }}
            transition={{ duration: p.dur, delay: p.delay, repeat: Infinity, ease: 'easeInOut' }}
          />
        ))}
        {/* Glow blobs */}
        <div className="absolute top-[-10%] left-[-8%] w-[500px] h-[500px] rounded-full bg-purple-600/10 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[400px] h-[400px] rounded-full bg-cyan-500/10 blur-[120px]" />
        <div className="absolute top-[40%] right-[20%] w-[250px] h-[250px] rounded-full bg-pink-500/8 blur-[80px]" />
      </div>

      <div className="max-w-6xl mx-auto w-full relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">

          {/* Left: Text */}
          <div className="flex-1 text-center lg:text-left">
            {/* Badge */}
            <motion.div {...fadeUp(0.1)} className="inline-flex items-center gap-2 mb-6">
              <span className="flex items-center gap-2 font-mono text-xs text-cyan-400 bg-cyan-400/10 border border-cyan-400/25 rounded-full px-4 py-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                Available for opportunities
              </span>
            </motion.div>

            {/* Name */}
            <motion.h1 {...fadeUp(0.2)} className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight mb-4">
              <span className="text-[var(--text)]">Priyanshu</span>
              <br />
              <span className="gradient-text">Raj</span>
            </motion.h1>

            {/* Typing role */}
            <motion.div {...fadeUp(0.3)} className="text-lg sm:text-xl text-[var(--muted)] mb-2 font-mono h-8">
              <span className="text-purple-400">{'// '}</span>
              <span>{typedRole}</span>
              <span className="typing-cursor" aria-hidden="true" />
            </motion.div>

            {/* Tagline */}
            <motion.p {...fadeUp(0.4)} className="text-[var(--muted)] text-base max-w-lg mx-auto lg:mx-0 mb-6 leading-relaxed">
              {profile.tagline}
            </motion.p>

            {/* Highlight chips */}
            <motion.div {...fadeUp(0.45)} className="flex flex-wrap gap-2 justify-center lg:justify-start mb-8">
              {[
                { label: '📄 IEEE Researcher', c: 'pink' },
                { label: '☁️ SAP Certified', c: 'cyan' },
                { label: '🎓 KIIT · 8.76 CGPA', c: 'purple' },
                { label: '💼 ASD Intern', c: 'green' },
              ].map(chip => (
                <span key={chip.label} className={`tag border ${colorMap[chip.c]} text-xs`}>
                  {chip.label}
                </span>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div {...fadeUp(0.5)} className="flex flex-wrap gap-3 justify-center lg:justify-start mb-10">
              <button
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-primary"
              >
                <Code2 size={16} />
                View My Work
              </button>
              <a href={profile.resume} download className="btn-amber">
                <Download size={16} />
                Download Resume
              </a>
              <button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-outline"
              >
                <Mail size={16} />
                Get in Touch
              </button>
            </motion.div>

            {/* Social Strip */}
            <motion.div {...fadeUp(0.6)} className="flex gap-5 justify-center lg:justify-start">
              {[
                { href: profile.links.github, icon: <Github size={18} />, label: 'GitHub' },
                { href: profile.links.linkedin, icon: <Linkedin size={18} />, label: 'LinkedIn' },
                { href: `mailto:${profile.email}`, icon: <Mail size={18} />, label: 'Email' },
                { href: profile.links.leetcode, icon: <span className="font-mono text-xs font-bold">LC</span>, label: 'LeetCode' },
                { href: profile.links.gfg, icon: <span className="font-mono text-xs font-bold">GFG</span>, label: 'GeeksforGeeks' },
              ].map(s => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex items-center gap-1.5 text-[var(--muted)] hover:text-[var(--text)] transition-colors text-sm"
                >
                  {s.icon}
                  <span className="hidden sm:inline text-xs">{s.label}</span>
                </a>
              ))}
            </motion.div>
          </div>

          {/* Right: Avatar + Stats */}
          <div className="flex flex-col items-center gap-8">
            {/* Avatar */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="relative"
              aria-label="Profile photo area"
            >
              {/* Outer glow ring */}
              <div className="absolute inset-[-8px] rounded-full bg-gradient-to-br from-purple-500 via-cyan-500 to-pink-500 opacity-30 blur-md animate-spin-slow" />
              {/* Gradient ring */}
              <div className="w-52 h-52 sm:w-60 sm:h-60 rounded-full p-[3px] bg-gradient-to-br from-purple-500 via-cyan-400 to-pink-500 relative">
                <div className="w-full h-full rounded-full glass flex items-center justify-center overflow-hidden relative">
                  {/* Photo placeholder — replace src with your actual photo */}
                  <img
                    src="/profile.jpg"
                    alt="Priyanshu Raj"
                    className="w-full h-full object-cover rounded-full"
                    loading="eager"
                    onError={e => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex' }}
                  />
                  {/* Fallback monogram */}
                  <div
                    className="w-full h-full rounded-full items-center justify-center"
                    style={{ display: 'none', background: 'linear-gradient(135deg, #4c1d95, #0e7490, #831843)' }}
                    aria-hidden="true"
                  >
                    <span className="text-5xl font-bold text-white font-mono">PR</span>
                  </div>
                </div>
              </div>

              {/* Floating badge — IEEE */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -top-2 -right-4 glass rounded-xl px-3 py-1.5 flex items-center gap-1.5 text-xs font-semibold text-pink-300 border border-pink-500/20"
              >
                <BookOpen size={12} />
                IEEE '25
              </motion.div>

              {/* Floating badge — SAP */}
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, delay: 0.5 }}
                className="absolute -bottom-2 -left-4 glass rounded-xl px-3 py-1.5 flex items-center gap-1.5 text-xs font-semibold text-cyan-300 border border-cyan-500/20"
              >
                ☁️ SAP Dev
              </motion.div>
            </motion.div>

            {/* Stats Grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="grid grid-cols-2 gap-3 w-full max-w-xs"
            >
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  whileHover={{ scale: 1.04, y: -2 }}
                  className="glass rounded-xl p-4 text-center border border-white/5 hover:border-purple-500/30 transition-all cursor-default"
                >
                  <div className="text-xl mb-1">{s.icon}</div>
                  <div className="gradient-text font-bold text-lg leading-tight">{s.value}</div>
                  <div className="text-[var(--muted)] text-xs mt-0.5 leading-tight">{s.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="flex justify-center mt-16"
        >
          <motion.button
            onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-[var(--muted)] hover:text-[var(--text)] transition-colors"
            aria-label="Scroll to about section"
          >
            <ArrowDown size={22} />
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
