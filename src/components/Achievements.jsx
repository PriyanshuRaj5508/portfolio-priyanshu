import Section, { FadeIn } from './Section'
import { achievements } from '../data'

const colorMap = {
  pink:   { bg: 'bg-pink-500/10',   border: 'border-pink-500/20 hover:border-pink-500/45',   icon: 'text-pink-300' },
  cyan:   { bg: 'bg-cyan-500/10',   border: 'border-cyan-500/20 hover:border-cyan-500/45',   icon: 'text-cyan-300' },
  purple: { bg: 'bg-purple-500/10', border: 'border-purple-500/20 hover:border-purple-500/45', icon: 'text-purple-300' },
  green:  { bg: 'bg-green-500/10',  border: 'border-green-500/20 hover:border-green-500/45',  icon: 'text-green-300' },
  amber:  { bg: 'bg-amber-500/10',  border: 'border-amber-500/20 hover:border-amber-500/45',  icon: 'text-amber-300' },
}

export default function Achievements() {
  return (
    <Section id="achievements" label="milestones" title="Key " titleEm="Achievements" bg>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {achievements.map((a, i) => {
          const c = colorMap[a.color]
          return (
            <FadeIn key={a.title} delay={i * 0.08}>
              <div
                className={`${c.bg} border ${c.border} rounded-2xl p-5 transition-all card-hover h-full flex flex-col gap-3`}
              >
                <div className={`text-2xl ${c.icon}`}>{a.icon}</div>
                <h3 className="font-semibold text-[var(--text)] text-sm leading-snug">{a.title}</h3>
                <p className="text-[var(--muted)] text-xs leading-relaxed flex-1">{a.desc}</p>
              </div>
            </FadeIn>
          )
        })}
      </div>
    </Section>
  )
}
