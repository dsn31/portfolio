import SectionWrapper from '@/components/SectionWrapper'
import SectionHeading from '@/components/SectionHeading'
import { personalInfo, highlightCards } from '@/data/portfolio'

export default function About() {
  return (
    <SectionWrapper id="about">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-3">
          <SectionHeading index="01" label="About" title="Background" />
        </div>

        <div className="lg:col-span-9">
          <div className="space-y-5 max-w-[62ch]">
            <p className="text-lg leading-relaxed text-[var(--ink-primary)] sm:text-[1.1875rem] font-normal">
              {personalInfo.aboutText}
            </p>
            <p className="text-[0.9375rem] leading-relaxed text-[var(--ink-secondary)]">
              {personalInfo.summary}
            </p>
          </div>

          {/* Structured 2x2 hairline highlight grid — pure typography, no emoji clutter */}
          <div className="mt-10 grid grid-cols-1 border-t border-l border-[var(--border)] sm:grid-cols-2">
            {highlightCards.map((card, idx) => (
              <div
                key={card.title}
                className="border-r border-b border-[var(--border)] bg-[var(--bg-surface)] p-6 transition-colors duration-150 hover:bg-[var(--bg-subtle)]"
              >
                <span className="font-mono text-[11px] text-[var(--accent)] tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-2.5 text-base font-semibold tracking-tight text-[var(--ink-primary)]">
                  {card.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}
