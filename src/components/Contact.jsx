import { Mail, Github, Linkedin, Phone, MapPin, Download, Code } from 'lucide-react'
import Section, { FadeIn } from './Section'
import { profile } from '../data'

const cards = [
  {
    icon: <Mail size={20} />,
    label: 'Email',
    value: profile.email,
    href: `mailto:${profile.email}`,
    color: 'purple',
  },
  {
    icon: <Github size={20} />,
    label: 'GitHub',
    value: 'PriyanshuRaj5508',
    href: profile.links.github,
    color: 'cyan',
  },
  {
    icon: <Linkedin size={20} />,
    label: 'LinkedIn',
    value: 'priyanshu-raj',
    href: profile.links.linkedin,
    color: 'pink',
  },
  {
    icon: <Code size={20} />,
    label: 'LeetCode',
    value: 'PriyanshuRaj5508',
    href: profile.links.leetcode,
    color: 'amber',
  },
  {
    icon: <Code size={20} />,
    label: 'GeeksforGeeks',
    value: 'PriyanshuRaj',
    href: profile.links.gfg,
    color: 'green',
  },
  {
    icon: <Phone size={20} />,
    label: 'Phone',
    value: profile.phone,
    href: `tel:${profile.phone.replace(/\s/g, '')}`,
    color: 'purple',
  },
]

const cardColor = {
  purple: 'border-purple-500/15 hover:border-purple-500/45 hover:bg-purple-500/5',
  cyan:   'border-cyan-500/15 hover:border-cyan-500/45 hover:bg-cyan-500/5',
  pink:   'border-pink-500/15 hover:border-pink-500/45 hover:bg-pink-500/5',
  amber:  'border-amber-500/15 hover:border-amber-500/45 hover:bg-amber-500/5',
  green:  'border-green-500/15 hover:border-green-500/45 hover:bg-green-500/5',
}

const iconColor = {
  purple: 'text-purple-400',
  cyan:   'text-cyan-400',
  pink:   'text-pink-400',
  amber:  'text-amber-400',
  green:  'text-green-400',
}

export default function Contact() {
  return (
    <Section id="contact" label="say hello" title="Let's " titleEm="connect" bg>
      <FadeIn>
        <div className="max-w-2xl mx-auto text-center mb-10">
          <p className="text-[var(--muted)] leading-relaxed text-base">
            Open to internships, research collaborations, full-time SDE roles, and interesting conversations.
            Whether it's a project idea or just to say hi — my inbox is always open.
          </p>
        </div>
      </FadeIn>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
        {cards.map((card, i) => (
          <FadeIn key={card.label} delay={i * 0.06}>
            <a
              href={card.href}
              target={card.href.startsWith('http') ? '_blank' : undefined}
              rel={card.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className={`glass rounded-2xl border ${cardColor[card.color]} p-5 flex items-start gap-4 transition-all card-hover no-underline block`}
              aria-label={`Contact via ${card.label}`}
            >
              <div className={`mt-0.5 flex-shrink-0 ${iconColor[card.color]}`}>{card.icon}</div>
              <div className="min-w-0">
                <div className="text-[10px] text-[var(--muted)] uppercase tracking-widest mb-0.5 font-semibold">{card.label}</div>
                <div className="text-sm font-medium text-[var(--text)] truncate">{card.value}</div>
              </div>
            </a>
          </FadeIn>
        ))}
      </div>

      <FadeIn delay={0.3}>
        <div className="flex flex-wrap justify-center gap-4">
          <a href={`mailto:${profile.email}`} className="btn-primary">
            <Mail size={16} />
            Send me an email
          </a>
          <a href={profile.resume} download className="btn-amber">
            <Download size={16} />
            Download Resume
          </a>
        </div>

        <p className="text-center text-xs text-[var(--muted)] mt-6 flex items-center justify-center gap-1.5">
          <MapPin size={12} /> {profile.location}
        </p>
      </FadeIn>
    </Section>
  )
}
