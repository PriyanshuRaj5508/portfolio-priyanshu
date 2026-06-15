import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import Section, { FadeIn } from './Section'
import { skills, exploring } from '../data'

const colorBg = {
  purple: 'bg-purple-500/10',
  cyan: 'bg-cyan-500/10',
  pink: 'bg-pink-500/10',
  amber: 'bg-amber-500/10',
  green: 'bg-green-500/10',
}

const colorBorder = {
  purple: 'border-purple-500/20 hover:border-purple-500/50',
  cyan: 'border-cyan-500/20 hover:border-cyan-500/50',
  pink: 'border-pink-500/20 hover:border-pink-500/50',
  amber: 'border-amber-500/20 hover:border-amber-500/50',
  green: 'border-green-500/20 hover:border-green-500/50',
}

const exploreColor = {
  pink: { bg: 'bg-pink-500/10', border: 'border-pink-500/20', icon: 'text-pink-300', title: 'text-pink-200' },
  cyan: { bg: 'bg-cyan-500/10', border: 'border-cyan-500/20', icon: 'text-cyan-300', title: 'text-cyan-200' },
  purple: { bg: 'bg-purple-500/10', border: 'border-purple-500/20', icon: 'text-purple-300', title: 'text-purple-200' },
  green: { bg: 'bg-green-500/10', border: 'border-green-500/20', icon: 'text-green-300', title: 'text-green-200' },
}

export default function Skills() {
  return (
    <>
      <Section id="skills" label="tech stack" title="Tools I " titleEm="build with">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {skills.map((s, i) => (
            <FadeIn key={s.category} delay={i * 0.07}>
              <div
                className={`glass rounded-2xl p-5 border ${colorBorder[s.color]} transition-all duration-300 card-hover h-full`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-9 h-9 rounded-xl ${colorBg[s.color]} flex items-center justify-center text-lg`}>
                    {s.icon}
                  </div>
                  <h3 className="font-semibold text-[var(--text)] text-sm">{s.category}</h3>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {s.items.map(item => (
                    <motion.span
                      key={item}
                      whileHover={{ scale: 1.05 }}
                      className="px-2.5 py-1 rounded-md text-xs font-mono text-[var(--muted)] bg-white/4 border border-white/6 hover:border-white/15 hover:text-[var(--text)] transition-all cursor-default"
                    >
                      {item}
                    </motion.span>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </Section>

      {/* Currently Exploring */}
      <section id="exploring" className="py-20 px-5 bg-[var(--bg2)]">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <span className="section-label">currently exploring</span>
            <h2 className="text-3xl sm:text-4xl font-bold mb-10">
              What I'm <em className="not-italic gradient-text">diving into</em>
            </h2>
          </FadeIn>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {exploring.map((e, i) => {
              const c = exploreColor[e.color]
              return (
                <FadeIn key={e.title} delay={i * 0.08}>
                  <div className={`${c.bg} border ${c.border} rounded-2xl p-5 card-hover transition-all h-full`}>
                    <div className={`text-2xl mb-3 ${c.icon}`}>{e.icon}</div>
                    <h3 className={`font-semibold text-sm mb-2 ${c.title}`}>{e.title}</h3>
                    <p className="text-[var(--muted)] text-xs leading-relaxed">{e.desc}</p>
                  </div>
                </FadeIn>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}
