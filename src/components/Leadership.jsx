import Section, { FadeIn } from './Section'
import { leadership } from '../data'

const colorMap = {
  purple: { border: 'border-purple-500/25 hover:border-purple-500/50', dot: '#a78bfa', badge: 'bg-purple-500/10 text-purple-300' },
  pink:   { border: 'border-pink-500/25 hover:border-pink-500/50',     dot: '#ec4899', badge: 'bg-pink-500/10 text-pink-300' },
  cyan:   { border: 'border-cyan-500/25 hover:border-cyan-500/50',     dot: '#06b6d4', badge: 'bg-cyan-500/10 text-cyan-300' },
  green:  { border: 'border-green-500/25 hover:border-green-500/50',   dot: '#10b981', badge: 'bg-green-500/10 text-green-300' },
}

export default function Leadership() {
  return (
    <Section id="leadership" label="beyond code" title="Leadership & " titleEm="Volunteering">
      <div className="grid sm:grid-cols-2 gap-5">
        {leadership.map((item, i) => {
          const c = colorMap[item.color]
          return (
            <FadeIn key={item.role} delay={i * 0.1}>
              <div
                className={`glass rounded-2xl border ${c.border} p-6 transition-all card-hover h-full`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                    style={{ background: `${c.dot}18` }}
                  >
                    {item.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h3 className="font-semibold text-[var(--text)] text-sm">{item.role}</h3>
                    </div>
                    <p className="text-xs text-[var(--muted)] mb-1">{item.org}</p>
                    <span className={`inline-block text-[10px] font-semibold px-2 py-0.5 rounded-full mb-3 ${c.badge}`}>
                      {item.period}
                    </span>
                    <p className="text-sm text-[var(--muted)] leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </div>
            </FadeIn>
          )
        })}
      </div>
    </Section>
  )
}
