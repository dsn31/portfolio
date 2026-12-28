import SectionWrapper from '@/components/SectionWrapper'
import SectionHeading from '@/components/SectionHeading'
import { educationList } from '@/data/portfolio'

export default function Education() {
  return (
    <SectionWrapper id="education">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-3">
          <SectionHeading
            index="05"
            label="Education"
            title="Academic Ledger"
            subtitle="Formal degrees in computer applications and mathematics."
          />
        </div>

        <div className="lg:col-span-9">
          <ol className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {educationList.map((edu) => (
              <li
                key={edu.degree}
                className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:gap-6 sm:items-baseline"
              >
                <div className="sm:col-span-4 flex flex-wrap items-baseline gap-x-4 gap-y-1 sm:flex-col sm:gap-1">
                  <span className="font-mono text-xs font-medium text-[var(--ink-primary)] tabular-nums">
                    {edu.period ?? 'Completed'}
                  </span>
                  <span className="font-mono text-xs text-[var(--accent)] tabular-nums">
                    CGPA {edu.cgpa}
                  </span>
                </div>
                <div className="sm:col-span-8">
                  <h3 className="text-base font-semibold tracking-tight text-[var(--ink-primary)] sm:text-lg">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                    {edu.institution}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </SectionWrapper>
  )
}
