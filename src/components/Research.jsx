import { ExternalLink, Quote, BookOpen, Tag } from 'lucide-react'
import Section, { FadeIn } from './Section'
import { publication } from '../data'

export default function Research() {
  return (
    <Section id="research" label="research" title="Published " titleEm="Work" bg>
      <FadeIn>
        <div className="glass rounded-2xl border border-pink-500/20 overflow-hidden">
          {/* Top accent */}
          <div className="h-1 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500" />

          <div className="p-6 sm:p-8">
            {/* IEEE Badge */}
            <div className="flex flex-wrap items-center gap-3 mb-5">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-pink-500/10 text-pink-300 border border-pink-500/25">
                <BookOpen size={11} /> IEEE · 2025
              </span>
              <span className="text-xs text-[var(--muted)] font-mono">Conference Paper</span>
            </div>

            {/* Title */}
            <h3 className="text-lg sm:text-xl font-bold text-[var(--text)] leading-snug mb-3">
              {publication.title}
            </h3>

            {/* Authors / Venue */}
            <p className="text-sm text-[var(--muted)] mb-6">
              <span className="text-purple-300 font-medium">{publication.authors}</span>
              {' · '}{publication.venue}, {publication.year}
            </p>

            {/* Abstract */}
            <div className="relative pl-4 border-l-2 border-pink-500/40 mb-6">
              <Quote size={14} className="absolute -left-2 -top-1 text-pink-400 bg-[var(--card)] p-0" />
              <p className="text-sm text-[var(--muted)] leading-relaxed italic">
                {publication.abstract}
              </p>
            </div>

            {/* Keywords */}
            <div className="flex flex-wrap gap-2 mb-6">
              {publication.keywords.map(kw => (
                <span
                  key={kw}
                  className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs bg-purple-500/10 text-purple-300 border border-purple-500/20"
                >
                  <Tag size={9} /> {kw}
                </span>
              ))}
            </div>

            {/* Citation block */}
            <div className="bg-black/20 rounded-xl p-4 mb-6 font-mono text-xs text-[var(--muted)] leading-relaxed border border-white/5">
              <span className="text-cyan-400 block mb-1">// Citation</span>
              {publication.citation}
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-3">
              <a
                href={publication.ieeeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-sm !py-2"
                aria-label="View paper on IEEE Xplore"
              >
                <ExternalLink size={14} />
                View on IEEE Xplore
              </a>
              <button
                onClick={() => navigator.clipboard?.writeText(publication.citation)}
                className="btn-outline text-sm !py-2"
                aria-label="Copy citation"
              >
                Copy Citation
              </button>
            </div>
          </div>
        </div>
      </FadeIn>
    </Section>
  )
}
