import Section, { FadeIn } from './Section'
import { certifications } from '../data'

const tagColor = {
  cyan: 'bg-cyan-500/10 text-cyan-300 border-cyan-500/25',
  amber: 'bg-amber-500/10 text-amber-300 border-amber-500/25',
  purple: 'bg-purple-500/10 text-purple-300 border-purple-500/25',
  green: 'bg-green-500/10 text-green-300 border-green-500/25',
  pink: 'bg-pink-500/10 text-pink-300 border-pink-500/25',
}

const borderHover = {
  cyan: 'hover:border-cyan-500/40',
  amber: 'hover:border-amber-500/40',
  purple: 'hover:border-purple-500/40',
  green: 'hover:border-green-500/40',
  pink: 'hover:border-pink-500/40',
}

export default function Certifications() {
  return (
    <Section id="certifications" label="credentials" title="Certifications & " titleEm="courses">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {certifications.map((cert, i) => (
          <FadeIn key={cert.name} delay={i * 0.08}>
            <div
              className={`glass rounded-2xl p-5 border border-white/5 ${borderHover[cert.tagColor]} transition-all card-hover h-full flex flex-col gap-3`}
            >
              <div className="text-2xl">{cert.icon}</div>
              <span className={`self-start px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${tagColor[cert.tagColor]}`}>
                {cert.tag}
              </span>
              <p className="text-sm font-medium text-[var(--text)] leading-snug flex-1">{cert.name}</p>
              <p className="text-xs text-[var(--muted)]">{cert.issuer}</p>
            </div>
          </FadeIn>
        ))}
      </div>
    </Section>
  )
}
