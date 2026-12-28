import { FileText } from 'lucide-react'
import SectionWrapper from '@/components/SectionWrapper'
import SectionHeading from '@/components/SectionHeading'
import { publication } from '@/data/portfolio'

export default function Research() {
  return (
    <SectionWrapper id="research">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-3">
          <SectionHeading
            index="04"
            label="Research"
            title="Publications"
            subtitle="Peer-reviewed conference research in applied AI and public safety."
          />
        </div>

        <div className="lg:col-span-9">
          <article className="border border-[var(--border)] bg-[var(--bg-surface)]">
            {/* Journal Entry Metadata Strip */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--bg-subtle)] px-6 py-3">
              <span className="mono-label inline-flex items-center gap-2 text-[var(--accent)]">
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Conference Paper</span>
              </span>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] text-[var(--ink-secondary)] tabular-nums">
                <span>ICCMI-2026</span>
                <span aria-hidden="true">·</span>
                <span>{publication.date}</span>
              </div>
            </div>

            <div className="p-6 sm:p-8">
              {/* Academic Title */}
              <h3
                className="text-2xl font-normal leading-snug tracking-[-0.01em] text-[var(--ink-primary)] sm:text-[1.95rem] max-w-[36ch]"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                {publication.title}
              </h3>

              {/* Structured Venue Ledger */}
              <dl className="mt-6 grid grid-cols-1 gap-4 border-y border-[var(--border)] py-4 sm:grid-cols-2">
                <div>
                  <dt className="mono-label text-[var(--ink-muted)]">Venue</dt>
                  <dd className="mt-1 text-sm font-medium leading-snug text-[var(--ink-primary)]">
                    {publication.conference}
                  </dd>
                </div>
                <div>
                  <dt className="mono-label text-[var(--ink-muted)]">Host Institution</dt>
                  <dd className="mt-1 text-sm font-medium leading-snug text-[var(--ink-primary)]">
                    {publication.institution}
                  </dd>
                </div>
              </dl>

              {/* Abstract */}
              <div className="mt-6">
                <p className="mono-label mb-2 text-[var(--ink-muted)]">Abstract</p>
                <p className="border-l-2 border-[var(--accent)] pl-4 text-[0.9375rem] leading-relaxed text-[var(--ink-secondary)] max-w-[62ch]">
                  {publication.summary}
                </p>
              </div>
            </div>
          </article>
        </div>
      </div>
    </SectionWrapper>
  )
}
