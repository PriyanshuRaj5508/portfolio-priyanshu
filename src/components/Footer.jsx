import { Github, Linkedin, Mail, Heart } from 'lucide-react'
import { profile } from '../data'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-[var(--bg)] border-t border-white/5 py-10 px-5" role="contentinfo">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">

          {/* Brand */}
          <div className="text-center sm:text-left">
            <span className="font-mono text-sm font-semibold">
              <span className="text-purple-400">&lt;</span>
              <span className="gradient-text">PR</span>
              <span className="text-purple-400"> /&gt;</span>
            </span>
            <p className="text-xs text-[var(--muted)] mt-1">
              <a href={`https://${profile.domain}`} className="hover:text-purple-300 transition-colors">
                {profile.domain}
              </a>
            </p>
          </div>

          {/* Social */}
          <div className="flex items-center gap-5">
            {[
              { href: profile.links.github, icon: <Github size={16} />, label: 'GitHub' },
              { href: profile.links.linkedin, icon: <Linkedin size={16} />, label: 'LinkedIn' },
              { href: `mailto:${profile.email}`, icon: <Mail size={16} />, label: 'Email' },
            ].map(s => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith('http') ? '_blank' : undefined}
                rel={s.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                aria-label={s.label}
                className="text-[var(--muted)] hover:text-[var(--text)] transition-colors"
              >
                {s.icon}
              </a>
            ))}
          </div>

          {/* Copyright */}
          <p className="text-xs text-[var(--muted)] flex items-center gap-1">
            © {year} Priyanshu Raj · Built with
            <Heart size={11} className="text-pink-400 fill-pink-400 mx-0.5" />
            & React
          </p>
        </div>
      </div>
    </footer>
  )
}
