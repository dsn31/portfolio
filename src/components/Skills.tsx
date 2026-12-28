import SectionWrapper from '@/components/SectionWrapper'
import SectionHeading from '@/components/SectionHeading'
import { skillCategories } from '@/data/portfolio'

export default function Skills() {
  return (
    <SectionWrapper id="skills">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-3">
          <SectionHeading
            index="02"
            label="Skills"
            title="Technologies"
            subtitle="Core languages, frameworks, and tools used across full-stack and computer vision systems."
          />
        </div>

        <div className="lg:col-span-9">
          <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {skillCategories.map((category, idx) => (
              <div
                key={category.title}
                className="grid grid-cols-1 gap-3 py-5 sm:grid-cols-12 sm:gap-6 sm:items-baseline"
              >
                <div className="sm:col-span-4 flex items-baseline gap-3">
                  <span className="font-mono text-[11px] text-[var(--ink-muted)] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h3 className="text-sm font-semibold text-[var(--ink-primary)]">
                    {category.title}
                  </h3>
                </div>
                <ul
                  className="sm:col-span-8 flex flex-wrap gap-2"
                  aria-label={`${category.title} skills`}
                >
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-[3px] border border-[var(--border)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-xs text-[var(--ink-secondary)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}
