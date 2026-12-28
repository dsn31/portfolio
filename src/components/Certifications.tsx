import SectionWrapper from '@/components/SectionWrapper'
import SectionHeading from '@/components/SectionHeading'
import { certifications } from '@/data/portfolio'

export default function Certifications() {
  return (
    <SectionWrapper id="certifications">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-3">
          <SectionHeading
            index="06"
            label="Credentials"
            title="Certifications"
            subtitle="Verified coursework and technical assessments."
          />
        </div>

        <div className="lg:col-span-9">
          <ul className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {certifications.map((cert, idx) => (
              <li
                key={cert.title}
                className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-6 sm:items-baseline"
              >
                <div className="sm:col-span-4 flex flex-wrap items-baseline gap-x-4 gap-y-1 sm:flex-col sm:gap-1">
                  <span className="font-mono text-xs text-[var(--ink-muted)] tabular-nums">
                    CERT-{String(idx + 1).padStart(2, '0')}
                  </span>
                  {cert.score && (
                    <span className="font-mono text-xs font-medium text-[var(--accent)] tabular-nums">
                      Score {cert.score}
                    </span>
                  )}
                </div>
                <div className="sm:col-span-8">
                  <h3 className="text-base font-semibold tracking-tight text-[var(--ink-primary)]">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                    {cert.issuer}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </SectionWrapper>
  )
}
