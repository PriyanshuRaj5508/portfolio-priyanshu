import Section, { FadeIn } from './Section'
import { profile } from '../data'
import { MapPin, GraduationCap, Phone, BarChart2 } from 'lucide-react'

const interests = [
  { label: 'Full Stack Dev', c: 'bg-purple-500/10 text-purple-300 border-purple-500/25' },
  { label: 'SAP CAP / BTP', c: 'bg-cyan-500/10 text-cyan-300 border-cyan-500/25' },
  { label: 'ML Research', c: 'bg-pink-500/10 text-pink-300 border-pink-500/25' },
  { label: 'Cloud & DevOps', c: 'bg-amber-500/10 text-amber-300 border-amber-500/25' },
  { label: 'DSA / CP', c: 'bg-green-500/10 text-green-300 border-green-500/25' },
  { label: 'IEEE Author', c: 'bg-pink-500/10 text-pink-300 border-pink-500/25' },
  { label: 'System Design', c: 'bg-purple-500/10 text-purple-300 border-purple-500/25' },
]

const meta = [
  { icon: <GraduationCap size={15} />, label: 'College', value: 'KIIT, Bhubaneswar' },
  { icon: <BarChart2 size={15} />, label: 'CGPA', value: '8.76 / 10' },
  { icon: <MapPin size={15} />, label: 'Based in', value: 'Jharkhand, India' },
  { icon: <Phone size={15} />, label: 'Phone', value: profile.phone },
]

export default function About() {
  return (
    <Section id="about" label="who am i" title="A developer who " titleEm="loves to build" bg>
      <div className="grid md:grid-cols-2 gap-10 items-start">

        {/* Left */}
        <FadeIn delay={0.1}>
          <div className="space-y-4 text-[var(--muted)] text-[0.96rem] leading-relaxed">
            <p>
              I'm a B.Tech <strong className="text-[var(--text)] font-semibold">Electronics and Computer Science</strong> student
              at KIIT, Bhubaneswar, with hands-on experience in full-stack web development,
              machine learning, and enterprise application development.
            </p>
            <p>
              I'm an <strong className="text-pink-300 font-semibold">IEEE-published researcher</strong> and{' '}
              <strong className="text-cyan-300 font-semibold">SAP Certified Backend Developer</strong> — skilled in
              MERN Stack, Java, Python, SAP CAP, and cloud technologies with a strong interest
              in software engineering and AI-driven solutions.
            </p>
            <p>
              Beyond code, I serve as{' '}
              <strong className="text-purple-300 font-semibold">NSS Assistant Coordinator</strong> and have
              volunteered with the Rigel Foundation, working on initiatives that support
              underprivileged communities.
            </p>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mt-6">
            {interests.map(t => (
              <span key={t.label} className={`tag border ${t.c} text-xs`}>{t.label}</span>
            ))}
          </div>

          {/* Meta */}
          <div className="mt-6 space-y-2.5">
            {meta.map(m => (
              <div key={m.label} className="flex items-center gap-3 text-sm">
                <span className="text-purple-400">{m.icon}</span>
                <span className="text-[var(--muted)] w-20">{m.label}</span>
                <span className="text-[var(--text)] font-medium">{m.value}</span>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* Right: stat cards */}
        <FadeIn delay={0.2}>
          <div className="grid grid-cols-2 gap-3">
            {[
              { v: 'IEEE', l: 'Published researcher, 2025', grad: 'from-purple-500 to-pink-500' },
              { v: 'SAP', l: 'Certified Backend Dev', grad: 'from-cyan-500 to-blue-500' },
              { v: 'MERN', l: 'Full stack + internship', grad: 'from-green-500 to-cyan-500' },
              { v: '4+', l: 'Certifications earned', grad: 'from-amber-500 to-orange-500' },
            ].map(card => (
              <div
                key={card.v}
                className="glass rounded-2xl p-5 border border-white/5 hover:border-purple-500/25 transition-all cursor-default card-hover"
              >
                <div className={`text-2xl font-bold bg-gradient-to-r ${card.grad} bg-clip-text text-transparent`}>
                  {card.v}
                </div>
                <div className="text-[var(--muted)] text-xs mt-1.5 leading-tight">{card.l}</div>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </Section>
  )
}
