import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import Section, { FadeIn } from './Section'
import { experience } from '../data'

const badgeColor = {
  green: 'bg-green-500/10 text-green-300',
  pink: 'bg-pink-500/10 text-pink-300',
  cyan: 'bg-cyan-500/10 text-cyan-300',
  amber: 'bg-amber-500/10 text-amber-300',
  purple: 'bg-purple-500/10 text-purple-300',
}

export default function Experience() {
  return (
    <Section id="experience" label="journey" title="Where I've " titleEm="worked & grown" bg>
      <div className="relative timeline-line pl-0">
        <div className="space-y-10">
          {experience.map((item, i) => (
            <FadeIn key={item.role} delay={i * 0.12}>
              <div className="relative pl-8">
                {/* Timeline dot */}
                <div
                  className="absolute left-0 top-1.5 w-3.5 h-3.5 rounded-full border-2 bg-[var(--bg2)]"
                  style={{ borderColor: item.dotColor, marginLeft: '-7px' }}
                />
                {/* Connector line segment */}
                {i < experience.length - 1 && (
                  <div
                    className="absolute left-0 top-5 w-px h-full opacity-30"
                    style={{ background: item.dotColor, marginLeft: '-1px' }}
                  />
                )}

                <div className="glass rounded-2xl p-5 sm:p-6 border border-white/5 hover:border-white/10 transition-all card-hover">
                  {/* Meta row */}
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <span className="font-mono text-xs text-[var(--muted)]">{item.period}</span>
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${badgeColor[item.typeColor]}`}>
                      {item.type}
                    </span>
                  </div>

                  <h3 className="text-base font-semibold text-[var(--text)] mb-0.5">{item.role}</h3>
                  <p className="text-sm text-[var(--muted)] mb-4">{item.org}</p>

                  <ul className="space-y-2">
                    {item.bullets.map((b, j) => (
                      <li key={j} className="flex items-start gap-2.5 text-sm text-[var(--muted)] leading-relaxed">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: item.dotColor }} />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </Section>
  )
}
