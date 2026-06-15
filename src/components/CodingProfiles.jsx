import { ExternalLink } from 'lucide-react'
import Section, { FadeIn } from './Section'
import { codingProfiles } from '../data'

const colorMap = {
  purple: { bg: 'bg-purple-500/10', border: 'border-purple-500/20 hover:border-purple-500/50', label: 'text-purple-300' },
  amber:  { bg: 'bg-amber-500/10',  border: 'border-amber-500/20 hover:border-amber-500/50',   label: 'text-amber-300' },
  green:  { bg: 'bg-green-500/10',  border: 'border-green-500/20 hover:border-green-500/50',   label: 'text-green-300' },
  cyan:   { bg: 'bg-cyan-500/10',   border: 'border-cyan-500/20 hover:border-cyan-500/50',     label: 'text-cyan-300' },
}

export default function CodingProfiles() {
  return (
    <Section id="coding" label="coding profiles" title="Find me " titleEm="online" bg>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {codingProfiles.map((p, i) => {
          const c = colorMap[p.color]
          return (
            <FadeIn key={p.name} delay={i * 0.07}>
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`group glass rounded-2xl border ${c.border} p-5 transition-all card-hover flex flex-col gap-3 no-underline`}
                aria-label={`Visit ${p.name} profile`}
              >
                <div className={`w-10 h-10 rounded-xl ${c.bg} flex items-center justify-center text-xl`}>
                  {p.icon}
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className={`font-semibold text-sm ${c.label}`}>{p.name}</span>
                    <ExternalLink size={11} className={`${c.label} opacity-0 group-hover:opacity-100 transition-opacity`} />
                  </div>
                  <p className="font-mono text-xs text-[var(--muted)] mt-0.5">@{p.handle}</p>
                </div>
                <p className="text-xs text-[var(--muted)]">{p.desc}</p>
              </a>
            </FadeIn>
          )
        })}
      </div>
    </Section>
  )
}
