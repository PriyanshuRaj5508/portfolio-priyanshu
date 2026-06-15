import { motion } from 'framer-motion'
import { Github, ExternalLink } from 'lucide-react'
import Section, { FadeIn } from './Section'
import { projects } from '../data'

const accentMap = {
  cyan: {
    top: 'from-cyan-500 to-green-500',
    border: 'border-cyan-500/15 hover:border-cyan-500/40',
    badge: 'bg-cyan-500/10 text-cyan-300',
    thumb: 'from-cyan-900/60 via-cyan-800/40 to-green-900/50',
  },
  pink: {
    top: 'from-pink-500 to-amber-500',
    border: 'border-pink-500/15 hover:border-pink-500/40',
    badge: 'bg-pink-500/10 text-pink-300',
    thumb: 'from-pink-900/60 via-rose-800/40 to-amber-900/50',
  },
  purple: {
    top: 'from-purple-500 to-purple-400',
    border: 'border-purple-500/15 hover:border-purple-500/40',
    badge: 'bg-purple-500/10 text-purple-300',
    thumb: 'from-purple-900/60 via-indigo-800/40 to-blue-900/50',
  },
  amber: {
    top: 'from-amber-500 to-green-500',
    border: 'border-amber-500/15 hover:border-amber-500/40',
    badge: 'bg-amber-500/10 text-amber-300',
    thumb: 'from-amber-900/60 via-orange-800/40 to-green-900/50',
  },
}

// Project thumbnail — uses a gradient + emoji as stand-in for screenshot
// Replace with <img src={`/thumbnails/${project-slug}.png`} ... /> once you have screenshots
function ProjectThumb({ project, accent }) {
  const a = accentMap[accent]
  return (
    <div className={`relative h-44 rounded-xl overflow-hidden bg-gradient-to-br ${a.thumb} flex items-center justify-center mb-5 group-hover:scale-[1.02] transition-transform duration-300`}>
      {/* Attempt to load screenshot */}
      <img
        src={`/thumbnails/${project.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.png`}
        alt={`${project.name} screenshot`}
        className="absolute inset-0 w-full h-full object-cover rounded-xl opacity-70"
        loading="lazy"
        onError={e => { e.target.style.display = 'none' }}
      />
      {/* Emoji fallback */}
      <span className="text-6xl drop-shadow-lg relative z-10 select-none">{project.emoji}</span>
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
    </div>
  )
}

export default function Projects() {
  return (
    <Section id="projects" label="work" title="Things I've " titleEm="built">
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {projects.map((p, i) => {
          const a = accentMap[p.accent]
          return (
            <FadeIn key={p.name} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className={`group glass rounded-2xl border ${a.border} transition-all duration-300 overflow-hidden flex flex-col h-full`}
                style={{ boxShadow: 'none' }}
              >
                {/* Top accent line */}
                <div className={`h-0.5 bg-gradient-to-r ${a.top}`} />

                <div className="p-5 flex flex-col flex-1">
                  {/* Thumbnail */}
                  <ProjectThumb project={p} accent={p.accent} />

                  {/* Label */}
                  <span className={`text-[10px] font-bold uppercase tracking-widest mb-2 ${a.badge.split(' ')[1]}`}>
                    {p.label}
                  </span>

                  <h3 className="font-semibold text-[var(--text)] text-base mb-2 leading-snug">{p.name}</h3>
                  <p className="text-sm text-[var(--muted)] leading-relaxed flex-1 mb-4">{p.description}</p>

                  {/* Highlights */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {p.highlights.map(h => (
                      <span key={h} className={`text-[10px] font-medium px-2 py-0.5 rounded-full border ${a.badge} border-current/30`}>{h}</span>
                    ))}
                  </div>

                  {/* Stack chips */}
                  <div className="flex flex-wrap gap-1 mb-5">
                    {p.stack.map(tech => (
                      <span key={tech} className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-white/4 border border-white/6 text-[var(--muted)]">
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex gap-3 mt-auto">
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-xs text-[var(--muted)] hover:text-[var(--text)] transition-colors"
                      aria-label={`${p.name} GitHub`}
                    >
                      <Github size={13} /> GitHub
                    </a>
                    {p.live && (
                      <a
                        href={p.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-xs text-[var(--muted)] hover:text-[var(--text)] transition-colors"
                        aria-label={`${p.name} live link`}
                      >
                        <ExternalLink size={13} /> View Paper
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            </FadeIn>
          )
        })}
      </div>
    </Section>
  )
}
